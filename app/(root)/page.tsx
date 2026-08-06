"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Code2,
  Zap,
  GitBranch,
  MessageSquare,
  Layers,
  Terminal,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import { Oswald, Mogra, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Headings font — Mogra (kept the variable name "sora" so every existing
// `sora.className` / `sora.variable` usage below still works without touching each line)
const sora = Mogra({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});
// Body font, used everywhere — Oswald (kept the variable name "inter" for the same reason)
const inter = Oswald({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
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
  {
    name: "React",
    color: "#61DAFB",
    desc: "Modern UI with hooks and context",
    icon: "/react.svg",
  },
  {
    name: "Next.js",
    color: "#30AF5B",
    desc: "Full-stack with App Router",
    icon: "/nextjs-icon.svg",
  },
  {
    name: "Express",
    color: "#68A063",
    desc: "REST API with middleware",
    icon: "/expressjs-icon.svg",
  },
  {
    name: "Vue",
    color: "#42B883",
    desc: "Progressive framework",
    icon: "/vuejs-icon.svg",
  },
  {
    name: "Hono",
    color: "#E36002",
    desc: "Ultrafast edge runtime",
    icon: "/hono.svg",
  },
  {
    name: "Angular",
    color: "#DD0031",
    desc: "Enterprise-grade apps",
    icon: "/angular-2.svg",
  },
];

function logoFor(name: string) {
  const t = templates.find((tpl) => tpl.name === name);
  if (!t) return null;
  return <Image src={t.icon} alt={t.name} width={26} height={26} />;
}

// Custom Continuous Auto-Slider Component
function MotionSlider({
  items,
  type,
}: {
  items: any[];
  type: "features" | "templates";
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 2500);

    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="relative w-full overflow-hidden py-10">
      <div className="flex justify-center items-center min-h-[320px]">
        {items.map((item, index) => {
          const total = items.length;
          let offset = (index - activeIndex + total) % total;
          if (offset > total / 2) offset -= total;

          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 2;

          if (!isVisible) return null;

          return (
            <motion.div
              key={index}
              className="absolute w-[280px] md:w-[320px] cursor-pointer"
              onClick={() => setActiveIndex(index)}
              animate={{
                x: offset * 270,
                scale: isActive ? 1.12 : 0.85 - Math.abs(offset) * 0.05,
                opacity: isActive ? 1 : 0.35,
                zIndex: 10 - Math.abs(offset),
              }}
              transition={{
                type: "spring",
                stiffness: 190,
                damping: 24,
              }}
            >
              {type === "features" ? (
                <div
                  className={`p-6 rounded-2xl border backdrop-blur-md transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? "border-[#30AF5B]/60 bg-white/[0.06] shadow-[0_10px_35px_rgba(48,175,91,0.18)] ring-1 ring-[#30AF5B]/40"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-[#30AF5B]/30 transition-all duration-300 ${
                      isActive ? "scale-105" : ""
                    }`}
                    style={{ backgroundColor: "#30AF5B14", color: "#30AF5B" }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className={`${sora.className} text-white font-semibold text-lg mb-2`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ) : (
                <div
                  className={`p-6 rounded-2xl border text-center transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? "border-white/25 bg-white/[0.06] shadow-[0_15px_35px_rgba(0,0,0,0.35)] ring-1 ring-white/15"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  {isActive && (
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ backgroundColor: item.color }}
                    />
                  )}
                  <div
                    className={`w-14 h-14 rounded-lg mx-auto mb-4 flex items-center justify-center transition-all duration-300 ${
                      isActive ? "scale-110" : ""
                    }`}
                    style={{ backgroundColor: item.color + "22" }}
                  >
                    {logoFor(item.name)}
                  </div>
                  <h3
                    className={`${sora.className} text-white font-semibold text-base mb-1`}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={`${jetbrainsMono.className} text-zinc-500 text-xs leading-relaxed`}
                  >
                    {item.desc}
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} ${inter.className} z-20 flex flex-col items-center justify-start min-h-screen py-2 mt-10`}
    >
      <div className="flex flex-col justify-center items-center my-5">
        <Image src={"/hero.svg"} alt="Hero-Section" height={500} width={500} />

        <h1
          className={`${sora.className} z-20 text-6xl mt-5 font-extrabold text-center tracking-tight leading-[1.3]`}
          style={{ color: "#30AF5B" }}
        >
          Vibe Code With with Intelligence
        </h1>
      </div>

      <p className="mt-2 text-lg text-center text-gray-600 dark:text-gray-400 px-5 py-10 max-w-2xl">
        VibeCode Editor is a powerful and intelligent code editor that enhances
        your coding experience with advanced features and seamless integration.
        It is designed to help you write, debug, and optimize your code
        efficiently.
      </p>
      <Link href={"/dashboard"}>
        <Button
          className="mb-4 px-8 py-6 text-lg text-white hover:text-white"
          size={"lg"}
          style={{ backgroundColor: "#30AF5B", borderColor: "#30AF5B" }}
        >
          Get Started
          <ArrowUpRight className="w-5 h-5" />
        </Button>
      </Link>

      {/* Features Section */}
      <section className="w-full border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
          <div className="mb-8 text-center">
            <div
              className={`${jetbrainsMono.className} mb-3 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#30AF5B]`}
            >
              <Sparkles size={13} strokeWidth={2} />
            </div>
            <h2
              className={`${sora.className} mb-4 text-3xl font-bold text-white md:text-4xl`}
            >
              Everything you need to code faster
            </h2>
            <p className="mx-auto max-w-xl text-lg text-zinc-400">
              Built for developers who want to move fast without breaking
              things.
            </p>
          </div>

          <MotionSlider items={features} type="features" />
        </div>
      </section>

      {/* Templates / Starter Section — img2 full-bleed across the whole section */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-zinc-950/85" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
          <div className="mb-8 text-center">
            <div
              className={`${jetbrainsMono.className} mb-3 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-zinc-400`}
            >
              <LayoutGrid size={13} strokeWidth={2} />
            </div>
            <h2
              className={`${sora.className} mb-4 text-3xl font-bold text-white md:text-4xl`}
            >
              Start with a template
            </h2>
            <p className="mx-auto max-w-xl text-lg text-zinc-400">
              Production-ready templates to kickstart your project instantly.
            </p>
          </div>

          <MotionSlider items={templates} type="templates" />
        </div>
      </section>
    </div>
  );
}