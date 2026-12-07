# Design and development workflow

Use after receiving the owner's full brief. The website starts at stage 1.

| Stage | Work and exit evidence |
| --- | --- |
| 1. Understand | Read the brief, inspect the actual reference and supplied artwork, list confirmed claims and unavailable items, and isolate decisions that need owner input. Record constraints and rights for each reference or asset used. |
| 2. Creative direction | Map the reference's visual hierarchy, type roles, values, colors, effects, and section rhythm. Sketch wide and narrow composition decisions and choose a presentation preset for each art slot. Use Taste for composition and UI/UX Pro Max for usability evidence. |
| 3. Implementation planning | Select the simplest stack for the supplied requirements. Define content and asset placement, reusable effects and panels, form and delivery states, image budgets, and acceptance criteria. Record owner-facing editing and provider dependencies. |
| 4. Visual implementation | Build real HTML, CSS, and SVG layers around the approved assets. Wire responsive content and independent placement. Add motion only where it supports the story or interaction. Verify basic flow locally. |
| 5. Design criticism | Have Impeccable evaluate the first actual render against the reference and its conversion intent. Review typography, hierarchy, panel variety, artwork placement, and usability. Rank specific findings and make targeted revisions. |
| 6. Browser verification | Capture and open desktop, tablet, and mobile screenshots. Compare to the reference and inspect before/after changes. Test keyboard and touch, art swaps and missing assets, the mocked form, and interactive states. |
| 7. Optimization | Inspect accessibility, console and network, loading profiles, image variants, Core Web Vitals signals, and conversion friction. Repair meaningful findings and repeat the affected browser checks. |
| 8. Owner handoff | Show how to replace artwork, edit content, adjust its placement, reveal a character, and update the downloadable game. Record approved integration, deployment, and ongoing verification steps once they exist. |

Each visual change follows the same loop: implement, run locally, capture, open images, compare, fix, and recapture. Stop when the acceptance gates are met or the remaining limitations are documented.

[Project context](PROJECT-CONTEXT.md) · [Architecture options](ARCHITECTURE-OPTIONS.md) · [Quality standards](QUALITY-STANDARDS.md) · [Testing strategy](TESTING-STRATEGY.md)
