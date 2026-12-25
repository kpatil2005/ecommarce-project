import express from "express";

const router = express.Router();
const RAG_URL = process.env.RAG_SERVICE_URL || "http://localhost:8000";

router.get("/", async (req, res) => {
  const { question, max_price } = req.query;
  if (!question) return res.status(400).json({ error: "question is required" });

  try {
    const params = new URLSearchParams({ question });
    if (max_price) params.set("max_price", max_price);
    const reply = await fetch(`${RAG_URL}/chat?${params}`);
    if (!reply.ok) throw new Error(`Python returned ${reply.status}`);
    res.json(await reply.json());
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Chat is not available right now" });
  }
});

export default router;