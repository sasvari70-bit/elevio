// Fájl: /api/chat.js
import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  // Csak POST kérések engedélyezése
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Csak POST kérés engedélyezett.' });
  }

  try {
    // API kulcsod a Vercel környezeti változójából (biztonságos!)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'A "prompt" mező kötelező.' });
    }

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    res.status(200).json({ response: responseText });

  } catch (error) {
    console.error("Hiba a Gemini API hívásban:", error);
    res.status(500).json({ error: 'Hiba történt a válasz generálása közben.' });
  }
}