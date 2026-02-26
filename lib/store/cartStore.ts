'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: any, size?: string, color?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  total: () => number;
  count: () => number;
}

// Robust ID extractor
const getPid = (p: any) => p._id || p.id;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, size, color) => {
        set(state => {
          const productId = getPid(product);
          const existing = state.items.find(i => getPid(i.product) === productId && i.selectedSize === size);
          
          if (existing) {
            return {
              items: state.items.map(i =>
                getPid(i.product) === productId && i.selectedSize === size
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity: 1, selectedSize: size, selectedColor: color }] };
        });
      },
      removeItem: (productId) => set(s => ({ 
        items: s.items.filter(i => getPid(i.product) !== productId) 
      })),
      updateQuantity: (productId, delta) =>
        set(s => ({
          items: s.items
            .map(i => getPid(i.product) === productId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i)
            .filter(i => i.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + ((i.product as any).price || (i.product as any).basePrice || 0) * (i.quantity || 1), 0),
      count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'tv-cart' } // Updated name for TECH VAULT branding
  )
);

