"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Zap, Shield, Cpu, Flame, RefreshCw } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function MotionPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinnedCardRef = useRef<HTMLDivElement>(null);
  const coreOrbRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [manualScrub, setManualScrub] = useState(0);

  const stages = [
    {
      title: "STAGE 1: SIGNAL DETECTION",
      japanese: "シグナル感知",
      desc: "Sub-millisecond ambient listener picks up raw developer prompt signals.",
      color: "#a78bfa",
      coreScale: 1,
      glow: "0 0 30px rgba(167,139,250,0.4)",
    },
    {
      title: "STAGE 2: AGENT MATRIX CONVERGENCE",
      japanese: "エージェント空間収束",
      desc: "Multi-agent sub-routine swarm aligns into high-speed parallel execution nodes.",
      color: "#c084fc",
      coreScale: 1.35,
      glow: "0 0 50px rgba(192,132,252,0.6)",
    },
    {
      title: "STAGE 3: NEON OVERDRIVE PROTOCOL",
      japanese: "ネオン・オーバードライブ",
      desc: "Synthesizing full-stack builds, real-time tests, and responsive layout tokens.",
      color: "#e879f9",
      coreScale: 1.7,
      glow: "0 0 70px rgba(232,121,249,0.8)",
    },
    {
      title: "STAGE 4: AUTONOMOUS HARMONY",
      japanese: "自律ハーモニー完了",
      desc: "Empirical build exit code 0 verified. Keeps the signal warm for the next mission.",
      color: "#38bdf8",
      coreScale: 2.1,
      glow: "0 0 90px rgba(56,189,248,0.9)",
    },
  ];

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current || !pinnedCardRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1500",
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const progress = self.progress;
            setManualScrub(Math.round(progress * 100));
            const newIndex = Math.min(
              stages.length - 1,
              Math.floor(progress * stages.length)
            );
            setActiveStageIndex(newIndex);
          },
        },
      });

      // Animate core orb scale, rotation, and background color during scroll
      tl.to(coreOrbRef.current, {
        scale: 2.2,
        rotate: 360,
        ease: "none",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="playground" className="relative bg-[#050508] border-t border-pixel-purple/15">
      {/* Pinned Scrub Container */}
      <div
        ref={containerRef}
        className="min-h-screen w-full flex flex-col items-center justify-center py-16 px-4 relative overflow-hidden bg-radial-gradient"
      >
        {/* Background Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pixel-pink/15 border border-pixel-pink/30 text-xs font-mono text-pixel-pink">
            <Zap className="w-3.5 h-3.5" />
            <span>GSAP SCROLLTRIGGER MATRIX</span>
            <span className="text-muted">·</span>
            <span>スクロール scrub</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Motion Playground
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Scroll down (or use the interactive scrub slider below) to trigger GSAP pinned stage transformations.
          </p>
        </div>

        {/* Center Interactive Pinned Card */}
        <div
          ref={pinnedCardRef}
          className="relative z-10 w-full max-w-3xl glass-panel rounded-3xl border border-pixel-border p-8 sm:p-12 shadow-purple-glow flex flex-col items-center justify-center text-center space-y-8"
        >
          {/* Top Status Header */}
          <div className="w-full flex items-center justify-between border-b border-pixel-border/80 pb-4 text-xs font-mono">
            <span className="text-pixel-lavender flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pixel-pink animate-ping" />
              GSAP PINNED STAGE
            </span>
            <span className="text-muted">SCRUB: <strong className="text-white">{manualScrub}%</strong></span>
          </div>

          {/* Interactive Core Orb */}
          <div className="relative my-4 w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
            {/* Outer animated ring */}
            <div
              className="absolute inset-0 rounded-full border-2 border-dashed transition-colors duration-500 animate-spin"
              style={{
                borderColor: stages[activeStageIndex].color,
                animationDuration: `${12 - activeStageIndex * 2.5}s`,
              }}
            />

            {/* Core Morph Orb */}
            <div
              ref={coreOrbRef}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center text-white transition-all duration-500 relative"
              style={{
                background: `radial-gradient(circle, ${stages[activeStageIndex].color} 0%, rgba(10,10,18,0.9) 80%)`,
                boxShadow: stages[activeStageIndex].glow,
              }}
            >
              <Sparkles className="w-8 h-8 animate-pulse text-white" />
            </div>
          </div>

          {/* Stage Details */}
          <div className="space-y-2 max-w-lg">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-pixel-purple/30 text-pixel-pink border border-pixel-pink/40">
              {stages[activeStageIndex].japanese}
            </span>
            <h3
              className="text-xl sm:text-2xl font-extrabold tracking-tight transition-colors duration-300"
              style={{ color: stages[activeStageIndex].color }}
            >
              {stages[activeStageIndex].title}
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {stages[activeStageIndex].desc}
            </p>
          </div>

          {/* Manual Scrub Slider Controls (for easy non-scroll interaction) */}
          <div className="w-full max-w-md pt-4 border-t border-pixel-border/60 space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-muted">
              <span>Manual Scrub Override</span>
              <span>{manualScrub}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={manualScrub}
              onChange={(e) => {
                const val = Number(e.target.value);
                setManualScrub(val);
                const idx = Math.min(stages.length - 1, Math.floor((val / 100) * stages.length));
                setActiveStageIndex(idx);
              }}
              className="w-full accent-pixel-pink bg-pixel-navy rounded-lg cursor-pointer h-2"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
