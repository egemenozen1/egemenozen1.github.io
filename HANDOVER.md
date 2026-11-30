# Portfolio handover (read this first)

Current technical state. Update it when a work session ends. Commands: README. Design: [docs/DESIGN.md](docs/DESIGN.md).

Updated 2026-11-30 (published `main` `a05de19`, PR #17).

## State
| Area | State |
|---|---|
| Live | https://egemenozen1.github.io/ (GitHub Pages, public repository `egemenozen1/egemenozen1.github.io`). Published from `main` `a05de19` (PR #17, accuracy corrections) through the manual `deploy.yml` run 46472853209 (reviewed SHA, build and deploy succeeded, 2026-11-30 17:24 UTC). Verified live: the specialist line reads "100 recorded specialist calls", the no-client sentence is present, "122 recorded calls", "six specialists", "independent AI automation practice" and "what I bring to client automations" are gone; the services block now reads "For businesses · MITORIC" (an offer, no client claim); no console errors, no horizontal overflow |
| Folder layout | The local parent folder of the worktrees is not a Git repository (an older Astro copy with `node_modules`). Work happens in worktrees of the site repository: `site-c` (last stabilization branch, merged), `site-b` (design concept B, 3 commits not on `main`, kept as a design alternative), `portfolio-rebuild`, `portfolio-live-fix` (1 commit not on `main`), `github-pages-migration` (22 uncommitted owner changes, kept), `audit-accuracy` (this branch) |
| Accuracy branch | `audit/accuracy-2026-11-30` merged into `main` (PR #17); branch kept on GitHub |
| Tests (2026-11-30, accuracy branch) | `npm test` 3/3, `check:source` 0 failures, `build` 12 pages, `check:dist` 0 failures, `check:browser` passed (42 viewport checks, dialog, no-JS fallbacks, reduced motion, keyboard, CSP, console) against `astro preview`; corrected page viewed in a browser |

## Open work
- The skills strip ("For teams hiring") and the tools list stay as they are until the owner updates skill levels (F3).
- Story canvas animation still draws six specialist nodes (visual abstraction, no text claim).
- Branch and worktree cleanup proposal: the owner's audit records (CH-28); nothing is deleted without approval.

## Next step
Normal work from `main`; any further text change goes through a PR and the manual `deploy.yml` gate.
