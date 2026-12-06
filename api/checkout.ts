// Serverless-Funktion für Vercel: POST /api/checkout
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createCheckoutSession, toErrorResponse } from '../server/checkout.js';

// Minimale Typen statt des großen @vercel/node-Pakets
type VercelRequest = IncomingMessage & { body?: unknown };
type VercelResponse = ServerResponse & { status: (code: number) => VercelResponse; json: (body: unknown) => VercelResponse };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Nur POST erlaubt' });
  }
  try {
    const siteUrl = process.env.SITE_URL || `https://${req.headers.host}`;
    const url = await createCheckoutSession(req.body, siteUrl);
    return res.status(200).json({ url });
  } catch (e) {
    const { status, error } = toErrorResponse(e);
    return res.status(status).json({ error });
  }
}
