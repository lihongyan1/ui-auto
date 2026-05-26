# Playwright Tests

This folder contains the Playwright version of the web automation sample.

## Prerequisites

- Node.js 18+
- npm

## Install dependencies

```bash
cd /Users/hongyli/projects/ui/playwright
npm install
npx playwright install chromium
```

## Run tests

Run all tests in headless mode:

```bash
cd /Users/hongyli/projects/ui/playwright
npm test
```

Run tests in headed mode:

```bash
cd /Users/hongyli/projects/ui/playwright
npm run test:headed
```

Run a single test file:

```bash
cd /Users/hongyli/projects/ui/playwright
npx playwright test tests/google-search.spec.js
```

## Notes

- Test files are under `tests/`.
- On macOS, if `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` exists, the config prefers that Chrome executable.
- Otherwise, Playwright uses its installed browser.

## Playwright arch

```bash
Test process
   ↓
Playwright driver
   ↓
Browser automation protocol
   ↓
Browser
```
