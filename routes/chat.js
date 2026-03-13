import express from "express";
import { detectCrisis } from "../middleware/crisisDetection.js";
import { SYSTEM_PROMPT } from "../prompts/systemPrompt.js";
import { generateMentalSupport } from "../services/geminiService.js";
import { detectProblem } from "../services/problemTracker.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    if (detectCrisis(message)) {
      return res.json({
        reply: `I'm really sorry that you're feeling this much pain.

You are not alone and help is available.

Please consider reaching out to a trusted person or mental health professional. If possible, contacting a psychiatrist or a mental health helpline could really help during this difficult moment.

You deserve support and care.`,
      });
    }

    const context = history
      .map((entry) => `${entry.role === "user" ? "User" : "Assistant"}: ${entry.text}`)
      .join("\n");

    const detectedIssue = detectProblem(
      [context, message].filter(Boolean).join("\n"),
    );

    const fullPrompt = `
${SYSTEM_PROMPT}

Detected issue: ${detectedIssue}

Conversation History:
${context}

User: ${message}
Assistant:
`;

    const reply = await generateMentalSupport(fullPrompt);

    return res.json({ reply });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Server error",
    });
  }
});

export default router;
