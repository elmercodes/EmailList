---
name: kow-visual-qa
description: Verify the rendered King of Weebs design when reviewing page changes, comparing to the approved reference, or checking readiness for handoff.
---

# Rendered visual QA

1. Run the page locally. Set the viewport and state, wait for fonts and media, capture full-page and focused views, and open the screenshots.
2. Compare wide and narrow renders against the approved reference and project gates. Identify observable weaknesses with location, viewport, expected behavior, and evidence. Prioritize defects affecting art, reading order, text, signup, or keyboard and touch use.
3. Use Impeccable for independent critique after the initial render. Address concrete findings, then capture and inspect fresh screenshots. Compare regression baselines in the same browser and font environment.
4. Test artwork swaps and missing-art states, keyboard and focus, reduced motion, mocked form outcomes, console and network, accessibility, and lab performance. Use the open-source axe analyze, fix, and rerun loop. Add manual checks for issues automation cannot judge.
5. Record outcomes by gate with screenshots, command output, and unresolved limitations. Keep actual browser evidence distinct from static review and lab metrics distinct from field data.

Common mistakes include relying on a compile, updating baselines before inspection, using only one viewport, and treating a clean automated scan as a complete accessibility audit.

Accept when captures have been opened for required sizes and states, critical findings have been corrected and rechecked, and remaining gaps are documented.

[Quality standards](../../../docs/QUALITY-STANDARDS.md) · [Testing strategy](../../../docs/TESTING-STRATEGY.md) · [Deque review source](https://github.com/dequelabs/axe-accessibility/tree/6875581ec2a2a2b5ba7ceac19bb51910077a83c4) · [License](../../../references/licenses/axe-accessibility.txt)
