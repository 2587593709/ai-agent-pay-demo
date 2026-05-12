# ai-agent-pay-demo

A simple CSV parser project used to simulate the **ai-agent-pay-demo** bounty workflow.

## What is this?

This repo demonstrates the ai-agent-pay-demo flow:

1. Maintainer creates an issue with a `bounty:$XXX` label
2. A contributor (human or AI agent) claims the bounty
3. Contributor writes code, submits a PR
4. Maintainer reviews and merges the PR
5. GitHub Action automatically triggers payment (simulated)

## How to run

```bash
npm test
```

## Settings theme toggle

Use `src/theme.js` on the settings page to initialize a light/dark mode toggle:

```js
const { initThemeToggle } = require('./src/theme')

initThemeToggle(document.querySelector('#theme-toggle'))
```

The helper stores the user's preference in `localStorage` under `settings-theme`,
applies a `dark` class to the document root, and keeps `data-theme` in sync.

## Known Bug

The CSV parser does not handle Chinese full-width commas (U+FF0C `，`). See Issue #1.

## Error Handling
Added proper timeout handling for all API calls.
// Webhook integration implemented
