'use client';

import { useCartStore } from '@/lib/store/cartStore';
import Link from 'next/link';
import Image from 'next/image';
import { CreditCard, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, total } = useCartStore();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = total();
  const shipping = 0; // Standard TECH VAULT protocol
  const tax = +(subtotal * 0.08).toFixed(2);
  const grand = +(subtotal + shipping + tax).toFixed(2);

  if (!mounted) {
    return <div className="min-h-screen bg-white" />;
  }

  if (items.length === 0) return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20 pb-40">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-32 h-32 bg-gray-50 flex items-center justify-center mb-10 rounded-[2.5rem] border border-gray-100 shadow-sm"
      >
        <ShoppingBag size={48} className="text-gray-200" />
      </motion.div>
      <div className="space-y-4 mb-12 max-w-sm">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Your Bag <br /> is Empty</h1>
        <p className="text-gray-500 font-medium leading-relaxed">
          Looks like you haven't requisitioned any assets. Explore the vault to find your next acquisition.
        </p>
      </div>
      <Link href="/products">
        <Button size="xl" className="px-12">
          Discover Products
          <ArrowRight className="ml-2" size={20} />
        </Button>
      </Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
           <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 italic">Shopping <span className="text-gray-200">Bag</span></h1>
           <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">
             {items.length} Asset{items.length > 1 ? 's' : ''} in your acquisition manifest
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-8 space-y-12">
            <AnimatePresence mode='popLayout'>
              {items.map((item, index) => (
                <motion.div 
                  key={item.product.id} 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col sm:flex-row gap-10 pb-12 border-b border-gray-100 group"
                >
                  <div className="relative w-full sm:w-56 aspect-square bg-gray-50 rounded-[2.5rem] overflow-hidden p-8 border border-gray-100 group-hover:scale-105 transition-transform duration-700">
                    <Image 
                      src={item.product.image} 
                      alt={item.product.name} 
                      fill 
                      className="object-contain" 
                      sizes="(max-width: 640px) 100vw, 224px" 
                    />
                  </div>
                  <div className="flex-1 flex flex-col pt-2">
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-600">
                           {item.product.category || 'Premium Asset'}
                        </p>
                        <h3 className="text-2xl font-black uppercase tracking-tight leading-none group-hover:underline">
                          {item.product.name}
                        </h3>
                      </div>
                      <p className="text-2xl font-black tracking-tighter">${(item.product?.price || 0).toFixed(2)}</p>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-8">
                       <div className="px-4 py-2 bg-gray-50 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 border border-gray-100">
                          {item.selectedSize ? `Size: ${item.selectedSize}` : 'Custom Size'}
                       </div>
                       <div className="px-4 py-2 bg-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-200">
                          Qty: {item.quantity}
                       </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-1 bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item.product.id, -1)} 
                          className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-[11px] font-black">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, 1)} 
                          className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.product.id)} 
                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-300 hover:text-red-500 transition-colors"
                      >
                         <Trash2 size={16} />
                         <span>Purge Asset</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Acquisition Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
             <div className="bg-black text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 blur-[80px] rounded-full" />
                
                <h2 className="text-2xl font-black uppercase tracking-tight mb-12 italic">Order Summary</h2>
                
                <div className="space-y-8 mb-16">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Protocol Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Shipping Handling</span>
                    <span className="p-1 px-3 bg-white/10 rounded-lg text-white">FREE</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Estimated Tax</span>
                    <span className="text-white">${tax}</span>
                  </div>

                  <div className="pt-10 border-t border-white/10 flex justify-between items-end">
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Total Acquisition</p>
                       <p className="text-5xl font-black tracking-tighter tabular-nums">${grand.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button size="xl" className="w-full bg-white text-black hover:bg-gray-100">
                    Secure Checkout
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>

                <div className="mt-12 flex items-center justify-center gap-6 text-white/20">
                   <div className="flex flex-col items-center gap-2">
                      <ShieldCheck size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Secure</span>
                   </div>
                   <div className="w-px h-6 bg-white/10" />
                   <div className="flex flex-col items-center gap-2">
                      <Truck size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Global</span>
                   </div>
                   <div className="w-px h-6 bg-white/10" />
                   <div className="flex flex-col items-center gap-2">
                      <CreditCard size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Encrypted</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Fixed missing icon in imports
// import { CreditCard } from 'lucide-react'; 
