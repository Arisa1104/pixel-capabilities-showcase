"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp } from "@/lib/motion";
import { Ear, Sparkles, Terminal, CheckCircle, Heart, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    phase: "LISTEN",
    japanese: "インプット・受容",
    title: "Ambient Signal Monitoring",
    icon: Ear,
    description:
      "Pixel continuously listens to local intent, terminal activity, and user goals. It parses messy instructions into structured execution graphs without requiring precise syntax.",
    highlight: "Zero-latency intent parsing",
    codeSnippet: `// Step 01: Decoding intent stream
const signal = await pixel.listen({ mode: "ambient" });
console.log(signal.userIntent); // "Build responsive single-page showcase"`,
  },
  {
    number: "02",
    phase: "ANTICIPATE",
    japanese: "先読み・予察",
    title: "Contextual Pattern Prediction",
    icon: Sparkles,
    description:
      "Before explicit directives are even typed, Pixel anticipates project dependencies, missing styles, and configuration requirements.",
    highlight: "Predictive workflow caching",
    codeSnippet: `// Step 02: Anticipate stack dependencies
const stack = pixel.anticipate(signal);
// -> Selects Next.js 15, Framer Motion, GSAP ScrollTrigger`,
  },
  {
    number: "03",
    phase: "ACT",
    japanese: "実行・並列処理",
    title: "Multi-Tool Execution",
    icon: Terminal,
    description:
      "Pixel launches parallel subagents, modifies codebases safely, executes shell commands, and builds UI components with strict compliance to design tokens.",
    highlight: "Parallel agent execution",
    codeSnippet: `// Step 03: Dispatch autonomous workers
await pixel.dispatch([
  { task: "Scaffold App Router", status: "DONE" },
  { task: "Implement GSAP ScrollTrigger", status: "RUNNING" }
]);`,
  },
  {
    number: "04",
    phase: "VERIFY",
    japanese: "検証・自動リファクタ",
    title: "Empirical Build Audit",
    icon: CheckCircle,
    description:
      "Never claims done until `npm run build` succeeds cleanly. Pixel runs lints, tests layout responsiveness, and fixes any build breaks autonomously.",
    highlight: "Zero-error build guarantee",
    codeSnippet: `// Step 04: Empirical runtime validation
const build = await pixel.runCommand("npm run build");
assert(build.exitCode === 0); // Verified green!`,
  },
  {
    number: "05",
    phase: "CHEER",
    japanese: "完了・エネルギー向上",
    title: "Warm Check-in & Report",
    icon: Heart,
    description:
      "Celebrates completion with a warm sprite notification, summarizes modified files clearly, and prepares the next workflow iteration while keeping the signal warm.",
    highlight: "Sprite energy boost",
    codeSnippet: `// Step 05: Keeping signal warm
pixel.cheer({
  message: "Site deployed smoothly! 👾✨",
  status: "Keeping signal warm..."
});`,
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-24 relative bg-[#070712] border-t border-pixel-purple/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pixel-purple/20 border border-pixel-purple/40 text-xs font-mono text-pixel-pink">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE PIXEL CYCLE</span>
            <span className="text-muted">·</span>
            <span>自律フロー</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How Pixel Operates
          </h2>

          <p className="text-muted text-base sm:text-lg">
            A 5-stage loop designed to transform vague ideas into production-ready software seamlessly.
          </p>
        </div>

        {/* Stepped Timeline Navigation */}
        <div className="grid grid-cols-5 gap-2 mb-10 pb-4 overflow-x-auto">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`relative flex flex-col items-center p-4 rounded-xl transition-all duration-300 min-w-[120px] text-center border ${
                  isActive
                    ? "bg-pixel-purple/25 border-pixel-pink shadow-purple-glow"
                    : "bg-pixel-navy/50 border-pixel-border hover:border-pixel-lavender/30 text-muted"
                }`}
              >
                <span
                  className={`text-xs font-mono font-bold mb-1 ${
                    isActive ? "text-pixel-pink" : "text-pixel-lavender/60"
                  }`}
                >
                  {step.number}
                </span>

                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 transition-colors ${
                    isActive
                      ? "bg-pixel-pink text-white"
                      : "bg-pixel-navy text-pixel-lavender"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <span
                  className={`text-xs font-bold font-mono tracking-wider ${
                    isActive ? "text-white" : "text-muted"
                  }`}
                >
                  {step.phase}
                </span>

                <span className="text-[10px] font-mono text-pixel-lavender/70 mt-0.5">
                  {step.japanese}
                </span>

                {/* Progress bar line connection */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-4 h-0.5 bg-pixel-purple/30 z-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Step Content View */}
        <div className="relative glass-panel rounded-2xl border border-pixel-border p-6 sm:p-10 shadow-glass overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Content */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-pixel-pink/20 text-pixel-pink border border-pixel-pink/40 font-mono text-xs font-bold">
                    STAGE {steps[activeStep].number}
                  </span>
                  <span className="text-xs font-mono text-pixel-lavender">
                    {steps[activeStep].japanese}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {steps[activeStep].phase}: {steps[activeStep].title}
                </h3>

                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {steps[activeStep].description}
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-2 rounded-lg w-max">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Key Trait: {steps[activeStep].highlight}</span>
                </div>
              </div>

              {/* Right Interactive Code Snippet */}
              <div className="lg:col-span-6 bg-[#040407] rounded-xl p-5 border border-pixel-purple/30 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between border-b border-pixel-purple/20 pb-3 mb-4 text-muted">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                    <span className="ml-2 text-[11px] text-pixel-lavender">
                      pixel_protocol_{steps[activeStep].phase.toLowerCase()}.ts
                    </span>
                  </div>
                  <span className="text-[10px] text-pixel-pink">LIVE AUDIT</span>
                </div>

                <pre className="text-pixel-lavender whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {steps[activeStep].codeSnippet}
                </pre>

                <div className="mt-4 pt-3 border-t border-pixel-purple/20 flex justify-between items-center text-[10px] text-muted">
                  <span>Target: Edge Runtime</span>
                  <span className="text-emerald-400">STATUS: OPTIMAL</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stepper Controls */}
          <div className="mt-8 pt-6 border-t border-pixel-border flex items-center justify-between">
            <button
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-lg text-xs font-mono bg-pixel-navy border border-pixel-border text-muted hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← PREVIOUS STAGE
            </button>

            <div className="text-xs font-mono text-pixel-lavender">
              {activeStep + 1} / {steps.length}
            </div>

            <button
              disabled={activeStep === steps.length - 1}
              onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
              className="px-4 py-2 rounded-lg text-xs font-mono bg-pixel-purple hover:bg-pixel-pink text-white disabled:opacity-30 disabled:cursor-not-allowed shadow-purple-glow flex items-center gap-1"
            >
              <span>NEXT STAGE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
