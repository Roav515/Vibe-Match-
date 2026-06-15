# 🎬 VibeMatch

**VibeMatch** is a hyper-curated movie recommendation engine that translates abstract, emotional, and sensory prompts—such as ambient descriptions, musical styles, color palettes, and eras—into highly aligned, legitimate cinema recommendations. 

Instead of searching by standard keywords or generic block genres, VibeMatch utilizes deep sensory decoding powered by Gemini AI to index film moods, cinematic temperatures, soundscapes, and pacing.

---

## ✨ Features

- **Sensory Prompt Decoder**: Input custom atmospheric descriptions (e.g., *"rainy neon Tokyo late-night, low synthesizer chords, cozy loneliness"*).
- **Poet Aesthetic Validation**: Offers a custom mood summary validating your chosen atmospheric direction.
- **Micro-Curated Movie Recommendations**: Matches every vibe with exactly three real-world films, presenting match percentage scores, genre breakdowns, and customized descriptions explaining exactly why those choices align with your sensory elements.
- **Viewing Ritual Advice**: Provides recommendations on ideal snacks, lighting setups, or beverages to match the cinematic atmosphere.
- **Aesthetic Registry (History logs)**: Locally cached sidebar registry keeping your atmospheric explorations safely stored for immediate reuse.
- **Designed Atmospheric Presets**: Quick-trigger buttons for classic moody concepts (e.g. *Rainy Neon Tokyo*, *Sun-Drenched Sunday*, *Deep Space Dread*, *Foggy Autumn Woods*, or *80s Retro Summer*).

---

## 🛠️ Architecture

VibeMatch is structured as a full-stack Node.js server using an **Express and Vite backend middleware** configuration:

- **Frontend**: Single-Page Application built with **React 19**, **TypeScript**, and **Tailwind CSS**, styled using a premium midnight cinema theme with custom fonts (*Space Grotesk*, *Playfair Display*, and *JetBrains Mono*). Motion states are powered by `motion/react`.
- **Backend (server.ts)**: Express.js server providing a robust API endpoint (`/api/recommend`) that interacts with the **@google/genai SDK** using modern schema-guided JSON outputs (`gemini-3.5-flash`).
- **Production Bundle**: Bundled for Node.js using `esbuild` directly into a singular compiled CommonJS bundle (`dist/server.cjs`) for low-latency cold starts.

---

## 🚀 Getting Started

To run VibeMatch locally or in your sandbox:

### 1. Configure the Gemini API Key
VibeMatch requires a `GEMINI_API_KEY` to query model configurations. Declare it in your `.env` or set it in the Google AI Studio secrets manager:
```env
GEMINI_API_KEY="your-api-key-here"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The server will boot on port `3000` under `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 🎨 Visual Identity
- **Primary Canvas**: Cold Slate Carbon (`#0b0c10`) matched with glowing violet borders and micro-interactivity.
- **Typography Pairings**:
  - Headings: `Space Grotesk` (Tech, wide structure)
  - Validation: `Playfair Display` (Poetic, editorial serif)
  - Elements / Technical stats: `JetBrains Mono` (Terminal, precise alignment)
