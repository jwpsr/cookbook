# cookbook
A collection of beloved family recipes

A small web app for keeping a list of recipes. Doubling as a project for learning
Python, FastAPI, Vue and (later) LangChain with an AI-assisted workflow.

![Screenshot](docs/screenshot.png)

## Current status (v1)

- Add and delete recipes (title, ingredients, instructions) in the browser.
- **Recipes are kept in memory only.** The list starts empty every time the page
  loads and is lost when you reload or close the tab. Persistent storage comes next.
- A FastAPI backend is set up with a single health-check endpoint; the page footer
  shows `API: ok` when it can reach it.

## Project layout

```
frontend/   Vue 3 + Vite app (the UI)
backend/    FastAPI app (Python, managed with uv)
```

## Prerequisites

- **[uv](https://docs.astral.sh/uv/getting-started/installation/)**: the Python
  package and project manager. You do *not* need to install Python yourself.
- **Node.js 20+** and npm, for the frontend.

### How Python versions and environments work with uv

- `backend/.python-version` pins the Python version (3.13). If that Python isn't
  installed, uv downloads it automatically.
- `backend/pyproject.toml` lists the dependencies and the supported Python range
  (`requires-python`).
- `backend/uv.lock` records the exact versions of every package, so everyone gets
  the same install.
- `uv sync` creates a virtual environment in `backend/.venv` and installs from the
  lockfile. `uv run <command>` runs a command inside that environment, so there is
  no need to activate the venv by hand.
- Add a package with `uv add <package>` (or `uv add --dev <package>` for dev-only
  tools). This updates both `pyproject.toml` and `uv.lock`.

## Running the app

Start the backend (terminal 1):

```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload
```

The API runs on http://localhost:8000 (interactive docs at http://localhost:8000/docs).

Start the frontend (terminal 2):

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. In development, Vite forwards `/api/*` requests to the
backend.

## Running the tests

```bash
cd backend && uv run pytest
```

```bash
cd frontend && npm test
```
