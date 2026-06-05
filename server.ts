import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for coffee synthesis
  app.post("/api/synthesize-coffee", async (req, res) => {
    try {
      const { mood, aestheticColor } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not defined in the environment. Please configure it in your Secrets panel in AI Studio.",
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `You are an elite cybernetic barista at AETHER Coffee Lounge in the year 2342, where coffee is crafted using particle physics, quantum state-superimposition, and light fields.
The client demands a customized molecular coffee creation reflecting their state:
- Client's current mood/biological state: "${mood}"
- Interactive lounge ambient aura set to: "${aestheticColor}"

Using these elements, synthesize a highly creative, luxury, cinematic science-fiction coffee blend. It should have a rich cyberpunk/molecular aesthetic.

Return a SINGLE, valid JSON object containing exactly the following keys, with NO markdown backticks of any kind (such as \`\`\`json or \`\`\`), no text outside the JSON, and no escaping:
{
  "name": "A striking, luxury sci-fi coffee name (e.g., 'Neutrino Infused Velvet', 'Quantum Event Espresso')",
  "tagline": "An evocative, poetic sci-fi tagline describing high-tech caffeine properties",
  "ingredients": [
    {"name": "Ingredient 1 (e.g. Levitation Cream, Condensed Plasma, Quantum Roast)", "percentage": 50},
    {"name": "Ingredient 2", "percentage": 30},
    {"name": "Ingredient 3", "percentage": 20}
  ],
  "caffeineMg": 120,
  "sweetness": "A luxury descriptive sweetness level (e.g., 'Giga-sweetened with hyper-refined glucose', 'Subtle, dark stardust honey')",
  "temperature": "A scientific hyper-precise description (e.g., 'Supercritical 95.4°C under magnetic pressure', 'Absolute Cryo-Chill (-15°C)')",
  "colorScheme": {
    "primary": "a valid hex color for the main liquid, e.g. '#00f2fe'",
    "secondary": "a valid hex color representing the glowing foam, e.g. '#9b5de5'",
    "glow": "an rgba glow shadow color, e.g. 'rgba(0, 242, 254, 0.4)'"
  },
  "tastingNotes": "A luxury detailed evaluation of aroma, taste, tactile throat sensation, and neural feedback.",
  "brewingInstructions": [
    "Step 1: description of quantum manipulation",
    "Step 2: description of electrostatic flavoring",
    "Step 3: final serving and molecular stabilization"
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const responseText = response.text?.trim() || "{}";
      
      // Sanitization to ensure we have clean JSON
      let jsonString = responseText;
      if (jsonString.startsWith("```json")) {
        jsonString = jsonString.slice(7);
      } else if (jsonString.startsWith("```")) {
        jsonString = jsonString.slice(3);
      }
      if (jsonString.endsWith("```")) {
        jsonString = jsonString.slice(0, -3);
      }
      jsonString = jsonString.trim();

      const synthesizedCoffee = JSON.parse(jsonString);
      res.json(synthesizedCoffee);
    } catch (err: any) {
      console.error("Error synthesizing coffee:", err);
      res.status(500).json({ error: err.message || "Failed to synthesize your coffee. Let's recalibrate the warp field." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
