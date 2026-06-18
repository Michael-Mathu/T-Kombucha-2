import type { VercelRequest, VercelResponse } from '@vercel/node';
import { kv } from '../utils/kv.js';

/**
 * Mock Airtel Money STK Push endpoint.
 * In production, replace with Airtel Kenya API:
 * https://openapi.airtel.africa/apis/payments
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { phone, amount, reference = 'Té · Kombucha' } = req.body;

    if (!phone || !amount) {
      return res.status(400).json({ error: 'Phone and amount are required' });
    }

    // Generate a mock checkout request ID
    const checkoutRequestId = `AIR-${Date.now()}-${Math.floor(Math.random() * 9999)}`;

    // Store as pending in KV
    await kv.set(`airtel:${checkoutRequestId}`, {
      status: 'PENDING',
      phone,
      amount,
      reference,
      createdAt: new Date().toISOString(),
    }, { ex: 600 }); // 10 min expiry

    // Simulate callback almost instantly for testing (1 second)
    setTimeout(async () => {
      try {
        const mockReceipt = `ARC${Date.now().toString().slice(-8)}`;
        await kv.set(`airtel:${checkoutRequestId}`, {
          status: 'SUCCESS',
          receiptNumber: mockReceipt,
          phone,
          amount,
          reference,
          completedAt: new Date().toISOString(),
        }, { ex: 86400 });
      } catch {
        // Silently handle timeout errors
      }
    }, 1000);

    return res.status(200).json({
      success: true,
      checkoutRequestId,
      customerMessage: 'Mock: Airtel Money STK Push initiated.',
    });
  } catch (error: any) {
    console.error('Airtel STK Push Error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}