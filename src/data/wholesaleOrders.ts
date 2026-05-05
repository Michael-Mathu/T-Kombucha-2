export interface WholesaleOrder {
  id: string;
  date: string;
  status: 'Processing' | 'Delivered' | 'Cancelled';
  items: {
    name: string;
    quantity: number;
    size: string;
  }[];
  total: number;
}

export const MOCK_WHOLESALE_ORDERS: WholesaleOrder[] = [
  {
    id: 'W-9842',
    date: '2024-04-20',
    status: 'Delivered',
    items: [
      { name: 'Hibiscus & Strawberry', quantity: 2, size: 'Case 12x500ml' },
      { name: 'Mango & Basil', quantity: 1, size: 'Keg 20L' }
    ],
    total: 8400
  },
  {
    id: 'W-9751',
    date: '2024-03-15',
    status: 'Delivered',
    items: [
      { name: 'Lemon & Ginger', quantity: 4, size: 'Case 12x500ml' }
    ],
    total: 9600
  }
];
