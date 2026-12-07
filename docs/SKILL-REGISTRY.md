# Skill registry

Project skills live under `.agents/skills/<name>/`. Codex's local app server detected 26 project entries. Eight are original King of Weebs skills, 15 are selected upstream installs, and three are local upstream adaptations. Discovery and structural validation establish availability. Live creative and review behavior will be evaluated against the future brief.

## Project specialists

| Skill | Activation and scope |
| --- | --- |
| `kow-art-direction` | Approved reference, creative direction, typography, color, and focal hierarchy. Coordinates Taste and UI/UX Pro Max. |
| `kow-manga-composition` | Editable manga effects and reusable layer or panel presentations. |
| `kow-asset-management` | Original and derivative artwork, publication status, replacements, crops and missing states. |
| `kow-responsive-composition` | Deliberate mobile, tablet, and desktop reflow and art placement. |
| `kow-reference-to-code` | Inspect, decompose, and compare approved visual references. Includes adapted Uizze guidance. |
| `kow-motion-direction` | Purpose, pacing, feedback and reduced motion. Includes adapted MotionSites guidance. |
| `kow-conversion-design` | Offer, form states, delivery, attribution and privacy. Includes relevant signup friction guidance. |
| `kow-visual-qa` | Independent visual review, screenshot evidence, automated and manual QA. Includes the open-source Deque scan-and-fix workflow. |

## Installed and adapted

| Name and purpose | Source and pin | Method, license, and compatibility |
| --- | --- | --- |
| `ui-ux-pro-max` for design-system research and usability | [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/10c940056cce709c05df020b40e7113d62b3a30e/.claude/skills/ui-ux-pro-max) | MIT. Staged the principal directory with the bundled Codex installer, kept reviewed Python scripts/references/data, and omitted upstream script tests. Python 3 and its standard library suffice for local search. A keyboard-focus search returned results. Its persistence and optional HTML preview write files. The preview can reference hosted fonts. Treat style and palette output as input to the approved brand direction. |
| `design-taste-frontend` for composition and creative direction | [Taste 2.5.1](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill) | MIT. Local adaptation preserves applicable notice. Upstream ships a Claude hook, scripts, large template/assets library, and house layout rules that conflict with this project's art direction. The local skill uses project tools and activates during creative direction. |
| `impeccable` for audit, critique, polish and simplification | [Impeccable 4.13.1](https://github.com/pbakaus/impeccable/tree/2c8eadfe116fd49e53ac8bc7e0b90495758335e5/.agents/skills/impeccable) · [Official site](https://impeccable.style/) | Apache-2.0. Local adaptation of the review modes. Its upstream project includes PostToolUse and Stop hooks, launchers and agent definitions. The local skill uses the shared browser tools and runs after implementation. |
| `emil-design-eng`, `animation-performance`, `review-animations` for interaction and motion | [Emil Kowalski skills](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills) | MIT. Three selected text skills. `review-animations` preserves the upstream explicit-only intent through Codex invocation policy. Use for interaction polish and measured timing/performance, with `kow-motion-direction` setting the manga intent. |
| `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns` | [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills) | MIT declarations. Local copies of the three skills and bundled docs, with the skill names used for the two React destination folders. Web guidelines carry the upstream guideline license. The React skill folders retain their MIT declarations and original attribution. Use React guidance when React is chosen. Prefer the bundled guideline snapshot during reviews. |
| `cro`, `copywriting`, `copy-editing`, `marketing-psychology`, `analytics`, `emails`, `ab-testing`, `seo-audit` | [Marketing Skills](https://github.com/coreyhaines31/marketingskills/tree/b985a4d730746020a35e0cc5b40b41ce09b296d4/skills) | MIT. Selected text skills and their resources. The current `cro` includes page and form guidance. Use `signup` as reference for friction because its main workflow assumes account creation. Leave `conversion-tracking` for an authorized ad-platform task. For analytics, content, or experimentation, project privacy rules and the single offer govern. |
| `playwright` for terminal browser QA | [OpenAI curated Playwright skill](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright) | Apache-2.0 local adaptation with notice. Replaced the upstream wrapper workflow with the private Playwright Test package. Use for screenshots, interactions, and browser debugging. Its browser workflow was exercised in the smoke test. |

### Reproduction

The selected UI/UX, Emil, Vercel, and marketing directories were staged with OpenAI's bundled `install-skill-from-github.py --repo OWNER/REPO --ref COMMIT --method download --dest STAGING --path PATH ...` using the exact Git commits linked above. Review staged sources before copying to `.agents/skills/`, match folder names to frontmatter, and retain notices. The skill adaptations live in this workspace and can be copied with the project. Preserve local instructions and never replace an adapted entry with an unreviewed upstream update.

Vercel's [Skills CLI](https://github.com/vercel-labs/skills/tree/71e158fd4abf3aa2f1c9d51d06e83d74a1cfa862) was evaluated at the inspected 1.10.1 release. It supports targeting Codex, selected skills, project copy or link modes, and its own lock. The official installer and pinned copies already cover this workspace, so the Vercel CLI was unnecessary.

## Evaluated alternatives and built-ins

| Source | Status and decision |
| --- | --- |
| [OpenAI official catalog](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills) | Bundled `imagegen`, `openai-docs`, `skill-creator`, and `skill-installer` are already available. The official Playwright text was adapted above. Playwright Interactive assumes a persistent `js_repl` capability outside the current workflow. Skip duplicate screenshot and docs packages. The reviewed curated catalog did not provide a separate general frontend design skill for this use. Revisit official Figma and deployment skills when those integrations are authorized. |
| [am-will/codex-skills](https://github.com/am-will/codex-skills/tree/9f954c3b63fda0d1875252009c196bf15072c1ca/skills/img-to-frontend) | Reference only. Image-to-frontend instructions and iteration checklist were inspected. No applicable license was confirmed for the selected text. The project uses the Uizze adaptation and its own CSS/SVG layering. |
| [Uizze](https://github.com/uizze/uizze/tree/63e3b0903250dcbefbd13dbcd212afadafc52850/skills/image-to-ui) | MIT, adapted into `kow-reference-to-code`. Kept actual image inspection and same-viewport comparison. The project supports responsive reinterpretation, CSS/SVG effects, and owner-approved art. Avoid duplicating general UI and radar skills. |
| [Leonxlnx ImageGen skills](https://github.com/Leonxlnx/imagegen-skills/tree/beb16b0d0f4dae9a6f5cb04ea41e97b93a54ab8e/skills) | MIT, reference only. BrandKit concept boards and web comps are optional research; mobile comps and full image-to-code overlap current tools. Hierarchy and creative guidance belong to the approved reference and project art direction. |
| [MotionSites Web Builder](https://github.com/Motionsites-AI/claude-skill/tree/a57e6d245ec4982fd804db5ac38711569bdfd094) | Adapted into `kow-motion-direction`. The instructions and references are MIT, with separately restricted example and media redistribution. The original Claude plugin, screenshot helper, paid collection, and automatic media or WebGL choices overlap the local workflow or require separate authorization. |
| [Deque accessibility skills](https://github.com/dequelabs/axe-accessibility/tree/6875581ec2a2a2b5ba7ceac19bb51910077a83c4) | MIT workflow adapted into `kow-visual-qa`. The source skill expects a licensed Axe MCP service with credentials and guided tests can consume credits. Use open-source axe-core with manual tests here. |
| [Awesome Design Skills](https://github.com/bergside/awesome-design-skills) | MIT index, reference only. The selected design, motion, and QA skills already cover its relevant categories. |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | MIT index, reference only. Compare documentation patterns. Check individual source content terms before reuse. |

License files and adaptation notices are retained with installed skills or under [references/licenses](../references/licenses/). See the [tool registry](TOOL-REGISTRY.md) for services, browser methods, providers, and optional libraries.
