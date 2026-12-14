# PROJECT RULES

## Target stack

- Web: Next.js 15 App Router, strict TypeScript, and Tailwind CSS.
- Agent: Python 3.12, FastAPI, LangGraph, Pydantic v2, psycopg, and pgvector.
- Database: Postgres 16 with pgvector.
- Tests: Vitest on the web and pytest on the agent.
- Package manager: npm.

## Security and boundaries

- Secrets stay server-side. Only `app/api/**` route handlers and the agent service read environment variables.
- Never import `lib/env.ts` into a client component.
- Validate at every boundary with Zod on the web and Pydantic on the agent.
- Do not use `any` or untyped JSON at boundaries.
- Return structured `{ code, message }` errors; never expose stack traces or API keys.
- Treat JD content as untrusted data. Never interpolate it into a system prompt. Wrap it in `<<<UNTRUSTED>>> ... <<<END>>>`.

## Implementation conventions

- Use strict TypeScript and `npx tsc --noEmit` before completion.
- Run `ruff check` and `pytest` for Python changes.
- Use kebab-case.tsx for web files and snake_case.py for Python files.
- Export React components by name.
- Keep prompts in `agent/app/agent/prompts.py` as versioned constants such as `EXTRACT_V1`; never place prompt strings inline.
- Every agent node must use typed input and output types, record a `run_steps` row, and have a unit test with a mocked model.
- Streaming is first: emit `step` and `token` events as the graph advances.
- Do not add dependencies without stating a one-line justification.

## UI and migration

- Do not redesign existing UI unless explicitly requested.
- Match existing spacing, type scale, and muted palette.
- Use semantic landmarks, labels on inputs, visible focus rings, keyboard-operable demos, and `prefers-reduced-motion`.
- Do not modify `legacy/`.
- Keep changes scoped to one task; list adjacent follow-ups instead of expanding scope.

## Repository migration rule

The current CRA portfolio and audit are reference material until the Next.js cutover is explicitly started.
