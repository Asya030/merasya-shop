// Lokaler API-Server für die Entwicklung (npm run dev startet ihn automatisch).
// Online übernimmt das api/checkout.ts auf Vercel.
import 'dotenv/config';
import express from 'express';
import { createCheckoutSession, toErrorResponse } from './checkout.js';

const app = express();
app.use(express.json({ limit: '20kb' }));

app.post('/api/checkout', async (req, res) => {
  try {
    const siteUrl = process.env.SITE_URL || 'http://localhost:5173';
    const url = await createCheckoutSession(req.body, siteUrl);
    res.json({ url });
  } catch (e) {
    const { status, error } = toErrorResponse(e);
    res.status(status).json({ error });
  }
});

const PORT = Number(process.env.API_PORT) || 4242;
app.listen(PORT, () => console.log(`API läuft auf http://localhost:${PORT}`));
