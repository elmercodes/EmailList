# King of Weebs

Development workspace for the upcoming anime-inspired party card game email signup page. It contains project guidance, design and engineering skills, and local verification tools. The landing-page brief will supply the approved design and artwork.

## Start here

- [Project context](docs/PROJECT-CONTEXT.md) and [design workflow](docs/DESIGN-WORKFLOW.md) describe how to start the future brief.
- [Project instructions](AGENTS.md) route design, engineering, and QA tasks to the relevant skills.
- [Skill registry](docs/SKILL-REGISTRY.md), [tool registry](docs/TOOL-REGISTRY.md), and [reference index](references/REFERENCE-INDEX.md) record provenance and capabilities.
- [Setup report](docs/SETUP-REPORT.md) records the environment's actual verification status and any activation steps.

## Verify the local tools

From the project root, using Node 22.19 or later:

```sh
npm --prefix tooling ci --ignore-scripts --no-audit --no-fund
npm --prefix tooling run smoke
```

The smoke command uses a loopback fixture created at runtime. To retain QA evidence locally:

```sh
KOW_SMOKE_ARTIFACTS="$PWD/.qa-artifacts/smoke" npm --prefix tooling run smoke
```

The [testing strategy](docs/TESTING-STRATEGY.md) explains browser selection, manual inspection, and what the smoke fixture verifies.
