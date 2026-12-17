# Portfolio handover (read this first)

Current technical state. Update it when a work session ends. Commands: README. Design: [docs/DESIGN.md](docs/DESIGN.md).

Updated 2026-12-07: content release (branch `content/2026-12-07-accuracy`, owner-approved): Ictavo links its custom domain `https://ictavo.mitoric.com/` and its evidence matches the 4 December 2026 release; FutureMe AI wording says the AI integration is built but off in production (no live model call verified); Gemini removed from the skills list (no usage found); n8n labelled as a local lab. Published 2026-12-07: PR #27 merged as `main` `6511fb2`, deployed by the manual `deploy.yml` run 47903975619 (reviewed SHA, success); live content verified (14 tools, no Gemini, Ictavo custom-domain link, FutureMe wording) and `check:browser` passed against the live site. Before: 2026-12-05.

2026-12-16, merged into local `main` on 2026-12-17 (owner-approved; **not pushed**, because this repository is public, and not published): the Ictavo, FutureMe and GSI case pages gained a "Try it in two minutes" section. `check:source` 0 failures, `npm test` 3/3, `build` 16 pages, `check:dist` 0 failures; `check:browser` not run. The evidence numbers on those three pages are dated (26 Nov to early Dec) and were not updated.

## 2026-12-17: quality pass (branch `fix/portfolio-quality-20261217`, local commits, **not pushed, not deployed**)
Contains the unpublished case-page walkthroughs above. Fixed, each with a browser regression check that fails when the fix is reverted (15 reverts, 15 caught):
- Home forecast chart and slider could not be used: the lab card link covered them (live too).
- Plate gallery: plates cut off below about 900 px of height (and below about 1050 px on 1001-1199 px wide screens), now compact there and stacked below 600 px; keyboard focus shifted the frame; scroll length and static counter still assumed three plates.
- Desktop navigation links landed 72 px too low (Lenis offset added on top of scroll padding).
- Case pages: 5 px chart labels on phones; unspaced and unindented lists; stretched phone screenshot (the new rule keeps the space a lazy image reserves); sticky sidebar taller than the screen.
- Accuracy: FutureMe no longer says no live model call was made, GSI no longer says the copilot was never run against a real model. Both keep the limits (small checks, failures found, not a quality evaluation). Sources: the two projects' HANDOVER files, 15 to 17 December 2026.

Check script: it now accepts an Edge build whose launcher exits 0 after handing over the browser (it was failing at start-up with "Chromium exited before debugging was ready") and closes the browser through the debugging connection; the keyboard-focus step polls instead of waiting a fixed 150 ms.

VERIFIED (Windows, headless Edge, local build): `npm test` 3/3, `check:source` 0 failures, `build` 16 pages, `check:dist` 0 failures, `check:browser` passed, `check:release` passed (it does not review this text: `release-approval.json` is the owner's record and is unchanged). NOT TESTED: Safari/WebKit, Firefox, physical phones.

Public demos opened read-only the same day at 1440 and 375 px (Ictavo, FutureMe, GSI): all render and their walkthrough steps work, except that FutureMe's "Frame my decision" was not pressed (it sends text). Seen there, not portfolio code: Ictavo's BLS data requests answer 503; a sleeping FutureMe host can answer 503 once before it wakes. LinkedIn and the npm web pages refuse automated requests (npm registry versions match).

Before a release (owner): review the two accuracy sentences and update `release-approval.json`. Seen, not fixed: an intermittent console error ("Transition was aborted") when an old /marketpulse/ address is opened from another page (not reproducible on demand, so no check). Optional: dated test counts on the Ictavo, FutureMe and GSI pages are older than the current suites (kept as dated statements); the hero's umlaut dots touch the "g" above; `npm audit --omit=dev` now reports 5 moderate advisories in Astro's dependency chain (lock file unchanged).

## State
| Area | State |
|---|---|
| Live | https://egemenozen1.github.io/ (GitHub Pages, public repository `egemenozen1/egemenozen1.github.io`). Published from `main` `6511fb2` (PR #27, 2026-12-07, `deploy.yml` run 47903975619, success; `check:browser` passed live, desktop and 375 px checked in the browser pane, no console errors). Earlier `01ed6c4` (PR #23, #24 reverted by #25). The full live verification below was done for the first publication, `ea9a2e7` (PR #21, signature-experience redesign: optical-bench WebGL scene, Instrument Serif + Geist, one dark palette, no animation library) through the manual `deploy.yml` run 46558044506 (reviewed SHA, success, 2026-12-01). Verified live: home, case, legal pages and sitemap answer 200, `check:browser` passed against the live site (70 viewport checks, dialog, no-JS fallbacks, reduced motion, keyboard, deferred gallery, CSP, console), bench renders live with GPU |
| Folder layout | The local parent folder of the worktrees is not a Git repository (an older Astro copy with `node_modules`). Work happens in worktrees of the site repository: `site-c` (last stabilization branch, merged), `site-b` (design concept B, 3 commits not on `main`, kept as a design alternative), `portfolio-rebuild`, `portfolio-live-fix` (1 commit not on `main`), `github-pages-migration` (22 uncommitted owner changes, kept), `audit-accuracy` (merged), `signature-experience` (latest redesign; start from here) |
| Open-source tools | Homepage section `#open-source` and one case page per tool (Prepublic 0.2.0, AI Session Doctor 0.1.0, AI Config Inspector 0.1.0). Content files carry a `tool` block (version, command, npm and release links). A new tool release needs those fields, the ledger and the GitHub profile README updated |
| GitHub profile | Profile README lives in the public repository `egemenozen1/egemenozen1` (separate from this site) |
| Tests (2026-12-01, PR #21) | `npm test` 3/3, `check:source` 0 failures, `build` 15 pages, `check:dist` 0 failures, `check:browser` passed locally and live (70 viewport checks), `npm audit --omit=dev` 0 vulnerabilities, PR `check` job green. Local preview, headless Edge: desktop LCP ~0.55 s, CLS 0, TBT ~225 ms; slow 4G + 4x CPU LCP ~2.7 s, CLS 0 |

## Content release 2026-12-07
Checks: CI `check` green on PR #27 (the first run failed because the browser check still expected 15 toolkit entries; the count was updated to 14). Before the PR: `npm test` 3/3, `check:source` 0 failures, `build` 15 pages, `check:dist` 0 failures; every external link answered 200 once (LinkedIn refuses automated requests, 999). Claim check: the thesis page matches its public repository; the docking page's report-based claims could not be checked (the team report is not in this repository).

## Open work
- Signature-experience redesign is live (see State). Not tested: Safari/WebKit and physical phones; check those on a real device.
- GitHub profile, owner actions: set bio and location, and pin the featured repositories (the CLI token has no `user` scope and GitHub has no API for pins). Confirm which LinkedIn address is correct: this site uses `/in/egemen-ozen`, the GitHub profile website field uses a different spelling.
- Closeout (2026-11-30): the failed CI runs of `ai-session-doctor` and `ai-config-inspector` passed on one re-run (read again 2026-12-02: latest runs successful). This repository uses a repo-local GitHub noreply author email; history was not rewritten.
- AI Session Doctor: v0.1.1 (scrubber fix) is tagged on GitHub but not on npm yet (owner publishes). After `npm publish`, update its `tool` block, the ledger and the profile README to 0.1.1.
- Docking page: it names a team member; confirm that consent exists (owner).
- The skills strip ("For teams hiring") and the tools list stay as they are until the owner updates skill levels (F3).
- Branch and worktree cleanup proposal: the owner's audit records (CH-28); nothing is deleted without approval.

## Next step
Normal work from `main`; any further text change goes through a PR and the manual `deploy.yml` gate.
