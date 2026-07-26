"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import type { Terminal } from "xterm";
import type { FitAddon } from "xterm-addon-fit";
import type { SearchAddon } from "xterm-addon-search";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Copy, Trash2, Download, ClipboardPaste } from "lucide-react";
import { cn } from "@/lib/utils";

interface TerminalProps {
  webcontainerUrl?: string;
  className?: string;
  theme?: "dark" | "light";
  webContainerInstance?: any;
}

export interface TerminalRef {
  writeToTerminal: (data: string) => void;
  clearTerminal: () => void;
  focusTerminal: () => void;
}

const TerminalComponent = forwardRef<TerminalRef, TerminalProps>(
  (
    { webcontainerUrl, className, theme = "dark", webContainerInstance },
    ref,
  ) => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const term = useRef<Terminal | null>(null);
    const fitAddon = useRef<FitAddon | null>(null);
    const searchAddon = useRef<SearchAddon | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [showSearch, setShowSearch] = useState(false);

    const currentLine = useRef<string>("");
    const cursorPosition = useRef<number>(0);
    const commandHistory = useRef<string[]>([]);
    const historyIndex = useRef<number>(-1);
    const currentProcess = useRef<any>(null);
    const shellProcess = useRef<any>(null);
    const inputWriter = useRef<any>(null);
    const currentDir = useRef<string>(".");

    const terminalThemes = {
      dark: {
        background: "#09090B",
        foreground: "#FAFAFA",
        cursor: "#FAFAFA",
        cursorAccent: "#09090B",
        selection: "#27272A",
        black: "#18181B",
        red: "#EF4444",
        green: "#22C55E",
        yellow: "#EAB308",
        blue: "#3B82F6",
        magenta: "#A855F7",
        cyan: "#06B6D4",
        white: "#F4F4F5",
        brightBlack: "#3F3F46",
        brightRed: "#F87171",
        brightGreen: "#4ADE80",
        brightYellow: "#FDE047",
        brightBlue: "#60A5FA",
        brightMagenta: "#C084FC",
        brightCyan: "#22D3EE",
        brightWhite: "#FFFFFF",
      },
      light: {
        background: "#FFFFFF",
        foreground: "#18181B",
        cursor: "#18181B",
        cursorAccent: "#FFFFFF",
        selection: "#E4E4E7",
        black: "#18181B",
        red: "#DC2626",
        green: "#16A34A",
        yellow: "#CA8A04",
        blue: "#2563EB",
        magenta: "#9333EA",
        cyan: "#0891B2",
        white: "#F4F4F5",
        brightBlack: "#71717A",
        brightRed: "#EF4444",
        brightGreen: "#22C55E",
        brightYellow: "#EAB308",
        brightBlue: "#3B82F6",
        brightMagenta: "#A855F7",
        brightCyan: "#06B6D4",
        brightWhite: "#FAFAFA",
      },
    };

    const writePrompt = useCallback(() => {
      if (term.current) {
        const dirLabel =
          currentDir.current === "." ? "~" : `~/${currentDir.current}`;
        term.current.write(`\r\n${dirLabel} $ `);
        currentLine.current = "";
        cursorPosition.current = 0;
      }
    }, []);

    useImperativeHandle(ref, () => ({
      writeToTerminal: (data: string) => {
        if (term.current) {
          term.current.write(data);
        }
      },
      clearTerminal: () => {
        clearTerminal();
      },
      focusTerminal: () => {
        if (term.current) {
          term.current.focus();
        }
      },
    }));

    const executeCommand = useCallback(
      async (command: string) => {
        if (!webContainerInstance || !term.current) return;

        if (
          command.trim() &&
          commandHistory.current[commandHistory.current.length - 1] !== command
        ) {
          commandHistory.current.push(command);
        }
        historyIndex.current = -1;

        try {
          if (command.trim() === "clear") {
            term.current.clear();
            writePrompt();
            return;
          }

          if (command.trim() === "history") {
            commandHistory.current.forEach((cmd, index) => {
              term.current!.writeln(`  ${index + 1}  ${cmd}`);
            });
            writePrompt();
            return;
          }

          if (command.trim() === "") {
            writePrompt();
            return;
          }

          const parts = command.trim().split(" ");
          const cmd = parts[0];
          const args = parts.slice(1);

          // cd real binary nahi hai, khud handle karo
          if (cmd === "cd") {
            const target = args[0] || ".";
            let newDir: string;

            if (target === "..") {
              const segments = currentDir.current.split("/").filter(Boolean);
              segments.pop();
              newDir = segments.length ? segments.join("/") : ".";
            } else if (target.startsWith("/")) {
              newDir = target.replace(/^\/+/, "") || ".";
            } else if (currentDir.current === ".") {
              newDir = target;
            } else {
              newDir = `${currentDir.current}/${target}`;
            }

            try {
              await webContainerInstance.fs.readdir(newDir);
              currentDir.current = newDir;
            } catch (e) {
              term.current.writeln(`\r\ncd: no such directory: ${target}`);
            }
            writePrompt();
            return;
          }

          if (cmd === "pwd") {
            term.current.writeln(
              `\r\n/${currentDir.current === "." ? "" : currentDir.current}`,
            );
            writePrompt();
            return;
          }

          term.current.writeln("");
          const process = await webContainerInstance.spawn(cmd, args, {
            cwd: currentDir.current,
            terminal: {
              cols: term.current.cols,
              rows: term.current.rows,
            },
          });

          currentProcess.current = process;

          try {
            inputWriter.current = process.input.getWriter();
          } catch (e) {
            inputWriter.current = null;
          }

          process.output.pipeTo(
            new WritableStream({
              write(data) {
                if (term.current) {
                  term.current.write(data);
                }
              },
            }),
          );

          await process.exit;

          try {
            inputWriter.current?.releaseLock();
          } catch (e) {}
          inputWriter.current = null;

          currentProcess.current = null;
          writePrompt();
        } catch (error) {
          if (term.current) {
            term.current.writeln(`\r\nCommand not found: ${command}`);
            writePrompt();
          }
          currentProcess.current = null;
        }
      },
      [webContainerInstance, writePrompt],
    );

    const handleTerminalInput = useCallback(
      (data: string) => {
        if (!term.current) return;

        // Process running ho to raw keystrokes uske stdin ko forward karo
        if (currentProcess.current && inputWriter.current) {
          if (data === "\u0003") {
            currentProcess.current.kill();
            currentProcess.current = null;
            try {
              inputWriter.current.releaseLock();
            } catch (e) {}
            inputWriter.current = null;
            term.current.writeln("^C");
            writePrompt();
            return;
          }
          inputWriter.current.write(data);
          return;
        }

        switch (data) {
          case "\r": // Enter
            executeCommand(currentLine.current);
            break;

          case "\u007F": // Backspace
            if (cursorPosition.current > 0) {
              currentLine.current =
                currentLine.current.slice(0, cursorPosition.current - 1) +
                currentLine.current.slice(cursorPosition.current);
              cursorPosition.current--;
              term.current.write("\b \b");
            }
            break;

          case "\u0003": // Ctrl+C
            if (currentProcess.current) {
              currentProcess.current.kill();
              currentProcess.current = null;
            }
            term.current.writeln("^C");
            writePrompt();
            break;

          case "\u001b[A": // Up arrow
            if (commandHistory.current.length > 0) {
              if (historyIndex.current === -1) {
                historyIndex.current = commandHistory.current.length - 1;
              } else if (historyIndex.current > 0) {
                historyIndex.current--;
              }

              const historyCommand =
                commandHistory.current[historyIndex.current];
              term.current.write(
                "\r$ " + " ".repeat(currentLine.current.length) + "\r$ ",
              );
              term.current.write(historyCommand);
              currentLine.current = historyCommand;
              cursorPosition.current = historyCommand.length;
            }
            break;

          case "\u001b[B": // Down arrow
            if (historyIndex.current !== -1) {
              if (historyIndex.current < commandHistory.current.length - 1) {
                historyIndex.current++;
                const historyCommand =
                  commandHistory.current[historyIndex.current];
                term.current.write(
                  "\r$ " + " ".repeat(currentLine.current.length) + "\r$ ",
                );
                term.current.write(historyCommand);
                currentLine.current = historyCommand;
                cursorPosition.current = historyCommand.length;
              } else {
                historyIndex.current = -1;
                term.current.write(
                  "\r$ " + " ".repeat(currentLine.current.length) + "\r$ ",
                );
                currentLine.current = "";
                cursorPosition.current = 0;
              }
            }
            break;

          default:
            // ✅ FIXED — pehle sirf 1 char ke liye kaam karta tha (cursorPosition++);
            // ab multi-char strings (paste se) bhi sahi se handle hoti hain
            if (data.length > 0) {
              currentLine.current =
                currentLine.current.slice(0, cursorPosition.current) +
                data +
                currentLine.current.slice(cursorPosition.current);
              cursorPosition.current += data.length;
              term.current.write(data);
            }
            break;
        }
      },
      [executeCommand, writePrompt],
    );

    // ✅ NAYA — clipboard se text padh ke terminal mein feed karo, jaise koi type kar raha ho
    const pasteFromClipboard = useCallback(async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          // \r\n ko \r mein normalize karo taaki Enter sahi trigger ho
          const normalized = text.replace(/\r\n/g, "\r").replace(/\n/g, "\r");
          handleTerminalInput(normalized);
        }
      } catch (error) {
        console.error("Clipboard paste failed:", error);
      }
    }, [handleTerminalInput]);

    const initializeTerminal = useCallback(async () => {
      if (
        !terminalRef.current ||
        term.current ||
        terminalRef.current.clientWidth === 0
      )
        return;

      const { Terminal } = await import("xterm");
      const { FitAddon } = await import("xterm-addon-fit");
      const { WebLinksAddon } = await import("xterm-addon-web-links");
      const { SearchAddon } = await import("xterm-addon-search");
      await import("xterm/css/xterm.css");

      const terminal = new Terminal({
        cursorBlink: true,
        fontFamily: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
        fontSize: 14,
        lineHeight: 1.2,
        letterSpacing: 0,
        theme: terminalThemes[theme],
        allowTransparency: false,
        convertEol: true,
        scrollback: 1000,
        tabStopWidth: 4,
      });

      const fitAddonInstance = new FitAddon();
      const webLinksAddon = new WebLinksAddon();
      const searchAddonInstance = new SearchAddon();

      terminal.loadAddon(fitAddonInstance);
      terminal.loadAddon(webLinksAddon);
      terminal.loadAddon(searchAddonInstance);

      if (!terminalRef.current) return;
      terminal.open(terminalRef.current);

      fitAddon.current = fitAddonInstance;
      searchAddon.current = searchAddonInstance;
      term.current = terminal;

      terminal.onData(handleTerminalInput);

      // ✅ NAYA — Ctrl+V paste aur Ctrl+C copy (selection ho to) properly handle karo
      terminal.attachCustomKeyEventHandler((event: KeyboardEvent) => {
        const isMod = event.ctrlKey || event.metaKey;

        // Ctrl+V — clipboard se paste
        if (isMod && event.key.toLowerCase() === "v" && event.type === "keydown") {
          pasteFromClipboard();
          return false; // xterm ko default handling se roko
        }

        // Ctrl+C — agar text selected hai to browser copy hone do (SIGINT mat bhejo)
        if (
          isMod &&
          event.key.toLowerCase() === "c" &&
          event.type === "keydown" &&
          terminal.hasSelection()
        ) {
          return false; // browser ka default copy chalne do
        }

        return true;
      });

      try {
        fitAddonInstance.fit();
      } catch (e) {
        console.warn("Initial xterm fit deferred");
      }

      terminal.writeln("🚀 WebContainer Terminal");
      terminal.writeln("Type 'help' for available commands");
      writePrompt();

      if (webContainerInstance && !isConnected) {
        connectToWebContainer();
      }

      return terminal;
    }, [
      theme,
      handleTerminalInput,
      writePrompt,
      webContainerInstance,
      isConnected,
      pasteFromClipboard,
    ]);

    const connectToWebContainer = useCallback(async () => {
      if (!webContainerInstance || !term.current) return;

      try {
        setIsConnected(true);
        term.current.writeln("✅ Connected to WebContainer");
        term.current.writeln("Ready to execute commands");
        writePrompt();
      } catch (error) {
        setIsConnected(false);
        term.current.writeln("❌ Failed to connect to WebContainer");
        console.error("WebContainer connection error:", error);
      }
    }, [webContainerInstance, writePrompt]);

    const clearTerminal = useCallback(() => {
      if (term.current) {
        term.current.clear();
        term.current.writeln("🚀 WebContainer Terminal");
        writePrompt();
      }
    }, [writePrompt]);

    const copyTerminalContent = useCallback(async () => {
      if (term.current) {
        const content = term.current.getSelection();
        if (content) {
          try {
            await navigator.clipboard.writeText(content);
          } catch (error) {
            console.error("Failed to copy to clipboard:", error);
          }
        }
      }
    }, []);

    const downloadTerminalLog = useCallback(() => {
      if (term.current) {
        const buffer = term.current.buffer.active;
        let content = "";

        for (let i = 0; i < buffer.length; i++) {
          const line = buffer.getLine(i);
          if (line) {
            content += line.translateToString(true) + "\n";
          }
        }

        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `terminal-log-${new Date().toISOString().slice(0, 19)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      }
    }, []);

    const searchInTerminal = useCallback((term: string) => {
      if (searchAddon.current && term) {
        searchAddon.current.findNext(term);
      }
    }, []);

    useEffect(() => {
      const initTimeout = setTimeout(() => {
        initializeTerminal();
      }, 50);

      const resizeObserver = new ResizeObserver(() => {
        if (
          fitAddon.current &&
          terminalRef.current &&
          terminalRef.current.clientWidth > 0
        ) {
          window.requestAnimationFrame(() => {
            try {
              fitAddon.current?.fit();
            } catch (error) {}
          });
        }
      });

      if (terminalRef.current) {
        resizeObserver.observe(terminalRef.current);
      }

      return () => {
        clearTimeout(initTimeout);
        resizeObserver.disconnect();
        if (currentProcess.current) {
          currentProcess.current.kill();
        }
        if (shellProcess.current) {
          shellProcess.current.kill();
        }
        if (term.current) {
          term.current.dispose();
          term.current = null;
        }
      };
    }, [initializeTerminal]);

    useEffect(() => {
      if (webContainerInstance && term.current && !isConnected) {
        connectToWebContainer();
      }
    }, [webContainerInstance, connectToWebContainer, isConnected]);

    return (
      <div
        className={cn(
          "flex flex-col h-full bg-background border rounded-lg overflow-hidden",
          className,
        )}
      >
        <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/50">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-sm font-medium">WebContainer Terminal</span>
            {isConnected && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs text-muted-foreground">Connected</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            {showSearch && (
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    searchInTerminal(e.target.value);
                  }}
                  className="h-6 w-32 text-xs"
                />
              </div>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSearch(!showSearch)}
              className="h-6 w-6 p-0"
            >
              <Search className="h-3 w-3" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={copyTerminalContent}
              className="h-6 w-6 p-0"
              title="Copy selected text"
            >
              <Copy className="h-3 w-3" />
            </Button>

            {/* ✅ NAYA — Paste button, Ctrl+V ke bina bhi paste kar sako */}
            <Button
              variant="ghost"
              size="sm"
              onClick={pasteFromClipboard}
              className="h-6 w-6 p-0"
              title="Paste from clipboard"
            >
              <ClipboardPaste className="h-3 w-3" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={downloadTerminalLog}
              className="h-6 w-6 p-0"
            >
              <Download className="h-3 w-3" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={clearTerminal}
              className="h-6 w-6 p-0"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <div className="flex-1 relative">
          <div
            ref={terminalRef}
            className="absolute inset-0 p-2"
            style={{
              background: terminalThemes[theme].background,
            }}
          />
        </div>
      </div>
    );
  },
);

TerminalComponent.displayName = "TerminalComponent";

export default TerminalComponent;