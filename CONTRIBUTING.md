# Contributing to WellLearn

Thank you for helping improve WellLearn!

## Prerequisites

- **Node.js** v20+ and **npm**
- **Git**

## Local Development

### Desktop App

```bash
git clone https://github.com/userhemanth/WellLearn.git
cd WellLearn
npm install
npm start
```

### Website (`website/`)

`website/` is a static HTML/CSS/JS site deployed to Vercel (`https://welllearn.vercel.app`). You can preview it locally using any static file server (e.g. `npx serve website`).

## Style & Quality Checks

1. Format code with Prettier before committing:
   ```bash
   npx prettier --write .
   ```
2. Verify JavaScript syntax:
   ```bash
   node --check src/index.js
   node --check src/storage.js
   node --check website/js/main.js
   node --check website/js/login.js
   ```
3. Audit production dependencies:
   ```bash
   npm audit --omit=dev
   ```
4. Keep website pages compliant with `website/vercel.json` CSP:
   - Do not add inline `<script>` blocks or inline event handlers (`onclick=`, etc.) in HTML files.
   - Always add `rel="noopener noreferrer"` to links with `target="_blank"`.

## Pull Request Guidelines

- Keep commits focused and descriptive (`feat:`, `fix:`, `docs:`, `chore:`).
- Update `CHANGELOG.md` for user-facing releases or notable security/feature changes.
- Report security issues privately via `SECURITY.md` instead of opening public issues.
