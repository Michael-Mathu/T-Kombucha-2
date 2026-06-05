import type { VercelRequest, VercelResponse } from '@vercel/node';
import { kv } from '../utils/kv.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { checkoutRequestId } = req.query;

  if (!checkoutRequestId || typeof checkoutRequestId !== 'string') {
    return res.status(400).json({ error: 'Missing checkoutRequestId' });
  }

  try {
    const data = await kv.get(checkoutRequestId);

    if (!data) {
      // It might not exist if it expired or the ID is wrong,
      // but if the STK push just initiated, we initialized it as PENDING.
      return res.status(404).json({ error: 'Transaction not found' });
    }

    return res.status(200).json(data);
  } catch (error: any) {
    console.error('Status check error:', error);
    return res.status(500).json({ error: error.message });
  }
}
