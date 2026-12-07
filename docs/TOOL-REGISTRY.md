# Tool and service registry

## Local development and QA

Pinned npm packages live in the private [tooling package](../tooling/package.json). The lockfile records exact transitive versions and integrity. Reinstall with `npm --prefix tooling ci --ignore-scripts --no-audit --no-fund`. Browser binaries are host or Playwright-managed. Project runtime dependencies will be chosen with the brief.

| Resource | Status, compatibility, and use |
| --- | --- |
| [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) | Existing 0.174.0. System skills and the `openai-curated` plugin marketplace are available. Use project skills and the app server for discovery. |
| Node.js/npm, pnpm, Python, Git and ripgrep | Existing. Node 22.23.4, npm 10.9.9, pnpm 10.28.0 and Python 3.12.3. npm is the tooling package manager. Python supports UI/UX search and local verification. |
| [Playwright](https://github.com/microsoft/playwright) | `@playwright/test` 1.65.2, Apache-2.0, local install. Primary browser API and regression workflow. Chrome 143.0.7499.192 launched with sandboxing and captured desktop and mobile renders. Existing Firefox and Playwright browser cache are available for future cross-browser work. |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | `@lhci/cli` 0.16.1 and Lighthouse 13.6.0, Apache-2.0. Local report collection verified. The audit found one moderate glob advisory affecting the dependency chain. The npm audit proposal was a major downgrade to LHCI 0.3.3. Keep the current pinned audit tool confined to known local paths until its upstream dependency is patched. [Advisory](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) |
| [axe-core](https://github.com/dequelabs/axe-core) | `@axe-core/playwright` and engine 4.14.1, MPL-2.0. Verified a deliberate violation and the corrected fixture. Combine with manual and screen reader checks. |
| [Sharp](https://github.com/lovell/sharp) | 0.35.6, Apache-2.0. Verified native loading, resizing, WebP and AVIF alpha. Use approved source images and compare derivatives. |
| [SVGO](https://github.com/svg/svgo) | 4.1.0, MIT. Verified view box and internal pattern URL survived optimization. Specify an appropriate plugin configuration for external IDs and repeated inline graphics. |
| [Orca](https://help.gnome.org/users/orca/stable/) | Existing system screen reader. Use for manual flow and feedback verification when an interactive desktop is available. No project screen reader test was run during setup. |

## MCP and optional connections

| Integration | Status and recommendation |
| --- | --- |
| [Context7](https://github.com/upstash/context7) | Public HTTP endpoint, MIT server source. Prepared project config with `resolve-library-id` and `query-docs` for public documentation. Verified public negotiation and documentation retrieval. The local Codex project configuration layer is inactive pending owner trust. Use official documentation directly in the meantime. Avoid sending private project data in queries. |
| [OpenAI Developer Docs](https://developers.openai.com/learn/docs-mcp) | Official public MCP search verified directly, with native `openai-docs` available for this workflow. The endpoint is `https://developers.openai.com/mcp`. Keep it available as a documented alternative. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Apache-2.0. Compatible optional alternative for interactive inspection. The locally verified Test API covers browser, screenshots, and repeatable traces. Install the MCP only if a future workflow has a distinct need for interactive MCP tools. |
| [21st.dev MCP](https://21st.dev/mcp) | Codex-compatible integration with an API key or sign-in flow. Public library remains a reference. Keep the connection inactive until authorized. |
| [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/) | Optional authenticated integration. Revisit if the owner provides an editable reference and authorizes access. |
| [Vercel MCP](https://vercel.com/docs/agent-resources/vercel-mcp) | Optional authenticated project integration for an authorized hosting task. Hosting references suffice during design setup. |
| [MotionSites MCP](https://motionsites.ai/mcp) | Works with Codex per the vendor. Connection uses a MotionSites account and full library access is paid. The local motion adaptation and public examples cover preparation. |
| [Axe MCP](https://docs.deque.com/devtools-server/4.0.0/en/axe-mcp-server) | Subscription and authentication required, with credit-consuming guided tools. Open-source axe-core is verified locally. |
| Native image generation and [API alternative](https://developers.openai.com/api/docs/guides/image-generation) | Native image generation tool and skill are available. Setup did not generate imagery. Programmatic image generation would require an authorized API account, credentials, and any applicable usage charges. |

## Graphic and production candidates

| Resource | Status and use |
| --- | --- |
| [Inkjet](https://github.com/Dragoon0x/inkjet) | MIT in the source license. Repository available and minimally dependent. Offline SVG pattern export candidate for an approved effect. CSS/SVG primitives cover basic tones and speed lines. |
| [Dotfield](https://github.com/kemie/Dotfield) | MIT. Maintained dot-pattern editor with SVG and PNG export. Optional offline/source reference for a custom screentone. |
| [SVG Halftone](https://github.com/evestera/svg-halftone) | MIT. Older raster-to-vector specialist utility. Reference only unless an approved artwork treatment requires it. |
| [Rough.js](https://github.com/rough-stuff/rough) | MIT. Mature canvas/SVG sketch generator with relatively infrequent repository updates. Optional development-time export for hand-drawn details. |
| [Google Fonts](https://github.com/google/fonts) | Reference only. Collection licenses vary by family, commonly SIL OFL with reserved names possible. Review and retain each selected license before use. |
| [Astro](https://github.com/withastro/astro), [TypeScript](https://github.com/microsoft/TypeScript), and [React](https://github.com/facebook/react) | Future candidates, with MIT for Astro and React and Apache-2.0 for TypeScript. Evaluate Astro/TypeScript first and React only for a needed island. |
| [CSS/SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) and [Motion](https://github.com/motiondivision/motion) | Native browser features first. Motion core is MIT and a possible production dependency with a justified interaction. |
| [GSAP](https://gsap.com/community/standard-license/), [Three.js](https://threejs.org/), and [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | Fallback options. Recheck GSAP's standard license for the intended distribution. The two 3D libraries are MIT. Choose only when required by the approved story or interaction. |
| [Keystatic](https://github.com/Thinkmill/keystatic) | MIT CMS option. Local mode or authenticated collaboration changes the maintenance and hosting model. Deferred until owner editing needs are known. |
| [Kit](https://kit.com/) and [Vercel](https://vercel.com/docs) | Provider and hosting candidates. Evaluate accounts, terms, authorized credentials, plan requirements, and hosting and delivery choices with the full brief. |

The [reference index](../references/REFERENCE-INDEX.md) contains the curated design resources and current technical documentation. The [setup report](SETUP-REPORT.md) records the actual local activation and smoke outcomes.
