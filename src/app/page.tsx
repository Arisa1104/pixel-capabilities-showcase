import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignalStrip } from "@/components/SignalStrip";
import { CapabilitiesGrid } from "@/components/CapabilitiesGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { MotionPlayground } from "@/components/MotionPlayground";
import { Toolkit } from "@/components/Toolkit";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050508] text-foreground flex flex-col selection:bg-pixel-purple selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section with interactive Pixel Sprite Orb */}
      <Hero />

      {/* Kinetic Signal Marquee */}
      <SignalStrip />

      {/* Capabilities Grid (Staggered Scroll Animation) */}
      <CapabilitiesGrid />

      {/* How Pixel Works (5-stage Stepped Narrative) */}
      <HowItWorks />

      {/* Motion Playground (GSAP ScrollTrigger Pinned Scrub) */}
      <MotionPlayground />

      {/* Toolkit Chip Cloud */}
      <Toolkit />

      {/* Footer with Faux Signal Dispatcher */}
      <Footer />
    </main>
  );
}
