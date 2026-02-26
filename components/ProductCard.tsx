"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart, Plus, Check } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function ProductCard({ product }: { product: any }) {
  const addItem = useCartStore(s => s.addItem);
  const [added, setAdded] = useState(false);
  const productId = product._id || product.id;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link href={`/products/${productId}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-50 border border-neutral-100 transition-all duration-500 group-hover:border-black group-hover:shadow-2xl group-hover:shadow-black/5">
           <Image
             src={product.image || product.images?.[0]?.url || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'}
             alt={product.name}
             fill
             className="object-cover grayscale opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
             sizes="(max-width: 768px) 50vw, 25vw"
           />
           
           <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
           
           {/* Badges */}
           <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.badge && (
                <span className="px-3 py-1 bg-black text-white text-[8px] font-black uppercase tracking-widest rounded-md">
                  {product.badge}
                </span>
              )}
           </div>

           {/* Quick Action */}
           <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <button 
                onClick={handleAdd}
                className={cn(
                  "w-full h-11 rounded-full font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl",
                  added ? "bg-green-600 text-white" : "bg-black text-white hover:bg-neutral-800"
                )}
              >
                {added ? (
                  <>
                    <Check size={12} />
                    SECURED
                  </>
                ) : (
                  <>
                    <Plus size={12} />
                    ADD TO VAULT
                  </>
                )}
              </button>
           </div>
        </div>

        <div className="mt-4 space-y-1 px-1 text-center">
           <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-400">
              {product.brand || product.category || 'SYSTEM_MODEL'}
           </p>
           <h3 className="text-[13px] font-black uppercase tracking-tight group-hover:text-neutral-500 transition-colors">
              {product.name}
           </h3>
           <p className="text-[14px] font-black tracking-tighter tabular-nums">
             ${(product.price || product.basePrice || 0).toFixed(2)}
           </p>
        </div>
      </Link>
    </motion.div>
  );
}
