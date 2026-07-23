"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { Terminal, Cpu, Shield, Sparkles, Layers, Code, Zap, Globe, GitBranch, Database, Clock, FileText, Activity } from "lucide-react";

const toolCategories = [
  { id: "all", name: "ALL TOOLKITS" },
  { id: "core", name: "CORE ENGINE" },
  { id: "frameworks", name: "FRAMEWORKS" },
  { id: "ops", name: "AUTONOMOUS OPS" },
];

const tools = [
  { name: "Terminal CLI", category: "core", level: "Primary", desc: "Unrestricted bash command execution & subprocess control", icon: Terminal },
  { name: "Browser Automation", category: "core", level: "High", desc: "Headless web scraping, DOM inspection & state assertion", icon: Globe },
  { name: "Git Versioning", category: "ops", level: "Core", desc: "Branching, diff inspection, log audits & safety rollbacks", icon: GitBranch },
  { name: "Multi-Agent Swarm", category: "core", level: "Ultra", desc: "Concurrent subagent dispatch & background task manager", icon: Cpu },
  { name: "Vector Store", category: "ops", level: "Memory", desc: "Persistent semantic embeddings for cross-day context", icon: Database },
  { name: "LLM Router", category: "core", level: "Intelligence", desc: "Dynamic model routing (Pro / Flash / Fast reasoning)", icon: Sparkles },
  { name: "Next.js 15 App Router", category: "frameworks", level: "Web", desc: "React Server Components, edge routes & static output", icon: Code },
  { name: "Framer Motion 12", category: "frameworks", level: "UI", desc: "Physics-based micro-interactions, gestures & staggered reveals", icon: Layers },
  { name: "GSAP + ScrollTrigger", category: "frameworks", level: "Motion", desc: "Pinned scroll scrubs, morphing timelines & canvas physics", icon: Zap },
  { name: "Tailwind CSS v3", category: "frameworks", level: "Style", desc: "Utility-first design tokens, custom glassmorphism & gradients", icon: Layers },
  { name: "Cron Scheduler", category: "ops", level: "Automated", desc: "Background health checks, nocturnal builds & timer notifications", icon: Clock },
  { name: "Context Notes", category: "ops", level: "Knowledge", desc: "Markdown artifacts, session logs & architectural specs", icon: FileText },
  { name: "Empirical Audit Engine", category: "core", level: "Verification", desc: "Zero-patch build verification & lint assertion", icon: Activity },
  { name: "Vercel Edge Platform", category: "frameworks", level: "Deploy", desc: "Instant zero-config static & serverless deployments", icon: Globe },
];

export function Toolkit() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTool, setSelectedTool] = useState<typeof tools[0] | null>(null);

  const filteredTools =
    activeCategory === "all"
      ? tools
      : tools.filter((t) => t.category === activeCategory);

  return (
    <section id="toolkit" className="py-24 relative bg-[#070712] border-t border-pixel-purple/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pixel-purple/20 border border-pixel-purple/40 text-xs font-mono text-pixel-pink">
            <Cpu className="w-3.5 h-3.5" />
            <span>TOOLKIT & PROTOCOLS</span>
            <span className="text-muted">·</span>
            <span>開発環境・スタック</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Integrated Agent Toolkit
          </h2>

          <p className="text-muted text-base sm:text-lg">
            Logo-less, protocol-driven primitives powering Pixel&apos;s daily operations.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {toolCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 border ${
                  activeCategory === cat.id
                    ? "bg-pixel-purple text-white border-pixel-pink shadow-purple-glow"
                    : "bg-pixel-navy border-pixel-border text-muted hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Chip Cloud */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3.5 max-w-5xl mx-auto"
        >
          {filteredTools.map((tool) => {
            const Icon = tool.icon;
            const isSelected = selectedTool?.name === tool.name;

            return (
              <motion.button
                key={tool.name}
                variants={fadeInUp}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedTool(isSelected ? null : tool)}
                className={`px-4 py-3 rounded-xl glass-panel border transition-all duration-200 flex items-center gap-3 text-sm font-medium ${
                  isSelected
                    ? "bg-pixel-purple/30 border-pixel-pink text-white shadow-purple-glow"
                    : "border-pixel-border text-pixel-lavender hover:border-pixel-pink/40 hover:text-white"
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-pixel-navy flex items-center justify-center text-pixel-pink border border-pixel-purple/30">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span>{tool.name}</span>
                <span className="text-[10px] font-mono text-muted px-2 py-0.5 rounded bg-pixel-navy/80 border border-pixel-border">
                  {tool.level}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Tool Details Modal Card (if chip clicked) */}
        {selectedTool && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 max-w-lg mx-auto p-5 rounded-2xl bg-pixel-navy/90 border border-pixel-pink shadow-magenta-glow text-center space-y-2 relative"
          >
            <div className="text-[10px] font-mono text-pixel-pink uppercase tracking-widest">
              SELECTED PROTOCOL SPEC
            </div>
            <h4 className="text-lg font-bold text-white flex items-center justify-center gap-2">
              <span>{selectedTool.name}</span>
            </h4>
            <p className="text-xs text-muted leading-relaxed">
              {selectedTool.desc}
            </p>
            <button
              onClick={() => setSelectedTool(null)}
              className="mt-2 text-[10px] font-mono text-pixel-lavender underline hover:text-white"
            >
              Close Spec
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}
