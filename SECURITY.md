# Security Policy

## Supported Versions

| Component | Version / Branch | Supported |
| :--- | :--- | :--- |
| WellLearn Desktop App | `1.1.x` / `main` | Yes |
| WellLearn Website (`website/`) | `main` (`https://welllearn.vercel.app`) | Yes |

## Reporting a Vulnerability

Please **do not** report security vulnerabilities through public GitHub issues.

Instead, report vulnerabilities privately via GitHub Security Advisories:
- **Repository Security Tab:** https://github.com/userhemanth/WellLearn/security/advisories/new

Include:
1. Component affected (Electron desktop app, IPC/storage, or `website/`).
2. Steps to reproduce or proof-of-concept.
3. Expected impact and any suggested remediation.

## Security Architecture & Scope Notes

- **Desktop App (Local-First):**
  - Your Google Gemini API key, preferences, and session history are stored locally in your OS configuration directory (`welllearn-config`) and are never transmitted to a WellLearn backend server.
  - External links opened via Electron IPC are restricted to `http:` and `https:` protocols (`src/index.js`), and session history identifiers are validated against path traversal (`src/storage.js`).
- **Website (`website/` on Vercel):**
  - Served over HTTPS with strict Content Security Policy (CSP), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` headers in `website/vercel.json`.
  - Authentication is handled via Google Firebase Authentication (`login.html` + `js/login.js`); only non-secret public Firebase Web SDK config keys are embedded in client code.
