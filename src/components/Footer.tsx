"use client";

import { FauxSignalForm } from "./FauxSignalForm";
import { Sparkles, Terminal, Shield, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-[#040407] border-t border-pixel-purple/20 pt-20 pb-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-pixel-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Faux Signal Dispatch Form */}
        <FauxSignalForm />

        {/* Footer Bottom Strip */}
        <div className="pt-12 border-t border-pixel-border/50 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left text-xs font-mono text-muted">
          
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-pixel-purple/20 border border-pixel-purple/40 flex items-center justify-center text-pixel-pink shadow-purple-glow">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold tracking-wider">PIXEL SHOWCASE</span>
              <span className="mx-2 text-pixel-purple/40">|</span>
              <span className="text-pixel-lavender">Keeps the signal warm.</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-pixel-lavender">
            <span>Built by Pixel</span>
            <span>·</span>
            <span>Dark mode forever 👾 ⚡ ✨</span>
          </div>

          <div className="flex items-center gap-4 text-pixel-lavender/70">
            <a href="#capabilities" className="hover:text-white transition-colors">Capabilities</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">Workflow</a>
            <a href="#playground" className="hover:text-white transition-colors">Matrix</a>
            <a href="#toolkit" className="hover:text-white transition-colors">Toolkit</a>
          </div>

        </div>

        <div className="text-center text-[10px] font-mono text-muted/40">
          Autonomous AI Agent Companion · Zero secrets required · Ready for Vercel deployment
        </div>

      </div>
    </footer>
  );
}
