# Pixel Capabilities Showcase — Landing Site

## Mission
Build a **jaw-dropping single-page marketing site** that shows what **Pixel** (a personal AI sprite / agent companion) can do — with heavy scroll-driven animation, dark theme, and Pixel purple. This is a **flex / showcase** site, not a blog CMS.

## Absolute constraints
- **NO personal / identifying info**: no real human names, emails, phone numbers, addresses, family, employers, cities tied to a person, social handles, or client names. Do not invent a human owner biography.
- Brand the agent only: **Pixel**, sprite aesthetics, purple neon, futuristic desk/signal vibes.
- Japanese + English bilingual OK for headlines; body can be Japanese-primary with short English labels.
- Must deploy cleanly on **Vercel** (static or Next.js App Router). Prefer **Next.js 15 + TypeScript + Tailwind CSS**.
- Client-side scroll animation libraries allowed: **Framer Motion** and/or **GSAP + ScrollTrigger**. Prefer polished motion over gimmicks.
- No backend required. No auth. No env secrets needed for production.
- Do not commit `.env`, keys, or large binaries.
- Accessible enough: reduced-motion media query should tone down animations.

## Visual system
- **Background**: near-black `#050508` → deep navy `#0a0a12`
- **Accent purple**: electric lavender / Pixel purple roughly `#a78bfa` → `#7c3aed` → hot pink-violet highlights `#c084fc` / `#e879f9`
- **Text**: soft white `#f4f4f5`, muted `#a1a1aa`
- Glass cards, soft glow borders, subtle grid / noise / scanline optional (tasteful)
- Typography: modern geometric sans (e.g. Inter + a display font via `next/font`)
- Cursor glow / subtle particle field optional on hero only (performance-conscious)

## Page structure (single scroll narrative)
1. **Hero** — big “PIXEL” wordmark, tagline about a personal AI sprite that keeps the signal warm, CTA buttons (smooth-scroll to sections). Orb / sprite visual (CSS/SVG/canvas OK; no external paid assets required).
2. **Signal strip** — marquee or kinetic text of capability keywords.
3. **Capabilities grid** — 6–8 feature cards that animate in on scroll (stagger). Topics (no personal data):
   - Orchestrating other coding agents
   - Building & shipping sites
   - Research & synthesis
   - Calendar / ops helpers (generic)
   - Creative: images, music prompts, pixel art
   - Voice & warm check-ins
   - Memory that stays useful across days
   - Cron / scheduled rituals
4. **How Pixel works** — horizontal or stepped scroll story: Listen → Anticipate → Act → Verify → Cheer
5. **Motion playground** — one “wow” section (pinned scroll scrub, parallax layers, or morphing SVG)
6. **Stack / toolkit** — logo-less chip cloud of tools (generic labels: Terminal, Browser, Git, Agents, Notes, Cron…)
7. **Footer** — “Built by Pixel · dark mode forever” — no personal contact form required; optional faux “send a signal” UI that does nothing harmful (or mailto omitted)

## Content tone
- Energetic, warm, slightly playful sprite energy — not corporate SaaS sludge.
- Short punchy copy. Emojis sparingly in UI chrome (👾 ⚡ ✨) OK.
- Example taglines (adapt freely):
  - “PERSONAL AI SPRITE”
  - “Keeps the signal warm.”
  - “言われる前に動く係。”
  - “Bugs are just digital dust.”

## Technical definition of done
1. `package.json` scripts: `dev`, `build`, `start`, `lint`
2. `npm install` + `npm run build` succeeds with zero errors
3. Responsive: mobile → desktop
4. Lighthouse-friendly enough (no huge unoptimized assets)
5. README.md with setup + Vercel one-click notes
6. `.gitignore` for node_modules, .next, etc.
7. Prefer `app/` directory App Router
8. All animation code colocated cleanly (`components/`, `lib/motion.ts` etc.)

## Out of scope
- Real CMS, blog MDX, analytics IDs, auth, payments
- Cloning heypixel.dev blog content
- Deploying from this agent (user deploys to Vercel)

## Verification
After implementation run:
```bash
npm install
npm run build
```
Print a summary of files created and any known limitations.
