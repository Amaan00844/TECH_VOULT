'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Truck, 
  MapPin, 
  Mail, 
  Smartphone,
  AlertTriangle
} from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { useAuthStore } from '@/lib/store/authStore';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import apiClient from '@/lib/api/client';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const [step, setStep] = useState<'details' | 'payment' | 'success' | 'processing' | 'error'>('details');
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [formData, setFormData] = useState({
    street: '',
    city: '',
    zip: '',
    country: 'United States',
    phone: '',
    discountCode: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = total();
  const tax = +(subtotal * 0.08).toFixed(2);
  const grand = +(subtotal + tax).toFixed(2);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login?redirect=/checkout');
    }
  }, [isAuthenticated, router]);

  if (!mounted) return null;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.street.trim()) newErrors.street = 'Transit address required';
    if (!formData.city.trim()) newErrors.city = 'City center required';
    if (!formData.zip.trim()) newErrors.zip = 'Zone code required';
    if (!formData.phone.trim()) newErrors.phone = 'Comm channel required';
    if (!formData.cardNumber.trim() || formData.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Valid 16-digit card required';
    }
    if (!formData.expiry.trim() || !/^\d{2}\/\d{2}$/.test(formData.expiry)) {
      newErrors.expiry = 'MM/YY format required';
    }
    if (!formData.cvc.trim() || formData.cvc.length < 3) {
      newErrors.cvc = 'Valid CVC required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAcquire = async () => {
    if (!validateForm()) {
      setErrorMessage('VALIDATION_FAILURE: Please verify all protocols.');
      return;
    }
    setStep('processing');
    
    try {
      const { data } = await apiClient.post('/orders', {
        orderItems: items.map(item => ({
          product: item.product.id || (item.product as any)._id,
          quantity: item.quantity,
          price: item.product.price || item.product.basePrice || 0
        })),
        shippingAddress: formData,
        paymentMethod: 'Credit Card',
        itemsPrice: subtotal,
        shippingPrice: 0,
        taxPrice: tax,
        totalPrice: grand
      });

      setStep('success');
      clearCart();
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'TRANSACTION_PROTOCOL_ERROR');
      setStep('error');
    }
  };

  if (step === 'processing') {
    return (
      <div className="bg-white min-h-screen flex flex-col items-center justify-center text-center p-6 space-y-12 animate-tv-fade">
        <div className="relative w-24 h-24">
           <div className="absolute inset-0 border-4 border-gray-100 rounded-full" />
           <div className="absolute inset-0 border-4 border-black border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">Securing <br /> <span className="text-gray-200">Transmission</span></h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 animate-pulse">Establishing Locked Protocol V2...</p>
        </div>
      </div>
    );
  }

  if (step === 'error') {
    return (
      <div className="bg-white min-h-screen flex flex-col items-center justify-center text-center p-6 space-y-12 animate-tv-fade">
        <div className="w-24 h-24 bg-red-50 rounded-[2rem] flex items-center justify-center text-red-500 border border-red-100 italic">
           <AlertTriangle size={48} />
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">PROTOCOL <br /> <span className="text-red-500">VOID</span></h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest max-w-sm mx-auto">{errorMessage}</p>
        </div>
        <Button onClick={() => setStep('details')} className="px-12 bg-black text-white">
          Retry Sequence
        </Button>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="bg-white min-h-screen flex flex-col items-center justify-center text-center p-6 space-y-12 animate-tv-fade relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 grayscale pointer-events-none">
           <Image 
             src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2000&auto=format&fit=crop" 
             alt="Success BG" fill className="object-cover" 
           />
        </div>
        
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="relative z-10 w-32 h-32 bg-black rounded-full flex items-center justify-center shadow-2xl shadow-black/20"
        >
          <CheckCircle2 className="text-white" size={64} />
        </motion.div>
        
        <div className="space-y-4 relative z-10">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">ASSET <br /> <span className="text-gray-200">SECURED.</span></h1>
          <p className="text-lg text-gray-500 font-medium max-w-md mx-auto">Your requisition has been processed. Transmission manifests are now available in your terminal.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 relative z-10">
           <Link href="/orders">
              <Button size="xl" className="px-12">Track Transmission</Button>
           </Link>
           <Link href="/">
              <Button variant="ghost" size="xl" className="underline underline-offset-8">Return to Hub</Button>
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
           <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 italic">CHECK <br /> <span className="text-gray-200">OUT</span></h1>
           <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">
             Establishing Link with Operative {user?.firstName?.toUpperCase()} {user?.lastName?.toUpperCase()}
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
           <div className="lg:col-span-8 space-y-16">
              {/* Delivery Protocol */}
              <div className="space-y-10">
                 <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
                    <Truck size={24} className="text-blue-600" />
                    <h2 className="text-3xl font-black uppercase tracking-tighter">Delivery Protocol</h2>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-10">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Transit Address</label>
                          <div className="relative">
                             <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                             <input 
                               type="text" 
                               placeholder="STREET ADDRESS" 
                               className="w-full h-16 bg-gray-50 border border-gray-100 rounded-2xl px-12 text-sm font-black uppercase tracking-widest outline-none focus:bg-white focus:border-black transition-all"
                               value={formData.street}
                               onChange={(e) => setFormData({...formData, street: e.target.value})}
                             />
                             {errors.street && <p className="text-[10px] text-red-500 font-bold mt-2 ml-1 uppercase">{errors.street}</p>}
                          </div>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-4">
                             <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">City Center</label>
                             <input 
                               type="text" 
                               placeholder="CITY" 
                               className={cn(
                                 "w-full h-16 bg-gray-50 border rounded-2xl px-6 text-sm font-black uppercase tracking-widest outline-none focus:bg-white focus:border-black transition-all",
                                 errors.city ? "border-red-500/50" : "border-gray-100"
                               )}
                               value={formData.city}
                               onChange={(e) => setFormData({...formData, city: e.target.value})}
                             />
                             {errors.city && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.city}</p>}
                          </div>
                          <div className="space-y-4">
                             <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Zone Code</label>
                             <input 
                               type="text" 
                               placeholder="ZIP" 
                               className={cn(
                                 "w-full h-16 bg-gray-50 border rounded-2xl px-6 text-sm font-black uppercase tracking-widest outline-none focus:bg-white focus:border-black transition-all",
                                 errors.zip ? "border-red-500/50" : "border-gray-100"
                               )}
                               value={formData.zip}
                               onChange={(e) => setFormData({...formData, zip: e.target.value})}
                             />
                             {errors.zip && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.zip}</p>}
                          </div>
                       </div>
                    </div>

                    <div className="space-y-10">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Comm Channel</label>
                          <div className="relative">
                             <Smartphone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                             <input 
                               type="tel" 
                               placeholder="PHONE" 
                               className="w-full h-16 bg-gray-50 border border-gray-100 rounded-2xl px-12 text-sm font-black uppercase tracking-widest outline-none focus:bg-white focus:border-black transition-all"
                               value={formData.phone}
                               onChange={(e) => setFormData({...formData, phone: e.target.value})}
                             />
                             {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-2 ml-1 uppercase">{errors.phone}</p>}
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Secure Payment Terminal */}
              <div className="space-y-10">
                 <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
                    <CreditCard size={24} className="text-emerald-500" />
                    <h2 className="text-3xl font-black uppercase tracking-tighter">Secure Payment</h2>
                 </div>

                 <div className="bg-black text-white p-12 rounded-[3.5rem] space-y-12 shadow-2xl relative overflow-hidden italic">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
                    
                    <div className="flex items-center justify-between relative z-10">
                       <span className="text-[10px] font-black uppercase tracking-[0.4em]">Encrypted Channel V2</span>
                       <ShieldCheck className="text-emerald-500" size={24} />
                    </div>

                        <div className="space-y-8 relative z-10">
                           <div className="space-y-4">
                              <label className="text-[9px] font-black uppercase tracking-widest text-gray-500 ml-1">Asset Card Number</label>
                              <div className="relative">
                                 <input 
                                   type="text" 
                                   placeholder="XXXX XXXX XXXX XXXX" 
                                   className={cn(
                                     "w-full h-20 bg-white/5 border rounded-[2rem] px-8 text-xl font-black tracking-[0.2em] outline-none transition-all placeholder:text-white/10",
                                     errors.cardNumber ? "border-red-500/50" : "border-white/10 focus:border-emerald-500/50"
                                   )}
                                   value={formData.cardNumber}
                                   onChange={(e) => setFormData({...formData, cardNumber: e.target.value.replace(/\D/g, '').substring(0, 16)})}
                                   autoComplete="cc-number"
                                 />
                                 <CreditCard className="absolute right-8 top-1/2 -translate-y-1/2 text-white/20" size={24} />
                                 {errors.cardNumber && <p className="text-[9px] text-red-500 font-bold mt-2 ml-4 uppercase tracking-widest">{errors.cardNumber}</p>}
                              </div>
                           </div>

                           <div className="grid grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <label className="text-[9px] font-black uppercase tracking-widest text-gray-500 ml-1">Expiry</label>
                                 <input 
                                   type="text" 
                                   placeholder="MM/YY" 
                                   className={cn(
                                     "w-full h-16 bg-white/5 border rounded-2xl px-6 text-sm font-black tracking-widest outline-none transition-all placeholder:text-white/10",
                                     errors.expiry ? "border-red-500/50" : "border-white/10 focus:border-emerald-500/50"
                                   )}
                                   value={formData.expiry}
                                   onChange={(e) => {
                                     let val = e.target.value.replace(/\D/g, '');
                                     if (val.length > 2) val = val.substring(0, 2) + '/' + val.substring(2, 4);
                                     setFormData({...formData, expiry: val.substring(0, 5)});
                                   }}
                                   autoComplete="cc-exp"
                                 />
                                 {errors.expiry && <p className="text-[9px] text-red-500 font-bold mt-1 ml-2 uppercase tracking-widest">{errors.expiry}</p>}
                              </div>
                              <div className="space-y-4">
                                 <label className="text-[9px] font-black uppercase tracking-widest text-gray-500 ml-1">CVC</label>
                                 <input 
                                   type="text" 
                                   placeholder="***" 
                                   className={cn(
                                     "w-full h-16 bg-white/5 border rounded-2xl px-6 text-sm font-black tracking-widest outline-none transition-all placeholder:text-white/10",
                                     errors.cvc ? "border-red-500/50" : "border-white/10 focus:border-emerald-500/50"
                                   )}
                                   value={formData.cvc}
                                   onChange={(e) => setFormData({...formData, cvc: e.target.value.replace(/\D/g, '').substring(0, 4)})}
                                   autoComplete="cc-csc"
                                 />
                                 {errors.cvc && <p className="text-[9px] text-red-500 font-bold mt-1 ml-2 uppercase tracking-widest">{errors.cvc}</p>}
                              </div>
                           </div>
                        </div>
                 </div>
              </div>
           </div>

           {/* Sticky Manifest Summary */}
           <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit bg-gray-50 border border-gray-100 p-12 rounded-[4rem] space-y-12 shadow-sm">
              <div className="space-y-2">
                 <h3 className="text-4xl font-black uppercase tracking-tighter italic italic">Order <span className="text-gray-300">Total</span></h3>
                 <p className="text-[9px] font-black tracking-[0.4em] text-gray-400">MANIFEST VALIDATION</p>
              </div>

              <div className="space-y-6">
                 {items.map(item => (
                   <div key={item.product.id} className="flex gap-4 items-center">
                      <div className="relative w-16 h-16 bg-white rounded-2xl p-2 border border-gray-100 flex-shrink-0">
                         <img src={item.product.image} alt={item.product.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                         <p className="text-[10px] font-black uppercase truncate tracking-tight">{item.product.name}</p>
                         <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest italic">{item.quantity} Unit(s)</p>
                      </div>
                       <p className="font-black text-sm tabular-nums">${(item.product?.price || item.product?.basePrice || 0).toFixed(2)}</p>
                   </div>
                 ))}
              </div>

              <div className="space-y-4 pt-10 border-t border-gray-200">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <span>Subtotal</span>
                  <span>${(subtotal || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <span>Shipment Protocol</span>
                  <span className="text-emerald-500 italic">ENABLED / FREE</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <span>Estimated Tax</span>
                  <span>${tax}</span>
                </div>
                <div className="pt-8 flex justify-between items-end">
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 italic">Total Requisition</p>
                      <p className="text-4xl font-black tracking-tighter tabular-nums">${(grand || 0).toFixed(2)}</p>
                   </div>
                </div>
              </div>

              <Button 
                onClick={handleAcquire}
                size="xl" 
                className="w-full h-20 shadow-xl shadow-black/10"
              >
                Authorize Transaction
                <ChevronRight size={20} className="ml-2" />
              </Button>

              <div className="flex items-center justify-center gap-4 text-[9px] font-black uppercase tracking-[0.2em] text-gray-300">
                 <Lock size={12} />
                 <span>Military Grade AES-256 Encryption</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

// Fixed missing icon in imports
// import { Smartphone } from 'lucide-react'; 
