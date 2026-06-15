import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON bodies
app.use(express.json());

// Lazy-loaded GenAI Client to prevent crashes on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in the Settings > Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST route for Vibe movie recommendations
app.post("/api/recommend", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      res.status(400).json({ error: "vibe parameter is required and must be a valid string." });
      return;
    }

    const ai = getAIClient();

    const systemInstruction = 
      "You are the backend engine for 'VibeMatch,' a hyper-curated movie recommendation app. " +
      "Your job is to translate abstract, emotional, and sensory user prompts ('vibes') into highly specific, accurate movie recommendations. " +
      "Analyze the emotion, aesthetic, pacing, auditory, and visual atmospheric qualities. " +
      "Then, select EXACTLY 3 REAL, EXISTING movies that match that exact energy. " +
      "CRITICAL RULES:\n" +
      "1. Only recommend real, existing movies. No fictitious film titles allowed.\n" +
      "2. Ensure the 'why_it_fits' explanation custom-tailors details directly referencing sensory and emotional components of the user's vibe.\n" +
      "3. Return the payload matching the schema strictly.";

    const schema = {
      type: Type.OBJECT,
      properties: {
        vibe_analysis: {
          type: Type.STRING,
          description: "A brief, poetic, 1-2 sentence summary validating the user's requested aesthetic.",
        },
        recommendations: {
          type: Type.ARRAY,
          description: "List of exactly 3 curated real films.",
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Official, exact film title." },
              year: { type: Type.STRING, description: "The release year (YYYY)." },
              genres: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of film genres relevant to the movie."
              },
              vibe_score: { type: Type.STRING, description: "Match percentage rating (e.g. '98%')." },
              why_it_fits: { 
                type: Type.STRING, 
                description: "Deep, tailored, atmospheric explanation of why this specific film perfectly mirrors their requested scenery, cinematography style, sound vibes, or mood." 
              },
              streaming_vibe: { 
                type: Type.STRING, 
                description: "The ideal watching setup or ritual (e.g. 'Best watched with the lights off and hot matcha tea')." 
              }
            },
            required: ["title", "year", "genres", "vibe_score", "why_it_fits", "streaming_vibe"]
          }
        }
      },
      required: ["vibe_analysis", "recommendations"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `The user wants movies for this vibe prompt: "${prompt}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.95,
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Failed to receive content from the generative AI service.");
    }

    // Try parsing to verify validity, then send
    const parsedData = JSON.parse(responseText.trim());
    res.json(parsedData);
  } catch (err: any) {
    console.error("Endpoint recommendation error:", err);
    res.status(500).json({ 
      error: err.message || "An unexpected error occurred while compiling your recommended movie path." 
    });
  }
});

// Vite middleware dynamic integration based on launch mode
async function bootstrap() {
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
    console.log(`[VibeMatch server] Running fine on port ${PORT}`);
  });
}

bootstrap();
