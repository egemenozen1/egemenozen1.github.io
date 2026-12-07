# Portfolio handover (read this first)

Current technical state. Update it when a work session ends. Commands: README. Design: [docs/DESIGN.md](docs/DESIGN.md).

Updated 2026-12-07: local branch `content/2026-12-07-accuracy` (on top of `content/ictavo-domain-and-evidence`) corrects the FutureMe AI wording (integration built, off in production, no live model call verified), drops Gemini from the skills list (no usage found in the code) and labels n8n as a local lab. Not pushed; live is still `main` `01ed6c4`. Before: 2026-12-05.

## State
| Area | State |
|---|---|
| Live | https://egemenozen1.github.io/ (GitHub Pages, public repository `egemenozen1/egemenozen1.github.io`). Published from `main` `01ed6c4` (2026-12-01, manual `deploy.yml` run for that SHA, success; home page answered 200 on 2026-12-02). It contains PR #21 (`ea9a2e7`, signature-experience redesign), PR #23 (lab section on the dark stage) and PR #24 (ring glow removed, hero fits short windows) reverted by PR #25 at the owner's request, so the short-window hero fix is not live either. The full live verification below was done for the first publication, `ea9a2e7` (PR #21, signature-experience redesign: optical-bench WebGL scene, Instrument Serif + Geist, one dark palette, no animation library) through the manual `deploy.yml` run 46558044506 (reviewed SHA, success, 2026-12-01). Verified live: home, case, legal pages and sitemap answer 200, `check:browser` passed against the live site (70 viewport checks, dialog, no-JS fallbacks, reduced motion, keyboard, deferred gallery, CSP, console), bench renders live with GPU |
| Folder layout | The local parent folder of the worktrees is not a Git repository (an older Astro copy with `node_modules`). Work happens in worktrees of the site repository: `site-c` (last stabilization branch, merged), `site-b` (design concept B, 3 commits not on `main`, kept as a design alternative), `portfolio-rebuild`, `portfolio-live-fix` (1 commit not on `main`), `github-pages-migration` (22 uncommitted owner changes, kept), `audit-accuracy` (merged), `signature-experience` (latest redesign; start from here) |
| Open-source tools | Homepage section `#open-source` and one case page per tool (Prepublic 0.2.0, AI Session Doctor 0.1.0, AI Config Inspector 0.1.0). Content files carry a `tool` block (version, command, npm and release links). A new tool release needs those fields, the ledger and the GitHub profile README updated |
| GitHub profile | Profile README lives in the public repository `egemenozen1/egemenozen1` (separate from this site) |
| Tests (2026-12-01, PR #21) | `npm test` 3/3, `check:source` 0 failures, `build` 15 pages, `check:dist` 0 failures, `check:browser` passed locally and live (70 viewport checks), `npm audit --omit=dev` 0 vulnerabilities, PR `check` job green. Local preview, headless Edge: desktop LCP ~0.55 s, CLS 0, TBT ~225 ms; slow 4G + 4x CPU LCP ~2.7 s, CLS 0 |

## Local change, not published (2026-12-05)
Branch `content/ictavo-domain-and-evidence` (local commit, not pushed, no PR, not deployed): Ictavo link `https://ictavo.mitoric.com/` (the old `ictavo.pages.dev` only redirected there); Ictavo summary and evidence aligned with the Ictavo repository `HANDOVER.md` and `docs/FORECASTING_RESEARCH.md` (tests of 4 December 2026; the lab's backtests and probabilistic forecasts are research outputs, so "no price forecasts" was removed). No design change. Checks: `npm test` 3/3, `check:source` 0 failures, `astro sync` clean, `build` 15 pages, `check:dist` 0 failures. Not run: `check:browser`; no TypeScript checker is installed (`@astrojs/check` absent), so content types were checked only through `astro sync` and the build. Publishing needs a PR, the `release-approval.json` review and the manual `deploy.yml` run.

Claim check (2026-12-05): the thesis page matches the public repository (dissertation PDF and README: literature review, comparative algorithm analysis, case studies, SQL data handling, ethics). The docking page's report-based claims could not be checked: the team report is not in this repository or the local workspace. The docking page names a team member; confirm that consent exists.

## Open work
- Signature-experience redesign is live (see State). Not tested: Safari/WebKit and physical phones; check those on a real device.
- GitHub profile, owner actions: set bio and location, and pin the featured repositories (the CLI token has no `user` scope and GitHub has no API for pins). Confirm which LinkedIn address is correct: this site uses `/in/egemen-ozen`, the GitHub profile website field uses a different spelling.
- Closeout (2026-11-30): the failed CI runs of `ai-session-doctor` and `ai-config-inspector` passed on one re-run (read again 2026-12-02: latest runs successful). This repository uses a repo-local GitHub noreply author email; history was not rewritten.
- The skills strip ("For teams hiring") and the tools list stay as they are until the owner updates skill levels (F3).
- Branch and worktree cleanup proposal: the owner's audit records (CH-28); nothing is deleted without approval.

## Next step
Normal work from `main`; any further text change goes through a PR and the manual `deploy.yml` gate.
