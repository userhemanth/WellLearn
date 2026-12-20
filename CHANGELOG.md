# Changelog

All notable changes to WellLearn are documented in this file.

## [1.1.2] - 2026-12-20

### Added
- Strict **QUESTION / ANSWER / EXPLANATION** response format with plain human wording (no Key Points, no Possible Follow-Up, no typical AI words).
- Always include both a clear text answer and complete, accurate, runnable code for code-related questions.
- Reliable `Ctrl+Enter` screen capture via `capture-screen` IPC (`desktopCapturer`) fallback and higher-resolution JPEG capture (`1600px`).
- Persistent **Minimize**, **Maximize**, and **Close** window control buttons in compact mode and narrow widths.
- Centered half-width (`55%`), taller (`82%`) window layout on launch and maximize with balanced left, right, and bottom gaps.
- Website: `Home` and `☕ Buy Me a Coffee` navbar links, Firebase Auth profile avatar in navbar, scannable UPI-only QR code (`WellLearn@ybl`), direct release binary downloads, Privacy Policy, Terms of Use, SEO/Open Graph metadata, `robots.txt`, and `sitemap.xml`.
- Automated Windows `.exe` and macOS `.dmg` GitHub Actions release workflow (`.github/workflows/release.yml`), CI checks (`.github/workflows/ci.yml`), and Dependabot config.

### Changed
- Hidden the `Interview` heading in the live bar during interview sessions.
- Bumped package version to `1.1.2` across desktop app and website.

### Security
- Added strict CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `COOP` headers in `website/vercel.json`.
- Extracted `website/login.html` inline script into `website/js/login.js`, added request-in-flight locking, email verification notices, and safe HTTPS URL checks.
- Added `rel="noopener noreferrer"` to all `target="_blank"` links across `website/*.html`.
- Restricted Electron `open-external` IPC to `http:`/`https:` (`src/index.js`), added path-traversal and prototype-pollution guards (`src/storage.js`), and patched `ws` (`GHSA-37g9-w4hg-h9qr`).

## [1.1.0] - 2026-12-19

### Added
- Initial WellLearn website launch (`website/`) and Windows installer release (`WellLearn-1.1.0.Setup.exe`).
