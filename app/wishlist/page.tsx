'use client';

import { useWishlistStore } from '@/lib/store/wishlistStore';
import { useCartStore } from '@/lib/store/cartStore';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const { items, toggle } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-white" />;

  if (items.length === 0) return (
    <div className="bg-white min-h-[90vh] flex flex-col items-center justify-center px-6 text-center animate-tv-fade">
      <div className="w-24 h-24 bg-neutral-50 flex items-center justify-center mb-8 border border-neutral-100 rounded-3xl">
        <FaHeart size={32} className="text-black" />
      </div>
      <div className="space-y-2 mb-10">
        <p className="subheadline-tv text-gray-400">ARCHIVE EMPTY</p>
        <h1 className="headline-tv text-4xl">NO SAVED MODELS</h1>
        <p className="text-xs font-bold text-gray-400 max-w-[200px] mx-auto leading-relaxed mt-4">
          YOUR TECH SELECTION IS CURRENTLY VOID.
        </p>
      </div>
      <Link href="/products" className="btn-tv-dark !px-12">
        EXPLORE COLLECTION
      </Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-12 px-6 bg-black">
        <div className="relative z-10 space-y-2 animate-tv-fade">
          <p className="subheadline-tv text-gray-500">SAVED REPOSITORY</p>
          <h1 className="headline-tv text-5xl text-white tracking-tight">WISHLIST</h1>
          <p className="text-[10px] font-black tracking-widest text-neutral-500">
            {items.length} TECH MODELS
          </p>
        </div>
      </section>

      <div className="px-6 py-10 pb-32">
        <div className="grid grid-cols-2 gap-4">
          {items.map(p => (
            <div key={p.id} className="group border border-neutral-100 rounded-3xl overflow-hidden animate-tv-fade">
              <div className="relative aspect-[3/4] bg-neutral-50 overflow-hidden">
                <Link href={`/products/${p.id}`}>
                  <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="200px" />
                </Link>
                <button onClick={() => toggle(p)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center border border-neutral-100">
                  <Trash2 size={12} className="text-red-500" />
                </button>
              </div>
              <div className="p-4 space-y-1">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">{p.brand}</p>
                <h3 className="headline-tv text-[11px] truncate leading-tight">{p.name}</h3>
                <p className="headline-tv text-[12px] pt-1">${((p as any).price || (p as any).basePrice || 0).toFixed(2)}</p>
                <button
                  onClick={() => addItem(p)}
                  className="w-full mt-3 py-2.5 rounded-full bg-black text-white text-[9px] font-black tracking-widest uppercase hover:bg-neutral-800 transition-colors"
                >
                  ADD TO VAULT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
