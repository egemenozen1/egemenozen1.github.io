# Portfolio handover (read this first)

Current technical state. Update it when a work session ends. Commands: README. Design: [docs/DESIGN.md](docs/DESIGN.md).

Updated 2026-11-30 (accuracy branch: two remaining claims corrected, browser check run).

## State
| Area | State |
|---|---|
| Live | https://egemenozen1.github.io/ (GitHub Pages, public repository `egemenozen1/egemenozen1.github.io`). Published from `main` `5cfe44e` (PR #16) through the manual `deploy.yml` workflow (reviewed SHA + owner approval) |
| Folder layout | The local parent folder of the worktrees is not a Git repository (an older Astro copy with `node_modules`). Work happens in worktrees of the site repository: `site-c` (last stabilization branch, merged), `site-b` (design concept B, 3 commits not on `main`, kept as a design alternative), `portfolio-rebuild`, `portfolio-live-fix` (1 commit not on `main`), `github-pages-migration` (22 uncommitted owner changes, kept), `audit-accuracy` (this branch) |
| Accuracy branch | `audit/accuracy-2026-11-30` (on GitHub, from `main` `5cfe44e`): nine specialists instead of six; EGO AI Studio described as the personal operations system (no clients yet, AI-assisted development stated); n8n removed from the Studio stack; Ictavo demo described with live public data (sample holdings) and open rights checks; business door labelled MITORIC (owner decision A9). Not pushed, not published 2026-11-30: "122 recorded calls" replaced by the specialists' own share (100 calls, mostly review and research, two specialists used once or twice; source: Master Audit usage count 17-30 Nov); "what I bring to client automations" now says how I would approach automation work for others and that no client project is delivered yet; section heading "client work" became "automation work" |
| Tests (2026-11-30, accuracy branch) | `npm test` 3/3, `check:source` 0 failures, `build` 12 pages, `check:dist` 0 failures, `check:browser` passed (42 viewport checks, dialog, no-JS fallbacks, reduced motion, keyboard, CSP, console) against `astro preview`; corrected page viewed in a browser |

## Open work
- Owner: approve the PR into `main`, the merge and the `deploy.yml` run (reviewed SHA). The skills strip ("For teams hiring") and the tools list stay as they are until the owner updates skill levels (F3).
- Story canvas animation still draws six specialist nodes (visual abstraction, no text claim).
- Branch and worktree cleanup proposal: the owner's audit records (CH-28); nothing is deleted without approval.

## Next step
Owner review of `audit/accuracy-2026-11-30`, then the normal release gate.
