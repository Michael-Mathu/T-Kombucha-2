import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createOrder, generateOrderId } from '../utils/orders.js';
import { hasPersistentStore } from '../utils/kv.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { customer, delivery, items, total, payment } = req.body;

    if (!customer?.name || !customer?.phone || !items?.length || !total) {
      return res.status(400).json({ error: 'Missing required fields: customer.name, customer.phone, items, total' });
    }

    // Keep the code the customer already sees (and that is in the email)
    const sent = String(req.body.orderId ?? '');
    const orderId = /^TK-[A-Z0-9]{4,6}$/.test(sent) ? sent : generateOrderId();

    const order = await createOrder({
      orderId,
      status: 'pending',
      customer,
      delivery,
      items,
      total,
      payment: {
        method: payment?.method || 'WHATSAPP',
        status: 'pending',
        transactionRef: payment?.transactionRef,
      },
    });

    return res.status(200).json({
      success: true,
      persisted: hasPersistentStore,
      orderId: order.orderId,
      createdAt: order.createdAt,
      status: order.status,
      estimatedDelivery: order.estimatedDelivery,
    });
  } catch (error: any) {
    console.error('Create order error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}