import type { VercelRequest, VercelResponse } from '@vercel/node';
import { kv } from '../utils/kv.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const callbackData = req.body.Body.stkCallback;
    const checkoutRequestId = callbackData.CheckoutRequestID;
    const resultCode = callbackData.ResultCode;

    // ResultCode 0 means Success. Any other code is a failure/cancellation.
    if (resultCode === 0) {
      // Extract M-Pesa Receipt Number
      const metadata = callbackData.CallbackMetadata.Item;
      const receiptObj = metadata.find((item: any) => item.Name === 'MpesaReceiptNumber');
      const receiptNumber = receiptObj ? receiptObj.Value : null;

      // Update state in KV store
      await kv.set(checkoutRequestId, {
        status: 'SUCCESS',
        receiptNumber: receiptNumber,
        raw: callbackData
      }, { ex: 86400 }); // Keep record for 24 hours
      
    } else {
      // Transaction Failed or Cancelled
      await kv.set(checkoutRequestId, {
        status: 'FAILED',
        errorDescription: callbackData.ResultDesc,
        raw: callbackData
      }, { ex: 3600 });
    }

    // Safaricom expects a generic 200 OK response quickly
    return res.status(200).json({ ResultCode: 0, ResultDesc: "Success" });
  } catch (error) {
    console.error('Webhook Error:', error);
    // Still return 200 so Safaricom doesn't retry endlessly
    return res.status(200).json({ ResultCode: 1, ResultDesc: "Error Processing" });
  }
}
