import { useState, useEffect, useCallback, useRef } from "react";
import { WebContainer } from "@webcontainer/api";
import {
  TemplateFolder,
  TemplateFile,
} from "@/modules/playground/lib/path-to-json";
import { transformToWebContainerFormat } from "./transformer";

let globalInstance: WebContainer | null = null;
let bootPromise: Promise<WebContainer> | null = null;

async function getOrBootInstance(): Promise<WebContainer> {
  if (globalInstance) return globalInstance;
  if (bootPromise) return bootPromise;

  bootPromise = WebContainer.boot().then((inst) => {
    globalInstance = inst;
    bootPromise = null;
    return inst;
  });

  return bootPromise;
}

// npm install ka bulk yahi jata hai, isliye ignore karo file-tree sync mein
const WATCH_IGNORE_FOLDERS = new Set([
  "node_modules",
  ".git",
  ".next",
  "dist",
  "build",
  ".cache",
  ".turbo",
  "out",
  "coverage",
]);

// Inka content DB mein text ki tarah save nahi hota — base64 banate hain
const BINARY_EXTENSIONS = new Set([
  "ico", "png", "jpg", "jpeg", "gif", "webp", "bmp", "svg",
  "woff", "woff2", "ttf", "eot", "otf",
  "pdf", "zip", "gz", "tar", "rar",
  "mp3", "mp4", "wav", "avi", "mov",
  "wasm", "node", "exe", "dll", "so",
]);

// Uint8Array → base64 string (browser-safe, bina Buffer ke)
function uint8ToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 8192;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function getMimeType(ext: string): string {
  const map: Record<string, string> = {
    ico: "image/x-icon",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    bmp: "image/bmp",
    svg: "image/svg+xml",
    woff: "font/woff",
    woff2: "font/woff2",
    ttf: "font/ttf",
    eot: "application/vnd.ms-fontobject",
    otf: "font/otf",
    pdf: "application/pdf",
    mp3: "audio/mpeg",
    mp4: "video/mp4",
    wav: "audio/wav",
  };
  return map[ext] || "application/octet-stream";
}

// WebContainer FS ko recursively padh ke TemplateFolder banata hai
async function readContainerTree(
  wc: WebContainer,
  dirPath: string,
): Promise<(TemplateFile | TemplateFolder)[]> {
  const entries = await wc.fs.readdir(dirPath, { withFileTypes: true });
  const items: (TemplateFile | TemplateFolder)[] = [];

  for (const entry of entries) {
    const entryPath = dirPath === "." ? entry.name : `${dirPath}/${entry.name}`;

    if (entry.isDirectory()) {
      if (WATCH_IGNORE_FOLDERS.has(entry.name)) continue;
      const subItems = await readContainerTree(wc, entryPath);
      items.push({ folderName: entry.name, items: subItems });
    } else if (entry.isFile()) {
      const lastDot = entry.name.lastIndexOf(".");
      const filename =
        lastDot !== -1 ? entry.name.substring(0, lastDot) : entry.name;
      const fileExtension =
        lastDot !== -1 ? entry.name.substring(lastDot + 1) : "";

      let content = "";
      const isBinaryExt = BINARY_EXTENSIONS.has(fileExtension.toLowerCase());

      if (isBinaryExt) {
        // base64 data URL banao, taaki dobara mount hone par asli file mile
        try {
          const bytes = await wc.fs.readFile(entryPath);
          const mimeType = getMimeType(fileExtension.toLowerCase());
          content = `data:${mimeType};base64,${uint8ToBase64(bytes)}`;
        } catch (e) {
          content = "";
        }
      } else {
        try {
          const raw = await wc.fs.readFile(entryPath, "utf-8");
          // null bytes/invalid unicode strip karo — Postgres JSONB reject karta hai
          content = raw.replace(/\u0000/g, "").replace(/[\uD800-\uDFFF]/g, "");
        } catch (e) {
          content = "";
        }
      }

      items.push({ filename, fileExtension, content });
    }
  }

  return items;
}

interface UseWebContainerProps {
  templateData: TemplateFolder | null;
  onFilesChanged?: (data: TemplateFolder) => void;
  // DB ke playground.template === "EMPTY" se aata hai — items.length se zyada bharosemand
  isEmptyTemplate?: boolean;
}

interface UseWebContainerReturn {
  serverUrl: string | null;
  isLoading: boolean;
  loadingStep: string;
  error: string | null;
  instance: WebContainer | null;
  isEmptyWorkspace: boolean;
  writeFileSync: (path: string, content: string) => Promise<void>;
  destroy: () => void;
}

export const useWebContainer = ({
  templateData,
  onFilesChanged,
  isEmptyTemplate = false,
}: UseWebContainerProps): UseWebContainerReturn => {
  const [serverUrl, setServerUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingStep, setLoadingStep] = useState<string>(
    "Waiting for template...",
  );
  const [error, setError] = useState<string | null>(null);
  const [instance, setInstance] = useState<WebContainer | null>(null);
  const [isEmptyWorkspace, setIsEmptyWorkspace] = useState<boolean>(false);

  const hasInitialized = useRef(false);
  const onFilesChangedRef = useRef(onFilesChanged);
  const syncDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const watcherRef = useRef<any>(null);

  useEffect(() => {
    onFilesChangedRef.current = onFilesChanged;
  }, [onFilesChanged]);

  useEffect(() => {
    if (!templateData || hasInitialized.current) return;
    hasInitialized.current = true;

    let mounted = true;

    async function initializeWebContainer() {
      try {
        setLoadingStep("Booting WebContainer");
        const wc = await getOrBootInstance();
        if (!mounted) return;
        setInstance(wc);

        setLoadingStep("Transforming template data");
        const rootTemplate = {
          folderName: "root",
          items: (templateData as any).items,
        };
        const files = transformToWebContainerFormat(rootTemplate);

        // ✅ NAYA — purane playground ka leftover data saaf karo, kyunki WebContainer
        // instance poore tab mein reuse hoti hai. Warna dusre playground ki files
        // is naye playground mein bhi dikh jaati hain.
        setLoadingStep("Cleaning workspace");
        try {
          const existingEntries = await wc.fs.readdir(".", { withFileTypes: true });
          for (const entry of existingEntries) {
            try {
              await wc.fs.rm(entry.name, { recursive: true, force: true } as any);
            } catch (e) {
              console.warn(`Could not remove ${entry.name}:`, e);
            }
          }
        } catch (e) {
          console.warn("Workspace cleanup failed (probably first boot):", e);
        }

        setLoadingStep("Mounting files");
        await wc.mount(files);
        if (!mounted) return;

        const scheduleSync = () => {
          if (syncDebounceRef.current) clearTimeout(syncDebounceRef.current);
          syncDebounceRef.current = setTimeout(async () => {
            try {
              const items = await readContainerTree(wc, ".");
              onFilesChangedRef.current?.({ folderName: "Root", items });
            } catch (e) {
              console.warn("File tree sync failed:", e);
            }
          }, 800);
        };

        try {
          watcherRef.current = wc.fs.watch(".", { recursive: true }, () => {
            scheduleSync();
          });
        } catch (e) {
          console.warn("Could not attach fs watcher:", e);
        }

        wc.on("server-ready", (port, url) => {
          if (mounted) {
            setServerUrl(url);
            setLoadingStep("Ready");
            setIsLoading(false);
          }
        });

        wc.on("error", ({ message }) => {
          if (mounted) setError(message);
        });

        // DB ka template column priority leta hai items.length se — terminal se files
        // add hone ke baad bhi blank playground blank hi treat hoga
        const isEmpty =
          isEmptyTemplate ||
          !(templateData as any).items ||
          (templateData as any).items.length === 0;
        if (isEmpty) {
          setIsEmptyWorkspace(true);
          setLoadingStep("Ready");
          setIsLoading(false);
          return;
        }

        try {
          const pkgRaw = await wc.fs.readFile("package.json", "utf-8");
          const pkgClean = pkgRaw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
          await wc.fs.writeFile("package.json", pkgClean);
        } catch (e) {
          console.warn("Could not sanitize package.json:", e);
        }

        // Dusre platform ke liye resolve hue lockfiles WebContainer mein install fail karwate hain
        for (const lockfile of ["package-lock.json", "yarn.lock", "pnpm-lock.yaml"]) {
          try {
            await wc.fs.rm(lockfile);
          } catch (e) {}
        }

        try {
          await wc.fs.rm("node_modules", { recursive: true, force: true } as any);
        } catch (e) {}

        setLoadingStep("Installing dependencies");
        const installProcess = await wc.spawn("npm", ["install"]);
        installProcess.output.pipeTo(
          new WritableStream({
            write(data) {
              const clean = data.replace(/\x1B\[[0-9;]*[A-Za-z]/g, "").trim();
              if (clean) console.log("[npm install]", clean);
            },
          }),
        );
        const exitCode = await installProcess.exit;
        if (exitCode !== 0)
          throw new Error(`npm install failed: exit code ${exitCode}`);
        if (!mounted) return;

        setLoadingStep("Starting development server");
        const packageJsonRaw = await wc.fs.readFile("package.json", "utf-8");
        const packageJson = JSON.parse(packageJsonRaw);
        const scripts = packageJson.scripts || {};

        const startCommand = scripts.dev
          ? "dev"
          : scripts.serve
            ? "serve"
            : scripts.start
              ? "start"
              : scripts.develop
                ? "develop"
                : null;

        if (!startCommand)
          throw new Error("No dev/start script found in package.json");

        const devProcess = await wc.spawn("npm", ["run", startCommand]);
        devProcess.output.pipeTo(
          new WritableStream({
            write(data) {
              const clean = data.replace(/\x1B\[[0-9;]*[A-Za-z]/g, "").trim();
              if (clean) console.log(`[npm run ${startCommand}]`, clean);
            },
          }),
        );
      } catch (err) {
        console.error("WebContainer init failed:", err);
        if (mounted) {
          setError(err instanceof Error ? err.message : "Init failed");
          setIsLoading(false);
        }
      }
    }

    initializeWebContainer();
    return () => {
      mounted = false;
      if (syncDebounceRef.current) clearTimeout(syncDebounceRef.current);
      try {
        watcherRef.current?.close?.();
      } catch (e) {}
    };
  }, [!!templateData]);

  const writeFileSync = useCallback(
    async (path: string, content: string) => {
      if (!instance) throw new Error("WebContainer not available");
      const folderPath = path.split("/").slice(0, -1).join("/");
      if (folderPath) await instance.fs.mkdir(folderPath, { recursive: true });
      await instance.fs.writeFile(path, content);
    },
    [instance],
  );

  const destroy = useCallback(() => {
    try {
      watcherRef.current?.close?.();
    } catch (e) {}
    if (globalInstance) {
      globalInstance.teardown();
      globalInstance = null;
      bootPromise = null;
    }
    setInstance(null);
    setServerUrl(null);
    hasInitialized.current = false;
  }, []);

  return {
    serverUrl,
    isLoading,
    loadingStep,
    error,
    instance,
    isEmptyWorkspace,
    writeFileSync,
    destroy,
  };
};