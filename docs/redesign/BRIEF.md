# Portfolio redesign brief

The approved design and content for the new portfolio live in `docs/redesign/prototype.html`: open it in a browser. It is the source of truth for layout, motion, copy and facts. The same prototype is online at https://claude.ai/artifact/D7WFbGBgopKTN5ouXdfogd.

Facts (dates, titles, numbers) come from the CV in `docs/redesign/AnahitaAria_SeniorProductDesigner_CV_2026.pdf`. Where the current site and the CV disagree, the CV wins.

## Before you start

1. The working tree has uncommitted changes. Do not discard them: commit them as they are on a new branch (`git switch -c redesign`, then commit with the message "WIP before redesign"), and do all work on that branch.
2. Read `AGENTS.md`. This is Next.js 16 with breaking changes: read the relevant guide in `node_modules/next/dist/docs/` before writing routing, layout, image or metadata code.
3. Read `.claude/skills/frontend-design.md` and `.claude/skills/responsive-design.md`, and use the shadcn skill in `.agents/skills/shadcn` for any shadcn component.
4. Plan first: list the files you will add, change and delete, and wait for my OK before building.

## Look and feel

- Dark mode is the default, with a light theme toggle (persisted). Both themes use the token values in the prototype's `:root`, `[data-theme="dark"]` and `[data-theme="light"]` blocks. Move them into `globals.css` as CSS variables and map them into Tailwind 4 `@theme`.
- Type: Space Grotesk (display), Inter (body), JetBrains Mono (labels), via `next/font`.
- Accent: #5B84FF in dark, #2457F5 in light. One accent only.
- Background grid paper texture, a left pixel ruler on wide screens, section tags with a pulsing dot on the right.
- Every animation stops under `prefers-reduced-motion: reduce`, with elements in their final place.

## Pages and routes

| Route | Prototype page | Notes |
|---|---|---|
| `/` | Home | Hero with 3D layer object and lens headline, numbers strip, five-step build, stance, selected work (3 cards), under the hood, about teaser, footer |
| `/work` | Work | Filterable grid of all case studies + "More work" list |
| `/about` | About | Bio, experience timeline, education and research, how I work |
| `/contact` | Contact | All contact routes; CV download |
| `/case-study/ai-design-system` | AI-native design system | New. Never name the product (no "Vibe"); show no code, only screenshots |
| `/case-study/backed` | Backed | Keep all existing content and media; restyle to the new system |
| `/case-study/carbazaar` | CarBazaar | Replace the current content with the prototype's version (outcome-first, summary, research, four decisions with screens, outcome). Keep every fact from the current version (10 interviews, observations, personas, Markus, empathy map); only the structure and copy change. Remove every `[METRIC TBD]` placeholder. Reuse the existing images and prototype video |
| `/case-study/gold-investment` | Gold investment app | Full case study from the prototype. Images are in `public/projects/gold/`. Never name the client or brand; prices stay in USD |
| `/case-study/azki` | Draft | Build the template, but keep it out of navigation and the sitemap until I give the content. Keep `[bracket]` placeholders out of production |

Remove `roomie-match` and `/lab` if nothing links to them, after telling me.

## Signature interactions

- **3D object:** three layers (design, code, live) in real 3D. Start with the CSS 3D version from the prototype (`.obj`, `.slab`): pointer tilt, hover/click spread, idle bob. Optional upgrade: React Three Fiber, only if it stays under 150 KB of JS on the home route and has a static fallback.
- **Lens headline:** inverting disc drifting across "Designed, then shipped." (`mix-blend-mode: difference`).
- **The build:** five clickable steps (token, component, layout, code, shipped) with a 000–100% progress number.
- **X-ray toggle** in the nav: outlines sections and shows their spec labels.
- **Five hidden dots** with a "0/5 found" counter and a toast.
- Cards lift 4px on hover; sections rise 14px on entry. Use Motion (framer-motion is installed); add Lenis smooth scroll only if it doesn't fight anchor links.

## Content fixes in `src/data/portfolio.ts` (from the CV)

- Title: "Senior Product Designer | Fintech & Crypto · Design Systems | Shipping designs to production with AI".
- Years: 8+ (not 6+).
- Phone: +39 351 345 6916 (the current value is missing digits).
- Location: Milan, Italy · open to relocation: Germany, Netherlands (not Berlin only). Update `lookingFor` to match.
- Languages: add Italian (basic, everyday conversation); German is A1, actively learning.
- Experience: replace with the CV entries, in this order: MORS; Gold trading platform (confidential, freelance, Jun–Nov 2026); Neperia Group (freelance); Max Holding UI/UX Team Lead (Oct 2023 – Jan 2024, freelance); Max Holding Senior Product Designer (Nov 2022 – Sep 2023, Dubai); Arsh (UX/UI Designer); then one "Earlier experience (2018–2021)" line.
- Stats: 8+ years; 131 frontend PRs merged; ≈80% faster handoff (~2 weeks → 1–2 days); 40+ components shipped Figma to code.
- CV: replace `public/AnahitaAria_ProductDesigner_CV.pdf` with `docs/redesign/AnahitaAria_SeniorProductDesigner_CV_2026.pdf` and point every CV link at it.
- LinkedIn: https://www.linkedin.com/in/anahita-aria (use one spelling everywhere).

## Quality bar

- Responsive at 390, 768, 1280 and 1440 px; no horizontal scroll.
- Accessible: real buttons and links, visible focus, 4.5:1 text contrast in both themes, alt text on every image, captions or labels on videos.
- Performance: `next/image` with `sizes` for every image; videos `preload="none"` and play only when in view; Lighthouse performance 90+ on home (mobile).
- Done means: `npm run lint` and `npm run build` pass, and you've opened every route in both themes at 390 and 1440 px and compared it with the prototype. Send me screenshots of anything that differs.
