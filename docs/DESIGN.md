# Design language: portfolio

Canonical design reference for this site (Master Audit CH-11, 2026-11-30). Product sites keep their own language (Ictavo `docs/DESIGN_SYSTEM.md`, FutureMe `docs/DESIGN.md`); the shared tool and style guide lives in the vault note "Tasarım Referansları".

## Concept
"From DNA to agents": a scientist's path told in three chapters (DNA → forecasting → a governed agent office). Every project card carries an evidence ledger (`verified`, `live`, `by-design`, `private`, `limit`): the design shows its receipts.

## Tokens (`src/styles/global.css`)
| Token | Value | Use |
|---|---|---|
| `--bg` / `--paper` | `#f2efe8` | Bone background |
| `--fg` / `--ink` | `#111113` | Text, night sections (`--night`) |
| `--acc` / `--signal` | `#2b36ff` | Single accent: links, signals |
| `--sub` / `--mute` | `#55534c` | Secondary text |
| `--ok`, `--warn` | `#1f8a55`, `#a86a00` | Evidence states |
| Night palette | `--night #111113`, `--moon #f2f2f0` | Dark sections and project cards |

Each project card sets its own section colour (`bg`/`fg` in `src/pages/index.astro`), so the page colour follows the project.

## Type and layout
- Sans: Bricolage Grotesque Variable (width axis); mono: Geist Mono Variable for eyebrows, ledgers and logs.
- Fluid padding `--pad: clamp(18px, 4vw, 56px)`, max width 1440 px, header 64 px, easing `cubic-bezier(0.2, 0.7, 0.1, 1)`.

## Motion
Scroll-driven story canvas and reveal animations (`src/scripts/home-motion.ts`, `StoryCanvas.astro`), all with a `prefers-reduced-motion` path (9 places in `src`). Motion supports the story; content is readable without it.

## Release checks for UI changes
Contrast (WCAG AA), keyboard focus and Escape, reduced motion, three widths (390 / 768 / 1440 px; `npm run check:browser`), page weight, then `npm run check:source`, `npm test`, `npm run build && npm run check:dist`. Publishing runs only through the manual `deploy.yml` workflow with the reviewed `main` SHA and the owner's approval.
