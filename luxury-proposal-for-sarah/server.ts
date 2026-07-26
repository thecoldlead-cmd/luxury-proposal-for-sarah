import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Generate Personalized AI Love Vows & Poem for Sarah from Noman
  app.post('/api/generate-vows', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is missing on server.' });
      }

      const { topic, memory, tone } = req.body;

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are a world-class romantic poet writing a deeply emotional, luxury marriage proposal vow and love poem from Noman to his soulmate Sarah ❤️.

Topic/Theme: ${topic || 'Eternal Love & Proposal'}
Special Memory/Details: ${memory || 'The day we first met and knew our souls were meant to be together forever.'}
Tone: ${tone || 'Emotional, Romantic, Cinematic, Pure'}

Write a beautiful, heart-touching 3-stanza love vow from Noman to Sarah. Keep it sincere, breathtaking, elegant, and personal. End with "Forever Yours, Noman ❤️". Do not include markdown codeblocks or extra metadata, just the pure formatted text.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const vows = response.text || 'Sarah, from the moment our eyes met, my world was forever changed. I promise to love you, cherish you, and stand by you for all of eternity. Forever Yours, Noman ❤️';

      res.json({ vows });
    } catch (err: unknown) {
      console.error('Gemini Vows Error:', err);
      res.status(500).json({
        error: 'Failed to generate love vows.',
        details: err instanceof Error ? err.message : String(err),
      });
    }
  });

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
