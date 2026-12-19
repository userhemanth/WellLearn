# Changelog

All notable changes to WellLearn are documented in this file.

## [Unreleased]

### Security
- Added production HTTP security headers, strict Content Security Policy (without `unsafe-inline` scripts), clickjacking protection (`frame-ancestors 'none'`, `X-Frame-Options: DENY`), and cache-control policies in `website/vercel.json`.
- Extracted `website/login.html` inline script into `website/js/login.js`, added loading locks, email verification notices, and safe URL checks.
- Added `rel="noopener noreferrer"` to all external/PDF `target="_blank"` links across `website/*.html`.
- Validated `http:`/`https:` protocols in Electron `open-external` IPC (`src/index.js`) and added path-traversal + prototype-pollution guards in `src/storage.js`.
- Added CI security & syntax checks (`.github/workflows/ci.yml`), `.github/dependabot.yml`, `SECURITY.md`, `CONTRIBUTING.md`, and `CHANGELOG.md`.

### Added
- Added `website/privacy.html`, `website/terms.html`, `website/robots.txt`, `website/sitemap.xml`, and canonical/Open Graph SEO metadata across website pages.
- Added Firebase Auth profile avatar display in the website navbar (`website/js/main.js`, `website/css/styles.css`).
- Added navbar `☕ Buy Me a Coffee` jump link, UPI-only QR code & ID support section (`#support`), and direct release binary downloads (`website/download.html`).
- Added `.github/workflows/release.yml` for automated Windows `.exe` and macOS `.dmg` builds.

## [1.1.0] - 2026-12-19

### Added
- Initial WellLearn website launch (`website/`) and Windows installer release (`WellLearn-1.1.0.Setup.exe`).
