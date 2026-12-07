# Website acceptance gates

Apply these gates to the future page. Attach actual observations and checks to the handoff.

| Gate | Pass criteria |
| --- | --- |
| Art direction | The renders reflect the approved manga direction and a clear campaign identity. Art takes visual precedence, presentation patterns serve distinct purposes, type is readable, and graphics reinforce composition. Annotate the reference comparison and any approved adaptations. |
| Artwork architecture | Replacement uses the content record and localized positioning overrides. Transparent art, rectangle crops, portrait and landscape substitutes, and missing or unpublished assets have intentional behavior. Original files are preserved and new art requires no unrelated component change. |
| Responsive composition | Inspect at 320, 375, 390, 430, 768, 1024, 1440, and 1920 px. Check short and tall phone heights, tablet orientation changes, and enlarged text. Important art, text, focus rings, and controls are visible and usable. Any deliberate graphic bleed stays inside its intended art plane. |
| Conversion | The free print-and-play offer is understandable, one obvious primary action leads to an accessible form, and loading, validation, failure, and success are readable. The displayed success and measured conversion must reflect confirmed behavior. |
| Accessibility | Target applicable WCAG 2.2 AA criteria. Check semantics, links and names, keyboard order and traps, visible and unobscured focus, reflow, control sizes, contrast, artwork alternatives, feedback announcements, and reduced-motion behavior. Pair axe with manual inspection. |
| Performance | Target field LCP ≤ 2.5 s, CLS ≤ 0.1, and INP ≤ 200 ms at the 75th percentile when sufficient field data exists. Use repeatable mobile and desktop lab runs to reveal loading and layout regressions and track relevant transfer sizes. Report Total Blocking Time as a lab diagnostic and distinguish it from field INP. |
| Maintenance | An owner can replace an illustration, edit content, adjust a crop, publish an approved reveal, and update the game file using the documented workflow. Confirm by exercising representative edits and checking the affected screenshots. |

Use the [testing strategy](TESTING-STRATEGY.md) to record viewport and browser, visual evidence, test number or command, and remaining limitations. A successful build is one technical check in the process.

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Core Web Vitals](https://web.dev/articles/vitals)
