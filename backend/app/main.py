"""FastAPI application for the cookbook.

For now it only exposes a health check. Persistence and AI features
(LangChain) will be added here later.
"""

from fastapi import FastAPI

app = FastAPI(title="Cookbook API")


@app.get("/api/health")
def health() -> dict[str, str]:
    """Let the frontend check that the backend is running."""
    return {"status": "ok"}
