# playwright-typescript-saucedemo

Playwright + TypeScript smoke tests for https://www.saucedemo.com/ (Chromium and Firefox).
Fictional training data only.

## Setup

```bash
npm ci
npx playwright install chromium firefox
```

## Run

```bash
npm test                 # both browsers
npm run test:chromium
npm run test:firefox
npm run report           # open HTML report
```

Config: `retries: 1`, `workers: 1`, `trace: 'on-first-retry'`, HTML reporter. Each test runs in a fresh browser context.

## Structure

```
data/users.ts      credentials and login error messages
data/checkout.ts   product, customer, checkout messages
tests/auth.spec.ts      E2E-601
tests/checkout.spec.ts  E2E-602
tests/helpers.ts        login helper
```

## Regression execution (E2E-603)

Run the suite twice:

```bash
npm test      # Run 1 - save/rename playwright-report afterwards
npm test      # Run 2
```

## Execution Evidence

| Run | Date | Browser | Passed | Failed | Flaky | Notes / blockers |
|-----|------|---------|--------|--------|-------|------------------|
| 1 | | Chromium | | | | |
| 1 | | Firefox | | | | |
| 2 | | Chromium | | | | |
| 2 | | Firefox | | | | |

Failures / blockers observed:

-
