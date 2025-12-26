import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Random system prompts
const systemPrompts = [
  "You are a friendly teacher. Explain the topic in simple words.",
  "You are a helpful guide. Make the explanation fun and easy.",
  "You are a tutor. Explain clearly with examples.",
  "You are an expert teacher. Simplify complex ideas for a beginner.",
];

// ✅ Health check (browser test ke liye)
app.get("/", (req, res) => {
  res.send("✅ AI Backend is running");
});

// ===================== ASK QUESTION =====================
app.post("/ask", async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.json({ answer: "Please ask a question." });
  }

  try {
    const randomPrompt =
      systemPrompts[Math.floor(Math.random() * systemPrompts.length)];

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        input: [
          { role: "system", content: randomPrompt },
          { role: "user", content: question },
        ],
      }),
    });

    const data = await response.json();

    const answer =
      data.output_text ||
      data.output?.[0]?.content?.[0]?.text ||
      "Sorry, I couldn't generate an answer.";

    res.json({ answer });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ answer: "Something went wrong." });
  }
});

// ===================== SERVER =====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
