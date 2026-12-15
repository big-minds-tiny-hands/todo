<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Agent skills

### Issue tracker

Issues live in Linear (OPS team, Todo project). Use the Linear MCP. See `docs/agents/issue-tracker.md`.

### Triage labels

OPS has no Execution Readiness labels yet, so the five triage roles map to issue states. See `docs/agents/triage-labels.md`.

### End-to-end tests and verification

End-to-end tests use e2e; read .agents/skills/e2e/SKILL.md before writing or running one. To launch, drive and prove a change in the running app, read .agents/skills/verify-todo/SKILL.md.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Verification

Read [agent.json](agent.json) for the source paths, expected behavior and commands.
Start with `node scripts/check-placement.mjs` on a supported runner.
Keep a synthetic failing case, verify the repair and link the result to the tested commit.
