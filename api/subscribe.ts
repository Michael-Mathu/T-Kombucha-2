import type { VercelRequest, VercelResponse } from '@vercel/node';
import { kv } from './utils/kv.js';

/**
 * POST /api/subscribe  { email }
 * Stores the address under a per-address key and appends it to a list key,
 * so the brewers can export the list from the Vercel KV dashboard.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }

    const key = `subscriber:${email}`;
    const existing = await kv.get(key);
    if (!existing) {
      await kv.set(key, { email, subscribedAt: new Date().toISOString() });
      const list = ((await kv.get('subscribers')) as string[] | undefined) ?? [];
      await kv.set('subscribers', [...list, email]);
    }

    return res.status(200).json({ success: true });
  } catch (error: unknown) {
    console.error('Subscribe error:', error);
    return res.status(500).json({ success: false, error: 'Something went wrong. Please try again.' });
  }
}
