/**
 * Order management utilities using Vercel KV.
 * Each order is stored under `order:<orderId>` with a TTL.
 * A sorted set `orders:recent` tracks recent order IDs for lookup.
 */
import { kv } from './kv.js';

export interface OrderItem {
  id: string;
  name: string;
  packSize: string;
  price: number;
  quantity: number;
}

export interface Order {
  orderId: string;
  status: 'pending' | 'confirmed' | 'brewing' | 'bottled' | 'out_for_delivery' | 'delivered';
  createdAt: string;
  updatedAt: string;
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  delivery?: {
    address: string;
    city: string;
    notes?: string;
  };
  items: OrderItem[];
  total: number;
  payment: {
    method: 'MPESA' | 'AIRTEL' | 'WHATSAPP' | 'LATER';
    transactionRef?: string;
    receiptNumber?: string;
    status: 'pending' | 'success' | 'failed';
  };
  estimatedDelivery?: string;
  statusLog: { status: string; timestamp: string; note?: string }[];
}

const ORDER_TTL = 7 * 24 * 60 * 60; // 7 days in seconds

export function generateOrderId(): string {
  const prefix = 'TK';
  const date = new Date();
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `${prefix}${day}${month}${random}`;
}

export async function createOrder(order: Omit<Order, 'orderId' | 'createdAt' | 'updatedAt' | 'statusLog'> & { orderId?: string }): Promise<Order> {
  const orderId = order.orderId || generateOrderId();
  const now = new Date().toISOString();

  const fullOrder: Order = {
    ...order,
    orderId,
    createdAt: now,
    updatedAt: now,
    statusLog: [{ status: order.status || 'pending', timestamp: now, note: 'Order placed' }],
  };

  await kv.set(`order:${orderId}`, fullOrder, { ex: ORDER_TTL });

  // Add to recent orders list (limit to 100)
  const recentKey = 'orders:recent';
  await kv.set(`${recentKey}:${orderId}`, { orderId, createdAt: now, total: order.total }, { ex: ORDER_TTL });

  return fullOrder;
}

export async function getOrder(orderId: string): Promise<Order | null> {
  return kv.get(`order:${orderId}`);
}

export async function updateOrderStatus(
  orderId: string,
  status: Order['status'],
  note?: string
): Promise<Order | null> {
  const order = await getOrder(orderId);
  if (!order) return null;

  const now = new Date().toISOString();
  order.status = status;
  order.updatedAt = now;
  order.statusLog.push({ status, timestamp: now, note: note || status });

  await kv.set(`order:${orderId}`, order, { ex: ORDER_TTL });
  return order;
}

export async function updateOrderPayment(
  orderId: string,
  paymentData: Partial<Order['payment']>
): Promise<Order | null> {
  const order = await getOrder(orderId);
  if (!order) return null;

  order.payment = { ...order.payment, ...paymentData };
  order.updatedAt = new Date().toISOString();

  await kv.set(`order:${orderId}`, order, { ex: ORDER_TTL });
  return order;
}