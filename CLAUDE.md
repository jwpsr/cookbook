# CLAUDE.md

Guidance for AI coding assistants (and humans) working in this repository.

## What this is

A cookbook web app: Vue 3 frontend + FastAPI backend. The owner is learning Python,
FastAPI and LangChain through this project, so prefer clear, idiomatic, well-explained
code over clever code, and explain Python concepts in summaries when they come up.

## Structure

- `frontend/`: Vue 3 + Vite, plain JavaScript, `<script setup>` single-file components.
  - `src/App.vue` owns the recipe list state; `src/components/` holds presentational components.
  - Tests: Vitest + @vue/test-utils in `src/__tests__/`.
- `backend/`: FastAPI app in `app/main.py`, tests in `tests/`.
  - Python tooling is **uv** only: never use `pip`, `venv` or `requirements.txt` directly.

## Commands

| Task | Command |
| --- | --- |
| Install backend deps | `cd backend && uv sync` |
| Run backend | `cd backend && uv run uvicorn app.main:app --reload` |
| Backend tests | `cd backend && uv run pytest` |
| Add Python dependency | `cd backend && uv add <pkg>` (`--dev` for dev tools) |
| Install frontend deps | `cd frontend && npm install` |
| Run frontend | `cd frontend && npm run dev` |
| Frontend tests | `cd frontend && npm test` |
| Frontend build | `cd frontend && npm run build` |

## Conventions

- Keep changes small and focused; one feature or fix per commit.
- Every behaviour change comes with a test (pytest for backend, Vitest for frontend).
- Run both test suites before committing.
- All backend routes live under `/api` (the Vite dev server proxies `/api` to port 8000).
- Never commit secrets (e.g. LLM API keys). Use environment variables / a git-ignored `.env`.

## Roadmap

1. ~~v1: add/delete recipes, in browser memory only~~ (done)
2. Persistence: store recipes via FastAPI (likely SQLite), frontend calls the API.
3. AI feature with LangChain (to be decided: e.g. import a recipe from text/URL,
   or chat over the cookbook).
