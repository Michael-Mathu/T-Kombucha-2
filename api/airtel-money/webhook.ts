import type { VercelRequest, VercelResponse } from '@vercel/node';
import { kv } from '../utils/kv.js';

/**
 * Mock Airtel Money callback/webhook endpoint.
 * In production, Airtel would POST transaction results here.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { checkoutRequestId, resultCode, resultDesc } = req.body;

    if (!checkoutRequestId) {
      return res.status(400).json({ error: 'Missing checkoutRequestId' });
    }

    const result = resultCode === 0 ? 'SUCCESS' : 'FAILED';
    const receiptNumber = result === 'SUCCESS' ? `ARC${Date.now().toString().slice(-8)}` : null;

    await kv.set(`airtel:${checkoutRequestId}`, {
      status: result,
      receiptNumber,
      resultDesc: resultDesc || 'Transaction processed',
      updatedAt: new Date().toISOString(),
    }, { ex: 86400 });

    return res.status(200).json({ ResultCode: 0, ResultDesc: 'Success' });
  } catch (error) {
    console.error('Airtel Webhook Error:', error);
    return res.status(200).json({ ResultCode: 1, ResultDesc: 'Error Processing' });
  }
}