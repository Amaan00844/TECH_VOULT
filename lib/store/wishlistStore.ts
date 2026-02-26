'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/data/products';

interface WishlistStore {
  items: Product[];
  toggle: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) =>
        set(s => ({
          items: s.items.find(i => i.id === product.id)
            ? s.items.filter(i => i.id !== product.id)
            : [...s.items, product],
        })),
      isWishlisted: (id) => !!get().items.find(i => i.id === id),
    }),
    { name: 'luxe-wishlist' }
  )
);
