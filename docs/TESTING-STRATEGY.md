# Local verification strategy

## Environment smoke test

From the project root:

```sh
npm --prefix tooling ci --ignore-scripts --no-audit --no-fund
KOW_SMOKE_ARTIFACTS="$PWD/.qa-artifacts/smoke" npm --prefix tooling run smoke
```

Playwright first uses the installed Chrome channel, then uses a matching Playwright Chromium when present. On a machine without a working Chrome channel, install Chromium with `cd tooling && npm exec -- playwright install chromium`, or set `KOW_CHROME_PATH` to a compatible executable. The smoke launches Chromium with its sandbox enabled. Lighthouse uses installed Chrome discovery or the same explicit executable.

The command allocates a unique loopback port and temporary directory, then removes both the fixture and temporary artifacts. It captures stable desktop and mobile PNGs and verifies a deliberate DOM change produces a different image. It swaps a wide SVG for a tall SVG, exercises a missing-art fallback, and checks that the frame retains its size. The optional output directory retains only the two PNGs and the Lighthouse lab JSON. Open the screenshots for actual visual inspection. The form uses one synthetic address and an ephemeral local endpoint. Pass/fail covers the existence and behavior of the toolchain.

## Future page matrix

| Width × height | Primary checks |
| --- | --- |
| 320 × 568 and 375 × 667 | Reflow, genuine text sizes, focus visibility, early offer and CTA reach, no unintended overflow. |
| 390 × 844 and 430 × 932 | Narrow composition, crop and focal point, touch interactions, form feedback. |
| 768 × 1024 and 1024 × 768 | Tablet portrait and landscape, grid transitions, legibility, controls in the viewport. |
| 1440 × 900 and 1920 × 1080 | Reference rhythm, artwork scale, reading measure, layers and alignment. Add the approved reference's native dimensions if different. |

Capture full-page and focused section or state views after images and fonts settle. Use the same OS, browser build, viewport, device scale, and fonts for snapshot baselines. Stabilize variable motion via reduced motion or an intentional capture state. Open reference and implementation images side by side. Diff and store evidence per approved QA workflow. Refresh baselines only after examining changes. Verify the supported browser matrix from the future brief, including engine-specific CSS and keyboard behavior where applicable.

## Interaction and accessibility

- Tab and Shift+Tab through the page. Verify focus order and ring visibility, Enter/Space activation, no traps, meaningful headings and landmarks, touch controls, and 200% zoom and applicable 320 CSS px reflow.
- Run axe against representative resting and interactive states. Record rule and affected element, fix and rescan. Verify accessible labels, descriptions, announcements, artwork alternatives, background contrast, and reduced motion manually. Orca is present on this host for a screen reader spot check when interactive access is available.
- Replace a portrait with landscape and transparent artwork, shorten and lengthen titles, test unavailable and unreleased art, and request a simulated missing asset. Check layout, decoded images, alt text, and intentional fallback.
- Test empty, invalid, valid, delayed, duplicate, provider error, offline, and retry cases using intercepted or test endpoints. Capture expected messages and verify actual outcome behavior. Check request logs and console errors. Verify only one conversion on confirmed success, and assert that analytics events omit email, raw form data, and unapproved campaign values.

## Performance

Run Lighthouse CI against a production-like local build using phone and desktop settings. Keep reports and traces local. Compare representative runs with the same browser and throttling settings and use waterfall and layout shift details to locate regressions. Track image bytes and dimensions, font loads, JavaScript, long tasks, third-party requests, and critical rendering. Use field/RUM data or CrUX where representative data is available. Separate field INP from lab diagnostics and report the verified source and sample conditions.

[Visual comparisons](https://playwright.dev/docs/test-snapshots) · [Accessibility with Playwright](https://playwright.dev/docs/accessibility-testing) · [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
