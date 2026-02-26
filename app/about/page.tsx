'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="relative pt-32 pb-24 px-6 bg-black text-center overflow-hidden">
        {/* Premium Tech Background */}
        <img 
          src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=2000" 
          alt="Engineered Hardware" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-70"
        />
        
        <div className="relative z-10 space-y-6 animate-tv-fade">
          <p className="subheadline-tv text-gray-500">THE MANIFESTO</p>
          <h1 className="headline-tv text-6xl text-white leading-[0.85] tracking-[-0.04em]">
            ENGINEERED FOR<br />THE FUTURE.
          </h1>
          <div className="w-12 h-1 bg-white mx-auto mt-8" />
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-10 max-w-2xl mx-auto text-center space-y-12">
        <h2 className="headline-tv text-3xl">OUR PHILOSOPHY</h2>
        <p className="text-gray-500 font-medium text-lg leading-relaxed">
          WE BELIEVE THAT HARDWARE SHOULD BE AN EXTENSION OF ONE'S AMBITION. TECH VAULT WAS BORN FROM THE DESIRE TO MERGE RAW INDUSTRIAL DESIGN WITH HIGH-PERFORMANCE TECHNOLOGY.
        </p>
        <p className="text-gray-400 text-sm leading-loose">
          EVERY DEVICE IN OUR COLLECTION IS AUTHENTICATED. WE DON'T JUST SELL HARDWARE; WE PROVIDE THE TOOLS FOR YOU TO SECURE YOUR CONNECTIVITY.
        </p>
      </section>

      {/* Values */}
      <section className="py-24 bg-black text-white px-10 space-y-16">
        <div className="grid grid-cols-1 gap-12">
          {[
            { title: 'MINIMALISM', desc: 'STRIPPING AWAY THE NOISE TO REVEAL PURE INNOVATION.' },
            { title: 'PRECISION', desc: 'OBSESSIVE ATTENTION TO EVERY PIXEL AND COMPONENT.' },
            { title: 'NETWORK',   desc: 'A REPOSITORY FOR THE VISIONARIES AND EARLY ADOPTERS.' },
          ].map((v) => (
            <div key={v.title} className="space-y-4 border-l-2 border-neutral-800 pl-8">
              <h3 className="headline-tv text-2xl tracking-widest">{v.title}</h3>
              <p className="text-gray-500 text-xs font-bold leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-10 text-center space-y-8">
        <h2 className="headline-tv text-4xl">JOIN THE NETWORK.</h2>
        <Link href="/products" className="btn-tv-dark !px-12 inline-block bg-black text-white">
          BROWSE VAULT
        </Link>
      </section>
    </div>
  );
}
