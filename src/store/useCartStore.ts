import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ProductSKU, ProductVariant } from '../data/products';
import { triggerHaptic } from '../utils/haptics';

export interface CartItem {
  id: string; // unique ID for product + variant
  name: string;
  packSize: string;
  price: number;
  color: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  orderMode: 'self-checkout' | 'pos-terminal';
  
  // Actions
  addItem: (product: ProductSKU, variant: ProductVariant) => void;
  removeItem: (itemId: string) => void;
  incrementQty: (itemId: string) => void;
  decrementQty: (itemId: string) => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
  
  // Derived
  cartTotal: () => number;
  cartCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      orderMode: 'self-checkout',

      addItem: (product, variant) => {
        triggerHaptic('medium');
        set((state) => {
          const existing = state.items.find(i => i.id === variant.id);
          if (existing) {
            return {
              items: state.items.map(i =>
                i.id === variant.id
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
              isOpen: true,
            };
          }
          return {
            items: [...state.items, { 
              id: variant.id, 
              name: product.name,
              packSize: variant.packSize,
              price: variant.price,
              color: product.color,
              quantity: 1 
            }],
            isOpen: true,
          };
        });
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter(i => i.id !== itemId),
        }));
      },

      incrementQty: (itemId) => {
        set((state) => ({
          items: state.items.map(i =>
            i.id === itemId
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        }));
      },

      decrementQty: (itemId) => {
        set((state) => ({
          items: state.items
            .map(i =>
              i.id === itemId
                ? { ...i, quantity: i.quantity - 1 }
                : i
            )
            .filter(i => i.quantity > 0),
        }));
      },

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      clearCart: () => set({ items: [], isOpen: false }),

      cartTotal: () => {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },

      cartCount: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
    }),
    {
      name: 'te-kombucha-cart',
      partialize: (state) => ({ items: state.items, orderMode: state.orderMode }),
    }
  )
);
