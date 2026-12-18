# Security

Brush Quest is a static, offline PWA. It has no accounts, no backend, no analytics and no third-party scripts. All data stays in the browser on the device.

## Reporting a problem

Please use GitHub's private vulnerability reporting (Security tab, "Report a vulnerability"). Do not open a public issue for a security problem.

## How the site is protected

- **Content Security Policy** on every page (`script-src 'self'`, no inline or eval scripts, no third-party hosts). `npm run check:security` fails the build if this regresses.
- **Few dependencies.** One runtime dependency (Preact, bundled into the site). Versions are pinned exactly, the lockfile is committed, and install scripts are disabled (`.npmrc`).
- **Automated checks.** `npm audit`, CodeQL, secret scanning, and Dependabot for npm and GitHub Actions.
- **Locked-down CI.** GitHub Actions are pinned to commit SHAs, with least-privilege permissions per job and no stored git credentials.
- **Deploys** come only from `main`, and only after the full CI checks pass again on `main`. The deploy uses the exact build those checks tested (`.github/workflows/ci.yml`, job `deploy` needs `ci`).

## Repository settings (owner checklist)

These cannot be set from code and must be turned on in the GitHub settings:

1. Two-factor authentication on the owner account (Account Settings, Password and authentication).
2. Branch protection (or a ruleset) on `main`: require a pull request, require the `ci` and `analyze` checks to pass, turn on "Require branches to be up to date before merging", block force pushes and deletion, and leave the bypass list empty.
3. Settings, Code security: enable Dependabot alerts, Dependabot security updates, secret scanning and push protection, and private vulnerability reporting.
4. Settings, Actions, General: set workflow permissions to read-only, and allow only GitHub-owned and SHA-pinned actions.
5. Settings, Pages: source "GitHub Actions" (done), and "Enforce HTTPS" on.
6. Settings, Environments, `github-pages`: under Deployment branches, allow only `main`.
