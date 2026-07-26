import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Code2,
  Zap,
  GitBranch,
  MessageSquare,
  Layers,
  Terminal,
  Flame,
  Server,
} from "lucide-react";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

// ── Fonts: distinctive display face + clean body face + real code font ──
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const features = [
  {
    icon: <Code2 size={24} strokeWidth={1.75} />,
    title: "Smart Editor",
    desc: "AI-powered code completion with ghost text suggestions and Tab-to-accept.",
  },
  {
    icon: <Zap size={24} strokeWidth={1.75} />,
    title: "Lightning Fast",
    desc: "Instant execution with zero cold starts. Your code runs in milliseconds.",
  },
  {
    icon: <GitBranch size={24} strokeWidth={1.75} />,
    title: "Version Control",
    desc: "Built-in Git integration. Commit, push, and collaborate seamlessly.",
  },
  {
    icon: <MessageSquare size={24} strokeWidth={1.75} />,
    title: "AI Chat",
    desc: "Ask questions, debug errors, and get suggestions from your AI co-pilot.",
  },
  {
    icon: <Layers size={24} strokeWidth={1.75} />,
    title: "Multi Framework",
    desc: "React, Next.js, Vue, Express, Hono, Angular — all supported out of the box.",
  },
  {
    icon: <Terminal size={24} strokeWidth={1.75} />,
    title: "Integrated Terminal",
    desc: "Full-featured terminal inside the editor. No context switching needed.",
  },
];

const templates = [
  { name: "React", color: "#61DAFB", desc: "Modern UI with hooks and context" },
  { name: "Next.js", color: "#30AF5B", desc: "Full-stack with App Router" },
  { name: "Express", color: "#68A063", desc: "REST API with middleware" },
  { name: "Vue", color: "#42B883", desc: "Progressive framework" },
  { name: "Hono", color: "#E36002", desc: "Ultrafast edge runtime" },
  { name: "Angular", color: "#DD0031", desc: "Enterprise-grade apps" },
];

const steps = [
  {
    step: "01",
    title: "Choose a Template",
    desc: "Pick from 6+ production-ready templates to get started instantly.",
  },
  {
    step: "02",
    title: "Write Your Code",
    desc: "Use the AI-powered editor with smart suggestions and auto-complete.",
  },
  {
    step: "03",
    title: "Run & Preview",
    desc: "Execute your code instantly and preview results in real-time.",
  },
  {
    step: "04",
    title: "Share & Deploy",
    desc: "Share your playground or deploy to production with one click.",
  },
];

const faqs = [
  {
    q: "Is nextCode free to use?",
    a: "Yes! nextCode offers a generous free tier. You can create unlimited playgrounds and run code without any cost.",
  },
  {
    q: "Which languages are supported?",
    a: "We support JavaScript, TypeScript, and all major frameworks including React, Next.js, Vue, Express, and more.",
  },
  {
    q: "Can I collaborate with others?",
    a: "Yes! You can share your playground with a link and collaborate in real-time with your team.",
  },
  {
    q: "Is my code secure?",
    a: "Absolutely. All code runs in isolated sandboxes. Your data is encrypted and never shared with third parties.",
  },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Full Stack Developer",
    msg: "nextCode completely changed how I prototype ideas. The AI suggestions are insanely good.",
  },
  {
    name: "Priya Singh",
    role: "Frontend Engineer",
    msg: "The best online code editor I've used. Fast, clean, and the AI chat is a game changer.",
  },
  {
    name: "Arjun Mehta",
    role: "Backend Developer",
    msg: "Finally an editor that understands my workflow. The template system saves me hours every week.",
  },
];

// Self-contained GitHub icon — inline SVG, no dependency on lucide's export,
// with explicit width/height so it always paints regardless of CSS load order.
function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.28 5.69.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.2.67.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

// Real recognizable tech-stack marks (simplified logo shapes), inline SVG —
// no external image/font dependency, always renders.
function ReactLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="10" ry="4.1" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}
function VueLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M2 3h4.2L12 13l5.8-10H22L12 21 2 3Z" fill="currentColor" />
      <path d="M7.4 3h3L12 8.2 13.6 3h3L12 12.7 7.4 3Z" fill="#030712" />
    </svg>
  );
}
function AngularLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2 3 5.5l1.4 12L12 22l7.6-4.5L21 5.5 12 2Z" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M12 6.2 7.6 16.4h1.7l0.9-2.2h3.6l0.9 2.2h1.7L12 6.2Zm0 3.5 1.3 3.1h-2.6L12 9.7Z"
        fill="currentColor"
      />
    </svg>
  );
}
// Next.js mark — simple monogram circle (keeps the same visual language as
// React/Vue/Angular above without relying on the official multi-tone logo).
function NextLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8.5 7.5v9M8.5 7.5 15.5 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M15.5 7.5v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// Maps every template name to its recognizable icon — reused by both the
// hero orbit badges and the Templates showcase grid below.
function logoFor(name: string, color: string) {
  switch (name) {
    case "React":
      return <ReactLogo />;
    case "Vue":
      return <VueLogo />;
    case "Angular":
      return <AngularLogo />;
    case "Next.js":
      return <NextLogo />;
    case "Hono":
      return <Flame size={20} strokeWidth={1.75} color={color} />;
    case "Express":
      return <Server size={20} strokeWidth={1.75} color={color} />;
    default:
      return null;
  }
}

// Orbiting badges around the code window — colors are pulled straight from
// the `templates` array above so there's one source of truth for brand colors.
const colorOf = (name: string) => templates.find((t) => t.name === name)!.color;

const orbitBadges = [
  { logo: <ReactLogo />, name: "React", color: colorOf("React"), top: "6%", left: "6%", delay: "0s" },
  { logo: <GithubIcon size={20} />, name: "GitHub", color: "#E5E7EB", top: "6%", left: "88%", delay: "0.4s" },
  { logo: <AngularLogo />, name: "Angular", color: colorOf("Angular"), top: "50%", left: "2%", delay: "0.8s" },
  { logo: <Server size={20} strokeWidth={1.75} />, name: "Express", color: colorOf("Express"), top: "50%", left: "94%", delay: "1.2s" },
  { logo: <VueLogo />, name: "Vue", color: colorOf("Vue"), top: "92%", left: "8%", delay: "1.6s" },
  { logo: <Flame size={20} strokeWidth={1.75} />, name: "Hono", color: colorOf("Hono"), top: "92%", left: "92%", delay: "2s" },
  { logo: <NextLogo />, name: "Next.js", color: colorOf("Next.js"), top: "92%", left: "50%", delay: "2.4s" },
];

function HeroVisual() {
  return (
    <div
      className="relative w-full max-w-3xl mx-auto my-10 rounded-3xl overflow-hidden"
      style={{
        aspectRatio: "16 / 9",
        background: "radial-gradient(ellipse at 50% 30%, #0d1b2f 0%, #030712 75%)",
      }}
    >
      <style>{`
        @keyframes badge-float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-10px); }
        }
        @keyframes ring-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(48,175,91,0.35); }
          50% { box-shadow: 0 0 0 6px rgba(48,175,91,0); }
        }
      `}</style>

      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#30AF5B22 1px, transparent 1px), linear-gradient(90deg, #30AF5B22 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* scattered stars */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 20% 25%, #ffffff55 50%, transparent 51%)," +
            "radial-gradient(1.5px 1.5px at 80% 15%, #ffffff40 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 60% 70%, #ffffff50 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 35% 80%, #ffffff35 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 90% 60%, #ffffff45 50%, transparent 51%)",
        }}
      />

      {/* orbit ribbon + a moving comet that travels the path — sits behind the code window */}
      <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 700 394" preserveAspectRatio="none" fill="none">
        <path
          id="orbit-path"
          d="M 40 40 C 180 150, 260 200, 350 197 C 440 194, 520 150, 660 40 M 20 200 C 120 200, 200 197, 350 197 C 500 197, 580 200, 680 200 M 40 354 C 180 250, 260 210, 350 197 C 440 184, 520 250, 660 354"
          stroke="#30AF5B"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle r="4.5" fill="#30AF5B">
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            path="M 40 40 C 180 150, 260 200, 350 197 C 440 194, 520 150, 660 40 C 580 200, 500 197, 350 197 C 200 197, 120 200, 40 354 C 180 250, 260 210, 350 197 C 440 184, 520 250, 660 354 C 520 150, 440 194, 350 197 C 260 200, 180 150, 40 40"
          />
          <animate attributeName="opacity" values="0.2;1;0.2" dur="9s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* orbiting badges — gently floating, staggered */}
      {orbitBadges.map((b, i) => (
        <div
          key={i}
          className="absolute z-10 w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm border border-white/10 backdrop-blur-sm"
          style={{
            top: b.top,
            left: b.left,
            backgroundColor: b.color + "22",
            color: b.color,
            animation: `badge-float 3.2s ease-in-out infinite, ring-pulse 3.2s ease-in-out infinite`,
            animationDelay: b.delay,
          }}
        >
          {b.logo}
        </div>
      ))}

      {/* code editor window, centered */}
      <div className="absolute inset-0 flex items-center justify-center px-8 z-20">
        <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur-md shadow-2xl overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <pre className={`${jetbrainsMono.className} px-4 py-4 text-[12px] leading-relaxed text-zinc-300 overflow-hidden`}>
            <code>
              <span className="text-[#30AF5B]">import</span> <span className="text-zinc-200">{"{ useState }"}</span>{" "}
              <span className="text-[#30AF5B]">from</span> <span className="text-[#E36002]">&quot;react&quot;</span>
              {"\n\n"}
              <span className="text-[#30AF5B]">function</span> <span className="text-[#61DAFB]">App</span>() {"{"}
              {"\n  "}
              <span className="text-[#30AF5B]">const</span> [count, setCount] = <span className="text-[#61DAFB]">useState</span>(0);
              {"\n\n  "}
              <span className="text-[#30AF5B]">return</span> (
              {"\n    "}
              <span className="text-zinc-400">{"<button onClick={() => setCount(count + 1)}>"}</span>
              {"\n      "}
              <span className="text-zinc-400">{"Count: {count}"}</span>
              {"\n    "}
              <span className="text-zinc-400">{"</button>"}</span>
              {"\n  "}
              );
              {"\n"}
              {"}"}
              {"\n\n"}
              <span className="text-[#30AF5B]">export default</span> App;
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div
      className={`${sora.variable} ${inter.variable} ${inter.className} z-20 flex flex-col items-center justify-start min-h-screen`}
    >
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center py-2 mt-10 w-full">
        <div className="flex flex-col justify-center items-center my-5">
          <Image src={"/hero.svg"} alt="Hero-Section" height={500} width={500} loading="eager" />
          <h1
            className={`${sora.className} z-20 text-6xl mt-5 font-extrabold text-center tracking-tight leading-[1.3]`}
            style={{
              backgroundImage: "linear-gradient(90deg, #30AF5B, #61DAFB)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Vibe Code With Intelligence
          </h1>
        </div>
        <p className="mt-2 text-lg text-center text-gray-600 dark:text-gray-400 px-5 py-10 max-w-2xl">
          nextCode is a powerful and intelligent code editor that enhances your
          coding experience with advanced features and seamless integration. It
          is designed to help you write, debug, and optimize your code
          efficiently.
        </p>
        <Link href={"/dashboard"}>
          <Button
            variant={"default"}
            className="mb-4 px-8 py-6 text-lg shadow-[0_8px_30px_rgba(48,175,91,0.35)] hover:shadow-[0_8px_36px_rgba(48,175,91,0.5)] transition-shadow"
            size={"lg"}
            style={{ backgroundColor: "#30AF5B", borderColor: "#30AF5B" }}
          >
            Get Started
            <ArrowUpRight size={18} strokeWidth={2} />
          </Button>
        </Link>

        <div className="w-full border-t border-gray-200 dark:border-white/10 my-4" />

        {/* code editor + orbiting framework badges visual */}
        <HeroVisual />
      </div>

      <div className="w-full border-t border-gray-200 dark:border-white/10 my-4" />

      {/* Features Section */}
      <div className="w-full max-w-6xl px-6 py-24">
        <div className="text-center mb-16">
          <h2 className={`${sora.className} text-4xl font-bold text-gray-900 dark:text-white mb-4`}>
            Everything you need to code faster
          </h2>
          <p className="text-gray-600 dark:text-zinc-400 text-lg max-w-xl mx-auto">
            Built for developers who want to move fast without breaking things.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 backdrop-blur-sm hover:border-[#30AF5B]/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "#30AF5B20", color: "#30AF5B" }}
              >
                {f.icon}
              </div>
              <h3 className={`${sora.className} text-gray-900 dark:text-white font-semibold text-lg mb-2`}>
                {f.title}
              </h3>
              <p className="text-gray-600 dark:text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full border-t border-gray-200 dark:border-white/10 my-4" />

      {/* Templates Showcase */}
      <div className="w-full max-w-6xl px-6 py-24">
        <div className="text-center mb-16">
          <h2 className={`${sora.className} text-4xl font-bold text-gray-900 dark:text-white mb-4`}>
            Start with a template
          </h2>
          <p className="text-gray-600 dark:text-zinc-400 text-lg max-w-xl mx-auto">
            Production-ready templates to kickstart your project instantly.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {templates.map((t, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-center hover:border-gray-300 dark:hover:border-white/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: t.color + "30", color: t.color }}
              >
                {logoFor(t.name, t.color)}
              </div>
              <h3 className="text-gray-900 dark:text-white font-semibold text-sm mb-1">{t.name}</h3>
              <p className="text-gray-500 dark:text-zinc-500 text-xs leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}