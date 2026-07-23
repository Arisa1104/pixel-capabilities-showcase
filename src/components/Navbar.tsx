"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Cpu, Zap, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050508]/85 backdrop-blur-md border-b border-pixel-lavender/15 py-3 shadow-glass"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-pixel-purple to-pixel-pink p-0.5 shadow-purple-glow">
            <div className="w-full h-full bg-[#050508] rounded-[7px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
              <Sparkles className="w-5 h-5 text-pixel-lavender group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wider text-xl bg-clip-text text-transparent bg-gradient-to-r from-white via-pixel-lavender to-pixel-pink">
                PIXEL
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono bg-pixel-purple/20 text-pixel-pink border border-pixel-purple/40">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE
              </span>
            </div>
            <span className="text-[10px] font-mono text-pixel-lavender/70 uppercase tracking-widest hidden sm:inline">
              AI Agent Companion
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <a
            href="#capabilities"
            className="hover:text-pixel-lavender transition-colors relative py-1 hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-pixel-pink"
          >
            Capabilities
          </a>
          <a
            href="#how-it-works"
            className="hover:text-pixel-lavender transition-colors relative py-1 hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-pixel-pink"
          >
            Workflow
          </a>
          <a
            href="#playground"
            className="hover:text-pixel-lavender transition-colors relative py-1 hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-pixel-pink"
          >
            Motion Matrix
          </a>
          <a
            href="#toolkit"
            className="hover:text-pixel-lavender transition-colors relative py-1 hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-pixel-pink"
          >
            Toolkit
          </a>
        </nav>

        {/* Call to Action */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#signal-box"
            className="px-4 py-2 text-xs font-mono font-semibold rounded-lg bg-pixel-purple/20 text-pixel-lavender border border-pixel-purple/40 hover:bg-pixel-purple hover:text-white transition-all duration-200 shadow-purple-glow flex items-center gap-2"
          >
            <Zap className="w-3.5 h-3.5 text-pixel-pink" />
            SEND SIGNAL
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-muted hover:text-white bg-pixel-navy border border-pixel-border"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-[#0a0a12]/95 backdrop-blur-xl border-b border-pixel-border px-6 py-6 mt-2 space-y-4"
        >
          <a
            href="#capabilities"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-foreground hover:text-pixel-lavender"
          >
            Capabilities
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-foreground hover:text-pixel-lavender"
          >
            Workflow
          </a>
          <a
            href="#playground"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-foreground hover:text-pixel-lavender"
          >
            Motion Matrix
          </a>
          <a
            href="#toolkit"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-foreground hover:text-pixel-lavender"
          >
            Toolkit
          </a>
          <a
            href="#signal-box"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center w-full py-2.5 text-xs font-mono font-semibold rounded-lg bg-pixel-purple text-white shadow-purple-glow"
          >
            ⚡ SEND SIGNAL
          </a>
        </motion.div>
      )}
    </header>
  );
}
