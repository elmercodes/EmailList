# King of Weebs setup report

**December 6, 2026 · Essential setup checks passed.** The workspace now has design and engineering guidance, a repeatable local QA workflow, and documented options for the future brief. Website implementation has yet to begin.

## Environment and changes

The setup began in an empty directory at `/home/elmerflores/projects/EmailList`. It was not a Git repository and had no project instructions, project skills, website, or user-level MCP servers to merge. The directory remains the project root. The host runs Pop!_OS 24.04 LTS, Linux x86_64, Codex CLI 0.174.0, Node 22.23.4, npm 10.9.9, pnpm 10.28.0, and Python 3.12.3. Git and ripgrep are present. Chrome 143.0.7499.192, Firefox 146.0.1, Orca, and the host's existing Playwright browser cache were found. The local `openai-curated` marketplace and bundled imagegen, OpenAI Docs, Skill Creator, and Skill Installer were already available.

| Location | Contents added |
| --- | --- |
| Root | `AGENTS.md`, `README.md`, and `.gitignore` for project operating guidance, verification entry points, and local exclusions. |
| `.agents/skills/` | Twenty-six project skill directories, including eight authored project skills, three adapted upstream skills, and 15 selected upstream skills. Pinned sources, compatibility, licenses, and use conditions are in the skill registry. |
| `.codex/config.toml` | Project-only, credential-free Context7 configuration. See activation status below. |
| `docs/` | Project context, skill and tool registries, design workflow, quality gates, manga composition and artwork guidance, architecture options, testing strategy, and this report. |
| `references/` | Curated design and engineering index and related redistribution notices. |
| `tooling/` | Private npm manifest and lockfile, local development packages, and repeatable smoke command. The fixture lives in the QA runner and is served only to loopback when the command runs. |
| `.qa-artifacts/smoke/` | Ignored evidence from the smoke test: desktop screenshot, mobile screenshot, and one local Lighthouse JSON report. The runtime fixture directory and server were cleaned up. |

## Skills installed and verified for discovery

- **Authored** — `kow-art-direction`, `kow-manga-composition`, `kow-asset-management`, `kow-responsive-composition`, `kow-reference-to-code`, `kow-motion-direction`, `kow-conversion-design`, and `kow-visual-qa`.
- **Adapted** — `design-taste-frontend` for creative direction, `impeccable` for independent review, and `playwright` for the pinned browser workflow. Uizze, MotionSites, and Deque ideas were incorporated into project skills with provenance. Taste's hook and template pack and Impeccable's hooks, agents, and executable launchers were excluded.
- **Selected external skills** — UI/UX Pro Max’s `ui-ux-pro-max`. Emil Kowalski’s `emil-design-eng`, `animation-performance`, and `review-animations`. Vercel’s `web-design-guidelines`, `vercel-react-best-practices`, and `vercel-composition-patterns`. The marketing skills `cro`, `copywriting`, `copy-editing`, `marketing-psychology`, `analytics`, `emails`, `ab-testing`, and `seo-audit`.

The official installer staged compatible packages at pinned revisions. Reviewed portable files were copied to the project. The official Skill Creator validator passed all 26 entry points and a fresh Codex app server discovered all 26 without errors. UI/UX Pro Max returned offline search results for keyboard form focus. Representative routing was reviewed using the synthetic reference comparison, artwork swap, signup failure, and visual audit scenarios. No model-based activation test or artwork generation was run. Use a fresh Codex project session if the existing skill selector is stale. [Skill registry](SKILL-REGISTRY.md)

## Verification results

| Check | Result |
| --- | --- |
| Browser startup and behavior | Playwright Test 1.65.2 launched the installed Chrome with Chromium sandboxing enabled. It verified keyboard focus, invalid input, reduced motion, a synthetic response, a forced network failure, a wide-to-tall artwork swap, and a missing-art fallback with stable frame bounds. No uncaught page errors were observed. |
| Visual evidence | Captured and opened 1440 × 900 and 390 × 844 PNGs. The fixture text, form, and pattern rendered within both viewports. Identical renders compared consistently and a deliberate change produced a different capture. The smoke command can regenerate the local `.qa-artifacts/smoke/desktop.png` and `.qa-artifacts/smoke/mobile.png` files. |
| Accessibility | axe-core 4.14.1 detected an intentionally unnamed button and reported zero violations after correction. This was a fixture audit. A manual screen reader pass and website-level WCAG review await a website. |
| Performance | Lighthouse CI 0.16.1 and Lighthouse 13.6.0 generated a local mobile lab report with LCP, CLS, and Total Blocking Time. The fixture run makes no claims about future website metrics or field INP. The smoke command can regenerate `.qa-artifacts/smoke/lighthouse.json`. |
| Assets | Sharp 0.35.6 preserved alpha in resized WebP and AVIF output. Sharp identifies AVIF under its HEIF container, so the check also verified AV1 compression and the AVIF file brand. SVGO 4.1.0 preserved the test view box and working pattern reference. |
| Public documentation | Context7 4.9.6 returned library resolution and Astro documentation through the public MCP protocol. OpenAI Docs MCP 1.0.0 listed its tools and returned Codex skill documentation. Official sources are also accessible directly and the OpenAI Docs skill is available. |
| Native image generation | Codex lists the bundled skill and the session exposes native image generation. Availability was confirmed from the environment without submitting a generation request. |

Rerun locally with `npm --prefix tooling run smoke`. To retain evidence, use the command in the [testing strategy](TESTING-STRATEGY.md).

## Compatibility, authorization, and maintenance

- **Context7 activation** — The project file is present. Codex's `config/read` reported that the project layer is inactive until the owner trusts the directory. As a result, `codex mcp list` does not show Context7 in this workspace. If you want it exposed as a Codex tool, approve trust through Codex's normal project flow and open a fresh session. Public documentation access was verified and remains available without enabling the project layer.
- **Optional services** — 21st.dev, Figma, Vercel, MotionSites and the licensed Deque MCP were evaluated and left inactive. The primary Playwright workflow covers the Microsoft MCP's relevant local verification uses. The external image API remains a documented fallback requiring separate authorization. No production signup account, deployment target, or analytics integration was activated. [Tool registry](TOOL-REGISTRY.md)
- **Local dependency audit** — Installation succeeded from the exact npm lockfile, with lifecycle scripts disabled. npm reported a moderate transitive glob advisory affecting the Lighthouse CI chain and proposed a major downgrade. The current version was retained for the verified local, temporary-directory workflow. No package audit findings were rated high or critical. [Advisory](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g)
- **Licensing and overlap** — Recorded the MIT, Apache, and MPL sources in the registries. MotionSites' media and example collection is separately restricted, and am-will's relevant skill had no confirmed redistribution permission. External image-to-code, deployment, browser, and documentation tools were dropped where their capability was covered. Per-family font and asset rights remain choices for the brief. [Reference index](../references/REFERENCE-INDEX.md)

## Readiness for the brief

| Discipline | Readiness |
| --- | --- |
| Creative direction and UI/UX | Project art direction, Taste, UI/UX Pro Max and independent Impeccable review in place. |
| Manga composition and artwork | Layer model, editable effect techniques, asset record and swap/fallback workflow documented. Asset processing and synthetic swap verified. |
| Reference-to-code and mobile | Reference decomposition, editable output, desktop/mobile capture, and viewport matrix ready. The supplied artwork and reference will determine the actual design. |
| Animation | CSS-first motion guidance, Emil review, scoped MotionSites techniques, and reduced-motion verification ready. Motion and advanced libraries remain options for the brief. |
| Conversion and email | CRO, copy, form-state, analytics, delivery, and A/B testing guidance ready. Kit options and truthful success cases documented. Production integration awaits the brief and authorization. |
| Browser, accessibility, performance | Playwright, axe, and Lighthouse passed local smoke tests. Future visual, WCAG, and field performance gates are documented. |

Astro and TypeScript with native CSS/SVG are the initial architecture candidates. Evaluate the content model, CMS, hosting, email provider, and any runtime dependencies against the complete brief. [Architecture options](ARCHITECTURE-OPTIONS.md)

Setup is complete at the verified scope. The next project phase starts with the owner's landing-page brief, approved reference, and artwork.
