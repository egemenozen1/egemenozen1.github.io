# Design language: portfolio

Canonical design reference for this site (Master Audit CH-11, 2026-11-30). Product sites keep their own language (Ictavo `docs/DESIGN_SYSTEM.md`, FutureMe `docs/DESIGN.md`); the shared tool and style guide lives in the vault note "Tasarım Referansları".

## Concept
"From DNA to agents": a scientist's path told in three chapters (DNA → forecasting → a governed agent office). Every project card carries an evidence ledger (`verified`, `live`, `by-design`, `private`, `limit`): the design shows its receipts.

### Signature: the specimen on an optical bench (2026-12-01, branch `design/signature-experience`)
- The page opens and closes on a dark stage (`--bg #0a0a0b`). One object lives there: a glass plasmid, a closed double-stranded DNA loop (a bioengineer's vector for a new instruction; also a closed feedback loop). It is drawn live by one ray-marched fragment shader in `src/components/Specimen.astro`: no 3D library, no textures, no network requests.
- Opening (`variant="hero"`): tilted three-quarter view, slow helical drift, a key light that follows the pointer, a print-like "develop" entrance. Closing (`variant="finale"`): the same loop face-on, framing "Let’s talk." The loop closes.
- Figure captions carry the language through the page: Fig. 01 (hero specimen), Fig. 02–04 (project media), Fig. 05 (finale). Captions restate what the media shows; they never add claims.
- Placement is CSS: `--cx`, `--cy`, `--scale` on `.intro .specimen` / `.contact .specimen` per breakpoint.
- Fallbacks: an SVG still at the same placement when WebGL is missing, software-only (`failIfMajorPerformanceCaveat`), Save-Data is on, or the context is lost; one static frame with reduced motion; the canvas renders only while on screen, at most 30 fps, with adaptive resolution (one timed frame, then long-frame detection). Measured: about 5 ms per frame at 1440×900 on Intel UHD integrated graphics.
- Phase II (owner approved the direction, 2026-12-01): the language runs through the whole site.
  - Light: darkroom (hero) → chapter gels (story: deep green, ultramarine, near-black) → daylight (work, tools, lab, toolkit; static film grain) → dusk (`html[data-theme='dusk']`: method and doors) → darkroom (finale). 404 sits on the stage.
  - Section markers `§ 02 … § 06` with a hairline and a figure range; figures are numbered through the page (Fig. 01 hero, 02a–c story canvas, 03–05 plates, 06–08 tools, 09 forecast chart, 10 finale; case pages count their own Fig. 01…).
  - Every figure sits in a `.mount` with registration marks; the slide tilts toward the pointer while the marks stay. Mounted figures open with a scroll-driven aperture (`clip-path`, CSS only, off with reduced motion or without `animation-timeline`).
  - Flagship case studies open their media on the same colour plate as the homepage card; prose sections are numbered; the next case is a large arrow link.
  - Lab, method and doors avoid boxes: hairline lists, a diptych with A/B labels where the unhovered door dims.
- Three directions were weighed: (A) this optical bench, (B) a monochrome "baseline monument" built from the forecast error band (credible but low impact, close to the rejected lab-paper look), (C) a prism splitting light into the chapter colours (clichéd metaphor, weak reason for 3D). A won on originality and on meaning.

## Tokens (`src/styles/global.css`)
| Token | Value | Use |
|---|---|---|
| `--bg` / `--paper` | `#f2efe8` | Bone background |
| `--fg` / `--ink` | `#111113` | Text, night sections (`--night`) |
| `--acc` / `--signal` | `#2b36ff` | Single accent: links, signals |
| `--sub` / `--mute` | `#55534c` | Secondary text |
| `--ok`, `--warn` | `#1f8a55`, `#a86a00` | Evidence states |
| Night palette | `--night #111113`, `--moon #f2f2f0` | Dark sections and project cards |
| Stage theme | `--bg #0a0a0b`, `--fg #edeae2`, `--acc #a3a9ff`, `--sub #9d9a92` | Opening and closing stage (`html[data-theme='stage']`, set on the homepage before first paint) |

Each project card sets its own section colour (`bg`/`fg` in `src/pages/index.astro`), so the page colour follows the project.

## Type and layout
- Sans: Bricolage Grotesque Variable (width axis); mono: Geist Mono Variable for eyebrows, ledgers and logs.
- Lines are 1 px hairlines; corner radius 4–10 px (pills only for buttons). Open-source tools read as a numbered index, not a card grid.
- Fluid padding `--pad: clamp(18px, 4vw, 56px)`, max width 1440 px, header 64 px, easing `cubic-bezier(0.2, 0.7, 0.1, 1)`.

## Motion
Scroll-driven story canvas and reveal animations (`src/scripts/home-motion.ts`, `StoryCanvas.astro`), all with a `prefers-reduced-motion` path (9 places in `src`). Motion supports the story; content is readable without it.

## Release checks for UI changes
Contrast (WCAG AA), keyboard focus and Escape, reduced motion, three widths (390 / 768 / 1440 px; `npm run check:browser`), page weight, then `npm run check:source`, `npm test`, `npm run build && npm run check:dist`. Publishing runs only through the manual `deploy.yml` workflow with the reviewed `main` SHA and the owner's approval.
