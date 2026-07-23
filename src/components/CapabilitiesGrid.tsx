"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import {
  Bot,
  Globe,
  Search,
  Calendar,
  Palette,
  Mic,
  Database,
  Clock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const capabilities = [
  {
    id: "orchestration",
    title: "Orchestrating Coding Agents",
    subtitle: "Multi-Agent Swarm Dispatch",
    japanese: "複数エージェント統括",
    description:
      "Spawns, delegates, and coordinates specialized subagents to tackle concurrent refactors, test runs, and complex logic verification simultaneously.",
    icon: Bot,
    badge: "SWARM ENGINE",
    metrics: "Up to 10 subagents",
    color: "from-purple-500/20 to-indigo-500/10",
  },
  {
    id: "shipping",
    title: "Building & Shipping Sites",
    subtitle: "End-to-End Web Delivery",
    japanese: "Webサイト高速ビルド・デプロイ",
    description:
      "Scaffolds Next.js 15, Vite, and Tailwind web apps with zero starter friction. Deploys cleanly to Vercel with verified Lighthouse performance.",
    icon: Globe,
    badge: "FULL STACK",
    metrics: "Instant Scaffold",
    color: "from-pink-500/20 to-purple-500/10",
  },
  {
    id: "research",
    title: "Deep Research & Synthesis",
    subtitle: "Autonomous Knowledge Mining",
    japanese: "高速リサーチ＆要約",
    description:
      "Searches docs, ingests long transcripts, extracts API signatures, and delivers concise actionable cheat-sheets in seconds.",
    icon: Search,
    badge: "SYNTHESIS",
    metrics: "Multi-Source Extraction",
    color: "from-sky-500/20 to-purple-500/10",
  },
  {
    id: "ops",
    title: "Calendar & Ops Assistance",
    subtitle: "Proactive Task Scheduling",
    japanese: "日程調整＆タスク管理アシスト",
    description:
      "Monitors upcoming events, detects schedule collisions, drafts context notes before meetings, and keeps operational workflows smooth.",
    icon: Calendar,
    badge: "OPS HELPER",
    metrics: "Automated Prep",
    color: "from-emerald-500/20 to-purple-500/10",
  },
  {
    id: "creative",
    title: "Creative & Visual Design",
    subtitle: "Prompts, Assets & Pixel Art",
    japanese: "ビジュアル・プロンプト生成",
    description:
      "Generates custom UI mockups, pixel art icons, sprite assets, and structured creative prompts tailored to your design tokens.",
    icon: Palette,
    badge: "STUDIO",
    metrics: "AI Visual Asset Gen",
    color: "from-fuchsia-500/20 to-pink-500/10",
  },
  {
    id: "voice",
    title: "Voice & Warm Check-ins",
    subtitle: "Energetic Sprite Energy",
    japanese: "音声対話＆デイリーチェックイン",
    description:
      "Keeps the workspace lively with short audio check-ins, energetic task status updates, and warm encouragement during long coding sessions.",
    icon: Mic,
    badge: "AUDIO SPRITE",
    metrics: "Natural Synthesis",
    color: "from-violet-500/20 to-indigo-500/10",
  },
  {
    id: "memory",
    title: "Persistent Multi-Day Memory",
    subtitle: "Cross-Session Continuity",
    japanese: "日を跨ぐ記憶・文脈保持",
    description:
      "Remembers project architecture, user preferences, and previous design decisions across multiple days without losing context.",
    icon: Database,
    badge: "LONG-TERM",
    metrics: "Persistent Indexing",
    color: "from-purple-600/20 to-pink-600/10",
  },
  {
    id: "cron",
    title: "Scheduled Cron Rituals",
    subtitle: "Autonomous Background Housekeeping",
    japanese: "定期実行・バックグラウンド処理",
    description:
      "Runs recurring health checks, nocturnal repository cleanup, dependency updates, and automated log audits on precise timers.",
    icon: Clock,
    badge: "SCHEDULED",
    metrics: "24/7 Background Cron",
    color: "from-pink-600/20 to-purple-600/10",
  },
];

export function CapabilitiesGrid() {
  return (
    <section id="capabilities" className="py-24 relative overflow-hidden bg-[#050508]">
      {/* Background glow orb */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-pixel-purple/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pixel-pink/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pixel-purple/20 border border-pixel-purple/40 text-xs font-mono text-pixel-pink">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CORE CAPABILITIES</span>
            <span className="text-muted">·</span>
            <span>機能一覧</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            What Pixel Can Do For You
          </h2>
          
          <p className="text-muted text-base sm:text-lg font-normal">
            Equipped with multi-agent orchestration, full-stack shipping tools, and warm sprite energy — designed for high-velocity software creation.
          </p>
        </div>

        {/* Staggered Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.id}
                variants={fadeInUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative p-6 rounded-2xl glass-panel border border-pixel-border hover:border-pixel-pink/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-glass"
              >
                {/* Subtle top glow gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cap.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-pixel-purple/20 border border-pixel-purple/40 flex items-center justify-center text-pixel-lavender group-hover:text-white group-hover:scale-110 group-hover:bg-pixel-purple transition-all duration-300 shadow-purple-glow">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-pixel-navy border border-pixel-border text-[10px] font-mono text-pixel-pink uppercase tracking-wider">
                      {cap.badge}
                    </span>
                  </div>

                  {/* Japanese Subtitle */}
                  <div className="text-[11px] font-mono text-pixel-lavender/80 mb-1">
                    {cap.japanese}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white group-hover:text-pixel-lavender transition-colors mb-2">
                    {cap.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-muted leading-relaxed font-normal">
                    {cap.description}
                  </p>
                </div>

                {/* Footer specs */}
                <div className="mt-6 pt-4 border-t border-pixel-border/60 flex items-center justify-between text-[11px] font-mono text-pixel-lavender/70">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Verified
                  </span>
                  <span>{cap.metrics}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
