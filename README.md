# Email List Starter

A starter repo for building an email signup landing page with a coding agent. Connect this repo to your agent, give it a detailed brief, and use the included design guidance and browser tools to review the result before launch.

## Get started

1. Fork or clone this repo, then open it in your coding agent or connect the GitHub repository to it.
2. Fill in the prompt below. Attach your approved visual reference and artwork, and tell the agent which email provider and hosting setup to use.
3. Ask the agent to build the page and verify the signup flow with a test address before launch.

## Prompt to copy

```text
Build a responsive landing page for [project name] with one goal: grow
our email list. Read AGENTS.md and the project guidance before coding.

Audience: [who the page is for]
Signup offer: [what subscribers get and when they get it]
Brand and design: [tone, colors, approved reference, and assets]
Email provider: [provider, form or list ID, and opt-in settings]
Privacy: [approved consent language and privacy policy URL]
Hosting: [deployment platform and domain, if known]

Use the supplied assets and confirmed product claims. Make the signup
form keyboard-accessible and handle invalid email, loading, success,
and failure. Keep provider secrets in environment variables.

Verify the page on desktop and mobile. Test signup with a mock or a test
list and confirm the expected confirmation or delivery behavior. Tell me
what to configure before launch and where to edit copy and artwork.
```

## Included guidance

The repo includes the original setup for the King of Weebs signup page. For another project, update the project-specific instructions and context to match your brief. [Project instructions](AGENTS.md) · [Project context](docs/PROJECT-CONTEXT.md) · [Design workflow](docs/DESIGN-WORKFLOW.md)

The [skill registry](docs/SKILL-REGISTRY.md), [tool registry](docs/TOOL-REGISTRY.md), and [reference index](references/REFERENCE-INDEX.md) describe the available resources. The [setup report](docs/SETUP-REPORT.md) records what was verified in the original environment.

## Verify the local tools

From the project root, use Node 22.19 or later to run the browser smoke test:

```sh
npm --prefix tooling ci --ignore-scripts --no-audit --no-fund
npm --prefix tooling run smoke
```

The smoke test uses a local fixture. The [testing strategy](docs/TESTING-STRATEGY.md) covers browser setup, saving screenshots, and testing the finished signup page.
