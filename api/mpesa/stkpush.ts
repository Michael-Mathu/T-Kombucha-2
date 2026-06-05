import type { VercelRequest, VercelResponse } from '@vercel/node';
import { kv } from '../utils/kv.js';

const {
  DARAJA_API_URL,
  DARAJA_CONSUMER_KEY,
  DARAJA_CONSUMER_SECRET,
  DARAJA_BUSINESS_SHORTCODE,
  DARAJA_PASSKEY,
  DARAJA_CALLBACK_URL
} = process.env;

// Helper: Generate OAuth Token
async function getOAuthToken() {
  const credentials = Buffer.from(`${DARAJA_CONSUMER_KEY}:${DARAJA_CONSUMER_SECRET}`).toString('base64');
  const response = await fetch(`${DARAJA_API_URL}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: {
      Authorization: `Basic ${credentials}`
    }
  });

  if (!response.ok) throw new Error('Failed to fetch Daraja OAuth token');
  const data = await response.json();
  return data.access_token;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { phone, amount, reference = 'Té · Kombucha' } = req.body;

    if (!phone || !amount) {
      return res.status(400).json({ error: 'Phone and amount are required' });
    }

    const token = await getOAuthToken();
    
    // Generate Timestamp (YYYYMMDDHHmmss)
    const date = new Date();
    const timestamp = date.getFullYear().toString() +
      (date.getMonth() + 1).toString().padStart(2, '0') +
      date.getDate().toString().padStart(2, '0') +
      date.getHours().toString().padStart(2, '0') +
      date.getMinutes().toString().padStart(2, '0') +
      date.getSeconds().toString().padStart(2, '0');

    // Encode Password: Base64(Shortcode + Passkey + Timestamp)
    const password = Buffer.from(
      `${DARAJA_BUSINESS_SHORTCODE}${DARAJA_PASSKEY}${timestamp}`
    ).toString('base64');

    // STK Push Request Payload
    const payload = {
      BusinessShortCode: DARAJA_BUSINESS_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phone, // The sender's phone number
      PartyB: DARAJA_BUSINESS_SHORTCODE, // The till/paybill
      PhoneNumber: phone,
      CallBackURL: DARAJA_CALLBACK_URL,
      AccountReference: reference,
      TransactionDesc: 'Payment for Té · Kombucha'
    };

    const response = await fetch(`${DARAJA_API_URL}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (data.ResponseCode === '0') {
      // Initialize transaction state in KV store for polling
      await kv.set(data.CheckoutRequestID, { status: 'PENDING' }, { ex: 600 }); // Expire in 10 mins

      return res.status(200).json({
        success: true,
        checkoutRequestId: data.CheckoutRequestID,
        customerMessage: data.CustomerMessage
      });
    } else {
      return res.status(400).json({
        success: false,
        error: data.errorMessage || 'STK Push Failed',
        raw: data
      });
    }
  } catch (error: any) {
    console.error('STK Push Error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
