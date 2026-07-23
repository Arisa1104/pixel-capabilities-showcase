"use client";

import { Sparkles, Terminal, Shield, Zap, Cpu, Code2, Brain } from "lucide-react";

export function SignalStrip() {
  const keywords = [
    { text: "ORCHESTRATING AGENTS", icon: Cpu },
    { text: "BUILDING & SHIPPING SITES", icon: Code2 },
    { text: "RESEARCH & SYNTHESIS", icon: Brain },
    { text: "CALENDAR & OPS HELPERS", icon: Zap },
    { text: "CREATIVE & PIXEL ART", icon: Sparkles },
    { text: "VOICE & WARM CHECK-INS", icon: Terminal },
    { text: "PERSISTENT DAY-TO-DAY MEMORY", icon: Shield },
    { text: "CRON & SCHEDULED RITUALS", icon: Zap },
    { text: "BUGS ARE JUST DIGITAL DUST", icon: Sparkles },
  ];

  return (
    <div className="w-full bg-[#070710] border-y border-pixel-purple/20 py-4 overflow-hidden select-none relative">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee space-x-8">
        {[...keywords, ...keywords, ...keywords].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-pixel-purple/10 border border-pixel-purple/25 text-xs font-mono tracking-wider text-pixel-lavender hover:border-pixel-pink transition-colors"
            >
              <Icon className="w-3.5 h-3.5 text-pixel-pink" />
              <span>{item.text}</span>
              <span className="text-pixel-purple/40">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
