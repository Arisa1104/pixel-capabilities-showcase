"use client";

import { motion } from "framer-motion";
import { SpriteOrb } from "./SpriteOrb";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { ArrowRight, Terminal, Sparkles, Shield, Cpu, Flame } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial-gradient">
      {/* Subtle grid background overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Top Status Pill */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pixel-purple/15 border border-pixel-purple/30 text-xs font-mono text-pixel-lavender">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pixel-pink opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pixel-pink"></span>
              </span>
              <span className="font-semibold text-pixel-pink">PERSONAL AI SPRITE</span>
              <span className="text-muted">|</span>
              <span className="text-muted">言われる前に動く係</span>
            </motion.div>

            {/* Giant Title */}
            <motion.div variants={fadeInUp} className="space-y-2">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-none">
                P I X E L
              </h1>
              <p className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pixel-lavender via-pixel-pink to-pixel-magenta">
                Keeps the signal warm.
              </p>
            </motion.div>

            {/* Subtext */}
            <motion.p variants={fadeInUp} className="text-base sm:text-lg text-muted max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Your autonomous desktop sprite & agent companion. From orchestrating multi-agent code builds to deep research, scheduled rituals, and warm check-ins — bugs are just digital dust.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#capabilities"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-pixel-purple to-pixel-pink text-white hover:opacity-95 transition-all duration-200 shadow-purple-glow flex items-center gap-2 group"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#playground"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-pixel-navy/80 hover:bg-pixel-navy text-foreground border border-pixel-border hover:border-pixel-lavender/40 transition-all duration-200 glass-panel flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-pixel-pink" />
                <span>Motion Matrix</span>
              </a>
            </motion.div>

            {/* Live Telemetry Chips */}
            <motion.div variants={fadeInUp} className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto lg:mx-0">
              <div className="glass-panel p-3 rounded-lg border border-pixel-border text-center lg:text-left">
                <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Status</div>
                <div className="text-xs font-mono font-bold text-emerald-400 mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active Warm
                </div>
              </div>

              <div className="glass-panel p-3 rounded-lg border border-pixel-border text-center lg:text-left">
                <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Autonomy</div>
                <div className="text-xs font-mono font-bold text-pixel-pink mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                  <Cpu className="w-3 h-3" /> Level 4 Proactive
                </div>
              </div>

              <div className="glass-panel p-3 rounded-lg border border-pixel-border text-center lg:text-left">
                <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Latency</div>
                <div className="text-xs font-mono font-bold text-pixel-lavender mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                  <Flame className="w-3 h-3" /> &lt; 12ms Edge
                </div>
              </div>

              <div className="glass-panel p-3 rounded-lg border border-pixel-border text-center lg:text-left">
                <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Rituals</div>
                <div className="text-xs font-mono font-bold text-pixel-cyan mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                  <Terminal className="w-3 h-3" /> 8 Active Cron
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Sprite Orb Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <SpriteOrb />
          </div>

        </div>
      </div>
    </section>
  );
}
