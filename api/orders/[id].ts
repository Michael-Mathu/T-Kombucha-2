import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getOrder } from '../utils/orders.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Missing order ID' });
  }

  try {
    const order = await getOrder(id.toUpperCase());

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    return res.status(200).json({ success: true, order });
  } catch (error: any) {
    console.error('Get order error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}