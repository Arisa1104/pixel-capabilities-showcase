"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Sparkles, Terminal, ShieldCheck, Zap } from "lucide-react";

export function SpriteOrb() {
  const [activeMood, setActiveMood] = useState<"warm" | "hyper" | "chill">("warm");

  const moods = {
    warm: { name: "WARM SIGNAL", color: "from-pixel-lavender via-pixel-purple to-pixel-pink", status: "Keeping signal warm ☕" },
    hyper: { name: "OVERCLOCK", color: "from-amber-400 via-pixel-magenta to-pixel-purple", status: "Orchestrating agents ⚡" },
    chill: { name: "STANDBY", color: "from-cyan-400 via-pixel-lavender to-purple-600", status: "Memory index sync 🔮" },
  };

  return (
    <div className="relative w-full max-w-lg aspect-square mx-auto flex items-center justify-center select-none">
      {/* Outer ambient glow background */}
      <div className="absolute inset-0 bg-radial-gradient opacity-80 blur-3xl pointer-events-none" />

      {/* Orbital Ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-[85%] h-[85%] rounded-full border border-dashed border-pixel-lavender/25"
      />

      {/* Orbital Ring 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute w-[68%] h-[68%] rounded-full border border-pixel-pink/30 border-t-transparent border-b-transparent"
      />

      {/* Orbital Ring 3 (Tight) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute w-[50%] h-[50%] rounded-full border border-pixel-magenta/40 border-l-transparent"
      />

      {/* Floating Orbital Nodes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-[80%] h-[80%] pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-pixel-pink shadow-magenta-glow flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-pixel-cyan shadow-purple-glow" />
      </motion.div>

      {/* Main Pixel Sprite Core Container */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          const moodList: ("warm" | "hyper" | "chill")[] = ["warm", "hyper", "chill"];
          const nextIndex = (moodList.indexOf(activeMood) + 1) % moodList.length;
          setActiveMood(moodList[nextIndex]);
        }}
        className="relative cursor-pointer z-10 flex flex-col items-center justify-center"
      >
        {/* Core Glowing Sphere */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr ${moods[activeMood].color} p-1 shadow-purple-glow relative overflow-hidden flex items-center justify-center`}
        >
          {/* Inner dark core with scanlines */}
          <div className="w-full h-full bg-[#080812]/90 rounded-full flex flex-col items-center justify-center relative backdrop-blur-sm p-4 overflow-hidden border border-pixel-lavender/40">
            {/* Hologram lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(167,139,250,0.1)_50%)] bg-[length:100%_4px] opacity-40 pointer-events-none" />

            {/* Pixel Face expression */}
            <div className="flex items-center gap-6 mb-2">
              <motion.div
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2 }}
                className="w-4 h-6 sm:w-5 sm:h-8 rounded-full bg-gradient-to-b from-white to-pixel-lavender shadow-purple-glow"
              />
              <motion.div
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2 }}
                className="w-4 h-6 sm:w-5 sm:h-8 rounded-full bg-gradient-to-b from-white to-pixel-lavender shadow-purple-glow"
              />
            </div>

            {/* Cute sprite mouth */}
            <div className="w-6 h-2 rounded-full bg-pixel-pink/80 shadow-magenta-glow" />

            {/* Micro badge inside orb */}
            <div className="mt-4 px-2.5 py-0.5 rounded-full bg-pixel-purple/30 border border-pixel-lavender/40 text-[9px] font-mono text-pixel-lavender tracking-wider flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-pixel-pink" />
              PIXEL.AI
            </div>
          </div>
        </motion.div>

        {/* Interactive Mood Badge below sprite */}
        <div className="mt-5 px-3.5 py-1.5 rounded-full bg-pixel-navy/80 border border-pixel-border text-xs font-mono text-pixel-lavender flex items-center gap-2 shadow-glass backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-pixel-pink animate-ping" />
          <span className="font-semibold text-white">{moods[activeMood].name}</span>
          <span className="text-muted">· Click to switch</span>
        </div>
      </motion.div>
    </div>
  );
}
