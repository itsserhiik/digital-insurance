# Lovys Web Checks

<p align="center">
  <strong>A focused Playwright suite for checking Lovys pages, navigation, and key user journeys.</strong>
</p>

This project uses Playwright Test to verify the English-language Lovys website, from page content and FAQs to product links and quote flows.

## About the project

This repository contains browser-based end-to-end checks for the Lovys website. The tests visit live pages and verify that key content and user-facing elements. The suite is built with Playwright Test and is configured to run in Chromium.

## Get started

**Requirements:** Node.js and npm.

```bash
npm ci
npx playwright install chromium
```

## Run the checks

```bash
# Run the full configured suite
npm test

# Run a single spec
npx playwright test tests/home.spec.ts

# Run tests matching a title
npx playwright test --grep "English page identity"
```

Tests run against `https://lovys.com` using Chromium in headless mode. They require network access, and results can vary if the live website changes.

## View the report

The configured HTML reporter writes its output to `playwright-report/`.

```bash
npx playwright show-report
```

Playwright traces are collected on the first retry.

## Project layout

```text
.
├── tests/                 # Playwright specs, organized by page or feature
├── playwright.config.ts   # Test settings, Chromium project, and base URL
├── package.json           # Project scripts and dependencies
└── playwright-report/     # Generated HTML report
```

`company.spec.ts` is currently excluded by `playwright.config.ts`.
