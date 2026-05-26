# Cypress Tests

This folder contains the Cypress version of the web automation sample.

## Prerequisites

- Node.js 18+
- npm

## Install dependencies

```bash
cd /Users/hongyli/projects/ui/cypress
npm install
```

Install the Cypress desktop binary:

```bash
cd /Users/hongyli/projects/ui/cypress
CYPRESS_CACHE_FOLDER=.cypress-cache npx cypress install
```

## Run tests

Run all tests in headless mode:

```bash
cd /Users/hongyli/projects/ui/cypress
CYPRESS_CACHE_FOLDER=.cypress-cache npm run test
```

Run all tests in Chrome:

```bash
cd /Users/hongyli/projects/ui/cypress
CYPRESS_CACHE_FOLDER=.cypress-cache npm run test:chrome
```

Run in headed mode:

```bash
cd /Users/hongyli/projects/ui/cypress
CYPRESS_CACHE_FOLDER=.cypress-cache npm run test:headed
```

Open the Cypress UI:

```bash
cd /Users/hongyli/projects/ui/cypress
CYPRESS_CACHE_FOLDER=.cypress-cache npm run open
```

Run a single spec:

```bash
cd /Users/hongyli/projects/ui/cypress
CYPRESS_CACHE_FOLDER=.cypress-cache npm run test -- --spec cypress/e2e/google-search.cy.js
```

## Notes

- Test files are under `cypress/e2e/`.
- `CYPRESS_CACHE_FOLDER=.cypress-cache` keeps the Cypress binary inside this folder and avoids using a global cache location.
- The current config uses `https://www.google.com` as `baseUrl`.

## Cypress arch

```bash
Test code
   ↓
Injected into browser page
   ↓
Controls app from inside
```
