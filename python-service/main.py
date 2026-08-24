import os
import traceback

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from crew_service import run_research

app = FastAPI(title="CrewAI Research Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this in production to your Node backend's URL
    allow_methods=["*"],
    allow_headers=["*"],
)


class ResearchRequest(BaseModel):
    topic: str


class ResearchResponse(BaseModel):
    topic: str
    article: str


@app.get("/health")
def health():
    return {
        "status": "ok",
        "mistral_key_loaded": bool(os.getenv("MISTRAL_API_KEY")),
        "serper_key_loaded": bool(os.getenv("SERPER_API_KEY")),
    }


@app.post("/api/research", response_model=ResearchResponse)
def research(payload: ResearchRequest):
    topic = payload.topic.strip()
    if not topic:
        raise HTTPException(status_code=400, detail="topic must not be empty")

    try:
        article = run_research(topic)
    except Exception as exc:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Crew execution failed: {exc}")

    return ResearchResponse(topic=topic, article=article)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
