import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WholesaleCartItem {
  id: string; // productId + variant
  productId: string;
  name: string;
  variant: 'Case 12x500ml' | 'Case 6x750ml' | 'Keg 20L';
  price: number;
  quantity: number;
  color: string;
}

interface WholesaleCartState {
  items: WholesaleCartItem[];
  addItem: (item: WholesaleCartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useWholesaleCartStore = create<WholesaleCartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
            ),
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },
      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      updateQuantity: (id, delta) => {
        set({
          items: get().items
            .map((i) => (i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i))
            .filter((i) => i.quantity > 0),
        });
      },
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: 'te-wholesale-cart' }
  )
);
