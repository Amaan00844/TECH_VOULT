"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Zap, TrendingUp, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center pt-20">
        <div className="absolute inset-x-0 inset-y-0 overflow-hidden bg-black z-0">
          <Image
            src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=2000"
            alt="Industrial Tech Hero"
            fill
            className="object-cover opacity-70 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">PREMIUM DEVICE VAULT</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black leading-[0.85] tracking-tighter uppercase">
              THE FUTURE<br />
              <span className="text-gray-400">OF CONNECTIVITY.</span>
            </h1>

            <p className="max-w-md mx-auto text-sm md:text-base text-gray-400 font-medium tracking-wide uppercase">
              The most prestigious selection of mobile devices and high-end hardware. Authenticated.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
              <Link href="/products">
                <Button size="xl" className="w-full sm:w-auto bg-white text-black hover:bg-gray-200">
                  EXPLORE DEVICES
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="xl" className="w-full sm:w-auto !border-gray-600 !text-gray-400 hover:!bg-white hover:!text-black">
                  OUR MANIFESTO
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-10 animate-bounce text-white/30">
          <ArrowRight className="rotate-90" size={24} />
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="text-center mb-20 space-y-4">
           <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em]">SYSTEMS_COLLECTIONS</div>
           <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
             SHOP BY <span className="text-gray-300">DEVICE.</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
           <Link href="/products?category=Apparel" className="group relative aspect-video rounded-3xl overflow-hidden bg-gray-100 italic">
              <Image 
                src="https://images.unsplash.com/photo-1546433158-69aa6400c6d3?q=80&w=2000&auto=format&fit=crop" 
                alt="Tech Essentials"
                fill
                className="object-cover grayscale opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
                 <h3 className="text-5xl font-black uppercase italic tracking-tighter mb-4">ESSENTIALS</h3>
                 <span className="text-[10px] font-black uppercase tracking-widest border border-white/40 px-6 py-2 rounded-full">Explore Terminal</span>
              </div>
           </Link>

           <Link href="/products?category=Accessories" className="group relative aspect-video rounded-3xl overflow-hidden bg-gray-100 italic">
              <Image 
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2000&auto=format&fit=crop" 
                alt="Tactical Hardware"
                fill
                className="object-cover grayscale opacity-60 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
                 <h3 className="text-5xl font-black uppercase tracking-tighter mb-4">HARDWARE</h3>
                 <span className="text-[10px] font-black uppercase tracking-widest border border-white/40 px-6 py-2 rounded-full">View Matrix</span>
              </div>
           </Link>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-20 bg-gray-50 border-y border-gray-100 overflow-hidden relative">
         <div className="flex whitespace-nowrap animate-marquee">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="flex items-center gap-20 px-10">
                <div className="flex items-center gap-4 text-gray-300">
                   <ShieldCheck size={32} />
                   <span className="text-4xl font-black uppercase tracking-tighter">SECURE PROTOCOL</span>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                   <Zap size={32} />
                   <span className="text-4xl font-black uppercase tracking-tighter">HIGH VELOCITY</span>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                   <TrendingUp size={32} />
                   <span className="text-4xl font-black uppercase tracking-tighter">SYSTEMS SCALE</span>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6 text-center">
         <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="max-w-4xl mx-auto space-y-12"
         >
            <h2 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-none italic">
               READY TO <br /> <span className="text-gray-200">UPGRADE?</span>
            </h2>
            <p className="text-sm text-gray-500 font-bold uppercase tracking-widest max-w-xs mx-auto">
               Join the thousands securing their future through Tech Vault.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <Link href="/products" className="w-full sm:w-auto">
                 <Button size="xl" className="w-full sm:w-auto px-12">EXPLORE CATALOG</Button>
               </Link>
               <Link href="/register" className="w-full sm:w-auto">
                 <Button variant="outline" size="xl" className="w-full sm:w-auto !border-gray-200 uppercase text-[10px] font-black tracking-widest">Enroll Terminal</Button>
               </Link>
            </div>
         </motion.div>
      </section>
    </div>
  );
}
