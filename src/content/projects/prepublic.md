---
title: "Prepublic"
category: "Open source / developer tool"
thesis: "Know what you expose before you make a repository public."
summary: "A local, read-only check for a Git repository that is about to go public: secrets in files and history, sensitive files, personal paths and emails, hygiene and licensing, in one sanitized report with a verdict."
year: "2026"
role: "Product direction, safety rules and release, with AI-assisted development"
status: "Open source (MIT) · v0.3.0"
sourceUrl: "https://github.com/egemenozen1/prepublic"
order: 7
flagship: false
disciplines: ["Developer Tooling", "AI Automation"]
technologies: ["Node.js", "JavaScript", "Git", "Gitleaks (optional)", "Self-contained HTML report", "Content Security Policy", "node:test", "GitHub Actions", "npm"]
tool:
  version: "0.3.0"
  command: "npx prepublic --demo"
  runtime: "Node.js 20+ and Git"
  packageUrl: "https://www.npmjs.com/package/prepublic"
  releaseUrl: "https://github.com/egemenozen1/prepublic/releases/tag/v0.3.0"
  highlights:
    - "Checks tracked files and the history of local refs"
    - "Numbered steps: what to replace, what to remove, how to publish a clean copy"
    - "No network requests and no runtime dependencies"
evidence:
  - state: verified
    text: "48 tests pass in CI on Linux, Windows and macOS (23 December 2026). One of them runs the printed commands on a leaking demo repository and confirms that the resulting copy contains no known secrets."
  - state: live
    text: "Version 0.3.0 is released on GitHub under the MIT license, and the package is on npm. The demo scans a generated repository full of fake credentials."
  - state: by-design
    text: "Read-only and local: Git runs with repository-configurable command hooks disabled, and raw secret values never reach a report."
  - state: limit
    text: "Detection is pattern-based and covers tracked files and local refs. It reduces the risk of publishing something by mistake; it cannot prove that a repository is safe."
cover: "../../assets/work/prepublic-report.png"
coverAlt: "A Prepublic report with the verdict “Not ready to publish”, an exposure scope with one point per finding, a readiness ring and scan coverage."
coverCaption: "The report for a generated demo repository. All credentials are fake."
---
## The question

Making a private repository public exposes more than the current files: old commits, deleted secrets, personal paths, author emails and missing licences come with it. Prepublic reviews a local repository before that step and says what blocks publication.

## What it checks

**Secrets** in tracked files and in Git history, including values that were removed but remain in old commits. **Sensitive files** such as environment files, private keys and database dumps. **Personal data** such as home-directory paths, private hosts and author emails. **Hygiene, documentation and licensing**: ignore rules, committed clutter, README and license problems.

Every finding explains why it matters, what to do, where it is, and shows redacted evidence. If Gitleaks is installed, it runs as a second engine and the results are merged.

## From findings to steps

Early versions printed a list of findings and left the order to the reader. Since version 0.3.0 the terminal prints what to do, in order: which credentials to replace and where, which files to take out of Git, three commands that make a copy without the old history, and what still needs a decision. Suspicious values in test files are listed separately, because most of them are fake and only the owner can tell.

## The verdict

The report ends in one of three answers: not ready to publish, review before publishing, or no blockers detected. It never says “safe”, and it lists what it skipped and the manual steps no scanner can take, such as rotating an exposed credential.

## Limits

Remote-only branches, pull requests, issues, wikis, CI logs, packages and container images are out of scope. Binary and oversized files are checked by name and size only. A credential that was ever committed should be treated as compromised and rotated.
