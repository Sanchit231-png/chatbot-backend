/*  functions/index.js
 *  Firebase Cloud Functions – Hugging Face GPT-2 Chat endpoint
 *  ------------------------------------------------------------
 *  • Reads HF_TOKEN from functions/.env   (dotenv)
 *  • Works in emulator or production
 *  • Returns { reply: "..." } on success
 */

require("dotenv").config();                 // ← loads HF_TOKEN

const functions = require("firebase-functions");
const admin     = require("firebase-admin");
const axios     = require("axios");

admin.initializeApp();

/** helper: CORS pre-flight */
const allowCors = (res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
};

exports.chat = functions
  .region("us-central1")
  .https.onRequest(async (req, res) => {
    /* ---- CORS ---- */
    allowCors(res);
    if (req.method === "OPTIONS") return res.status(204).send("");

    if (req.method !== "POST") {
      return res.status(405).json({ error: "Only POST supported" });
    }

    const message = req.body?.message;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Missing 'message' field" });
    }

    /* ---- Hugging Face call ---- */
    const hfKey = process.env.HF_TOKEN;
    if (!hfKey) {
      console.error("HF_TOKEN not set in .env");
      return res.status(500).json({ error: "HF token missing on server." });
    }

    try {
      const { data } = await axios.post(
        "https://api-inference.huggingface.co/models/gpt2",
        { inputs: message },
        {
          headers: {
            Authorization: `Bearer ${hfKey}`,
            "Content-Type": "application/json",
          },
          timeout: 30_000,
        }
      );

      const reply =
        (Array.isArray(data) && data[0]?.generated_text) ||
        data.generated_text ||
        "⚠️ Empty response";

      return res.json({ reply });
    } catch (err) {
      console.error("🔥 Hugging Face error →", err.response?.data || err.message);
      return res.status(500).json({ error: "Inference API failed." });
    }
  });
