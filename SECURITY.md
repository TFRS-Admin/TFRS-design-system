# Security

## Reporting a problem
If you find a security problem in a project built from this template, tell the owner directly and privately. Do not open a public issue with details.

## Rules for everyone, agents included
- Never commit secrets (API keys, passwords, tokens). If one is ever committed, treat it as stolen: change it first, then clean history.
- Use Base44 connectors for third-party credentials; use GitHub's secret store for repo-level ones.
- Never log or display passwords, tokens, or full personal data.
- Every action that returns or changes data must check *permission*, not just that someone is signed in.
- Treat all outside input (forms, other services, AI output) as untrusted.
- Security-sensitive changes are Tier 2: they need the owner's approval. See `AGENTS.md`.

Full checklists: `docs/QUALITY_GATES.md` and `docs/project/READINESS.md`.
