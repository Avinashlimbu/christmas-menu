# Christmas Menu 2026

Web menu for Avi & Maiha's Christmas party. Guests open it on their phones at the party.
- **Party:** Saturday, Dec 26, 2026, from 12:00
- **Live:** https://avinashlimbu.github.io/christmas-menu/ (GitHub Pages, base path `/christmas-menu/`)
- **2025 version:** preserved at git tag `v2025`. Don't reuse its code or look.

## Why this project exists
1. Ship a 2026 menu that feels hand-made and personal.
2. Avi is learning to build with Claude (CLAUDE.md, skills, step-by-step workflow).
   Briefly explain the "why" of new concepts, then let Avi do or approve each step.

## Design: Hand-Drawn Holiday Card
Feel: a homemade card someone drew for you. Warm, cozy, slightly imperfect on purpose.
- **Background:** warm off-white paper (subtle paper texture is fine)
- **Colors:** risograph-style red, pine green and mustard, with dark-brown "pencil" text.
  Flat colors only.
- **Type:** a handwritten font for headings (e.g. Klee One / Yomogi for JP, a hand-lettered
  Latin font for EN) and a clean, readable font for descriptions (e.g. Zen Kaku Gothic New)
- **Details:** small pencil-sketch doodles (SVG), washi-tape accents, slightly rotated
  elements, hand-drawn dividers instead of straight lines
- **Motion:** calm and paper-like. The slow sleigh flyover and the envelope opening are OK;
  respect `prefers-reduced-motion`. Nothing bouncy or flashy.

### Never (the "AI look")
Gradients, gradient text, glows, blur and glass effects, neon, emoji in headings or dish names,
bouncing icons, icon libraries as decoration, generic card grids, dark mode with red/green glow.

## Content
- Courses in order: Starters, Soup, Salad, Mains, Desserts, Drinks (adjust to the real menu)
- Each dish: English name plus a 1–2 sentence Japanese description, warm and polite (です/ます)
- All menu content lives in `src/data/menu.json`, never hard-coded in components.
- Header: date and time. Footer: "With love, Avi & Maiha" plus a short Japanese thank-you.
- Optional music toggle: small, off by default.

## Features (build one at a time, in this order)
1. **Envelope intro:** closed envelope with wax seal; tap to open into the menu.
2. **Santa sleigh:** hand-drawn sleigh and two reindeer glide across now and then; a tap sends it off.
3. **Location:** hand-drawn map card with address; tap opens Google Maps.
4. **Photo gallery 2024 / 2025:** taped polaroids, year tabs, swipe, tap to enlarge.
   Photos compressed (~200 KB each) before committing.
5. **Wi-Fi card:** network name only on the site. The password is never in the repo: `npm run wifi-card` asks for it and makes a gitignored printable QR card (`wifi-card.local.html`) for the fridge.
6. **Countdown:** "N days to go" before Dec 26; shows the menu on the day.
7. **Hearts:** tap to heart favorite dishes; saved in `localStorage` only.

## Tech
- Vite + React + TypeScript, npm. Plain CSS (no UI libraries). Add a dependency only when it earns its place.
- Small components: Header, Course, Dish, MusicToggle, Footer
- Mobile-first; must look right at 375px wide.
- Deploy: `.github/workflows/main.yml` → GitHub Pages. Never commit `node_modules` or `dist`.

## Working style & saving tokens
- Small steps. Propose before big changes. Short replies with no recaps.
- Show diffs or changed lines, not whole files, unless asked.
- Read only the files a task needs. Never read `node_modules`, `package-lock.json` or `dist/`.
- Ask one quick question rather than guessing and redoing work.
- Warn before anything expensive (big refactors, many files) and suggest a lighter option.
- When we repeat something, suggest turning it into a skill in `.claude/skills/`.
