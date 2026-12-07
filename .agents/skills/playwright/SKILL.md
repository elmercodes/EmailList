---
name: playwright
description: Use the pinned local Playwright workflow for real-browser navigation, screenshots, responsive checks, form flows, and visual regression.
---

# Playwright in this workspace

Use Playwright Test and its Chromium API from the private tooling package. Put test modules in that package when the future brief calls for tests. Use role and label locators, condition-based waits, separate contexts for viewport or preference changes, and request interception for non-live signup flows. Store transient screenshots and traces under the ignored QA artifact directory.

For setup verification, run `npm --prefix tooling run smoke` from the project root. Retain evidence with the documented `KOW_SMOKE_ARTIFACTS` option and open both screenshots. For website work, run the page locally, follow the interaction and viewport matrix, wait for assets to settle, capture images, and inspect them before approving baseline updates.

Prefer the installed Chrome channel and keep Chromium sandboxing enabled. Use the configured executable or the matching Playwright browser when needed. Pair DOM checks and axe scans with visual inspection.

Adapted from the official [OpenAI Playwright skill](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright). [Apache license](../../../references/licenses/openai-playwright.txt) · [Testing strategy](../../../docs/TESTING-STRATEGY.md)
