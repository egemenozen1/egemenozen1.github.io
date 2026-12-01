# Portfolio handover (read this first)

Current technical state. Update it when a work session ends. Commands: README. Design: [docs/DESIGN.md](docs/DESIGN.md).

Updated 2026-11-30 (published `main` `016865c`, PR #19).

## State
| Area | State |
|---|---|
| Live | https://egemenozen1.github.io/ (GitHub Pages, public repository `egemenozen1/egemenozen1.github.io`). Published from `main` `016865c` (PR #19, open-source developer tools) through the manual `deploy.yml` run 46529711210 (reviewed SHA, success, 2026-11-30). Verified live: new section and three case pages answer 200, sitemap lists 10 URLs, `check:browser` passed against the live site (70 viewport checks, dialog, no-JS fallbacks, reduced motion, keyboard, CSP, console), desktop and 390 px screenshots reviewed |
| Folder layout | The local parent folder of the worktrees is not a Git repository (an older Astro copy with `node_modules`). Work happens in worktrees of the site repository: `site-c` (last stabilization branch, merged), `site-b` (design concept B, 3 commits not on `main`, kept as a design alternative), `portfolio-rebuild`, `portfolio-live-fix` (1 commit not on `main`), `github-pages-migration` (22 uncommitted owner changes, kept), `audit-accuracy` (this branch) |
| Open-source tools | Homepage section `#open-source` and one case page per tool (Prepublic 0.2.0, AI Session Doctor 0.1.0, AI Config Inspector 0.1.0). Content files carry a `tool` block (version, command, npm and release links). A new tool release needs those fields, the ledger and the GitHub profile README updated |
| GitHub profile | Profile README lives in the public repository `egemenozen1/egemenozen1` (separate from this site) |
| Tests (2026-11-30, PR #19) | `npm test` 3/3, `check:source` 0 failures, `build` 15 pages, `check:dist` 0 failures, `check:browser` passed locally and live (70 viewport checks), `npm audit --omit=dev` 0 vulnerabilities, PR `check` job green |

## Open work
- Design branch `design/signature-experience` (worktree `signature-experience`, local only, not pushed): full redesign on the owner-approved optical-bench direction — one continuous glass-plasmid WebGL scene behind the homepage, Instrument Serif + Geist + Geist Mono (Bricolage removed), one dark palette with a printed-sheet lab, SVG story figures, pinned horizontal plate gallery, instruments list (the toolkit marquee and its browser checks were replaced by checks for the new list and the deferred gallery). Concept: `docs/DESIGN.md`. All checks green. Waiting for the owner's final visual approval; merge, push and deploy only after it. Screenshots: vault `80_Ekler/Portfolyo/2026-12-01 Signature Experience/`.
- GitHub profile, owner actions: set bio and location, and pin the featured repositories (the CLI token has no `user` scope and GitHub has no API for pins). Confirm which LinkedIn address is correct: this site uses `/in/egemen-ozen`, the GitHub profile website field uses a different spelling.
- CI on the latest commit of `ai-session-doctor` and `ai-config-inspector` shows as failed (cancelled macOS jobs; one Windows browser-check file lock). The release preparation commits passed; a re-run was not started.
- The skills strip ("For teams hiring") and the tools list stay as they are until the owner updates skill levels (F3).
- Story canvas animation still draws six specialist nodes (visual abstraction, no text claim).
- Branch and worktree cleanup proposal: the owner's audit records (CH-28); nothing is deleted without approval.

## Next step
Normal work from `main`; any further text change goes through a PR and the manual `deploy.yml` gate.
