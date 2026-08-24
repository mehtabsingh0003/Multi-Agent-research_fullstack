import { Router } from "express";
import Research from "../models/Research.js";

const router = Router();

const CREW_SERVICE_URL = process.env.CREW_SERVICE_URL || "http://localhost:8001";

// POST /api/research  -> kick off a new research run
router.post("/", async (req, res) => {
  const { topic } = req.body;

  if (!topic || !topic.trim()) {
    return res.status(400).json({ error: "topic is required" });
  }

  try {
    const response = await fetch(`${CREW_SERVICE_URL}/api/research`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: topic.trim() }),
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      const message = errBody.detail || "Crew service returned an error";

      await Research.create({
        topic: topic.trim(),
        article: "",
        status: "failed",
        errorMessage: message,
      });

      return res.status(502).json({ error: message });
    }

    const data = await response.json();

    const saved = await Research.create({
      topic: data.topic,
      article: data.article,
      status: "completed",
    });

    return res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to reach crew service", details: err.message });
  }
});

// GET /api/research -> list past runs, most recent first
router.get("/", async (req, res) => {
  const runs = await Research.find().sort({ createdAt: -1 }).limit(50);
  res.json(runs);
});

// GET /api/research/:id -> fetch a single run
router.get("/:id", async (req, res) => {
  const run = await Research.findById(req.params.id);
  if (!run) return res.status(404).json({ error: "Not found" });
  res.json(run);
});

// DELETE /api/research/:id -> remove a run
router.delete("/:id", async (req, res) => {
  await Research.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
