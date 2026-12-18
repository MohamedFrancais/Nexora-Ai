import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'NEXORA AI' }));

app.post('/api/chat', async (req, res) => {
  try {
    const message = String(req.body?.message || '').trim();
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-12) : [];
    if (!message) return res.status(400).json({ error: 'Message is required' });
    if (!process.env.AI_API_KEY || !process.env.AI_API_URL || !process.env.AI_MODEL) {
      return res.status(503).json({ error: 'AI provider is not configured on the server yet.' });
    }

    const messages = [
      { role: 'system', content: 'You are NEXORA AI, a helpful, clear, multilingual assistant. Be honest about uncertainty and capabilities.' },
      ...history.filter(x => ['user','assistant'].includes(x.role)).map(x => ({ role: x.role, content: String(x.content || '').slice(0, 4000) })),
      { role: 'user', content: message.slice(0, 4000) }
    ];

    const upstream = await fetch(process.env.AI_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.AI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ model: process.env.AI_MODEL, messages, temperature: 0.7 })
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return res.status(502).json({ error: 'AI provider request failed', detail: data?.error?.message || upstream.statusText });
    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: 'Provider returned an empty response' });
    res.json({ reply });
  } catch (_e) {
    res.status(500).json({ error: 'Unexpected server error' });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`NEXORA backend listening on ${port}`));
