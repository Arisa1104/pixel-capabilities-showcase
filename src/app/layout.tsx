import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PIXEL — Personal AI Sprite & Agent Companion",
  description:
    "Pixel is a personal AI sprite and autonomous agent companion that keeps the signal warm. Orchestrating coding agents, building web apps, deep research, and cron rituals.",
  keywords: [
    "Pixel",
    "AI Agent",
    "Autonomous Sprite",
    "Agent Companion",
    "Next.js 15",
    "Framer Motion",
    "GSAP ScrollTrigger",
  ],
  authors: [{ name: "Pixel Sprite" }],
  openGraph: {
    title: "PIXEL — Personal AI Sprite",
    description: "Keeps the signal warm. Bugs are just digital dust.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans bg-[#050508] text-[#f4f4f5] antialiased selection:bg-pixel-purple selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
