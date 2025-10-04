// server.js
import express from "express";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(express.json());
app.use(express.static("public"));

const API_KEY = process.env.GEMINI_API_KEY;
let model = null;

// Initialize Gemini Model
if (!API_KEY) {
  console.warn("⚠️ GEMINI_API_KEY not found — server will return mock replies until you set it in .env");
} else {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY); // ✅ FIXED: Don't wrap API key in object
    model = genAI.getGenerativeModel({ model: "gemini-pro" });
    console.log("✅ Gemini model initialized");
  } catch (e) {
    console.error("❌ Failed to init Gemini SDK:", e);
    model = null;
  }
}

// ✅ SINGLE /chat handler
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing `message` in request body" });
    }
    console.log("⬅️ Received message:", message);

    if (!model) {
      return res.json({ reply: `Mock reply (no API key). You said: "${message}"` });
    }

    const result = await model.generateContent(message);
    const reply = result.response.text();

    console.log("➡️ Reply:", reply);
    res.json({ reply });

  } catch (err) {
    console.error("❗ Server error in /chat:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
