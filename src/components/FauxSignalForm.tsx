"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, CheckCircle2, Terminal } from "lucide-react";

export function FauxSignalForm() {
  const [signalText, setSignalText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!signalText.trim()) return;

    setIsTransmitting(true);
    setTimeout(() => {
      setIsTransmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const resetForm = () => {
    setSignalText("");
    setSubmitted(false);
  };

  return (
    <div id="signal-box" className="w-full max-w-xl mx-auto glass-panel rounded-3xl p-8 border border-pixel-border shadow-purple-glow relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-pixel-pink/15 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-pixel-purple/20 border border-pixel-purple/40 flex items-center justify-center text-pixel-pink shadow-purple-glow">
          <Terminal className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Send a Signal to Pixel</h3>
          <p className="text-xs text-muted">Test prompt dispatcher · Local feedback demo</p>
        </div>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-8 text-center space-y-4"
        >
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-glass">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">Signal Received! 👾✨</h4>
            <p className="text-xs text-muted font-mono">
              &quot;{signalText}&quot;
            </p>
            <p className="text-xs text-pixel-lavender pt-1">
              Pixel is keeping the signal warm. Bugs are just digital dust!
            </p>
          </div>
          <button
            onClick={resetForm}
            className="px-4 py-2 rounded-lg text-xs font-mono bg-pixel-navy border border-pixel-border text-pixel-pink hover:text-white transition-colors"
          >
            Send Another Signal
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-pixel-lavender mb-2">
              SIGNAL INSTRUCTION PROMPT:
            </label>
            <textarea
              rows={3}
              value={signalText}
              onChange={(e) => setSignalText(e.target.value)}
              placeholder="e.g. Pixel, orchestrate subagents to build a responsive portfolio layout..."
              className="w-full bg-[#040408] border border-pixel-purple/30 rounded-xl p-3.5 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-pixel-pink focus:ring-1 focus:ring-pixel-pink transition-all font-mono resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isTransmitting || !signalText.trim()}
            className="w-full py-3.5 rounded-xl font-semibold text-xs font-mono tracking-wider bg-gradient-to-r from-pixel-purple to-pixel-pink text-white hover:opacity-95 disabled:opacity-40 transition-all duration-200 shadow-purple-glow flex items-center justify-center gap-2"
          >
            {isTransmitting ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>TRANSMITTING SIGNAL...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5 text-white" />
                <span>DISPATCH TO PIXEL</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
