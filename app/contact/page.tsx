'use client';

import { useState } from 'react';
import { FaTerminal, FaEnvelope, FaMapMarkerAlt, FaShieldAlt } from 'react-icons/fa';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-black min-h-screen flex flex-col items-center justify-center text-center p-6 space-y-8 animate-tv-fade">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
          <FaShieldAlt className="text-black" size={48} />
        </div>
        <div className="space-y-2">
          <p className="subheadline-tv text-gray-500">UPLINK SUCCESSFUL</p>
          <h1 className="headline-tv text-5xl text-white">MESSAGE TRANSMITTED</h1>
        </div>
        <p className="text-gray-400 text-sm max-w-xs mx-auto uppercase tracking-widest">
          OUR OPERATIVES WILL DECRYPT YOUR MESSAGE AND RESPOND VIA SECURE CHANNELS WITHIN 24 CYCLES.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="btn-tv-dark bg-white text-black !px-12"
        >
          NEW TRANSMISSION
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <section className="relative pt-32 pb-12 px-6 bg-black overflow-hidden mb-12">
        <img 
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000" 
          alt="Connectivity Network" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-50"
        />
        <div className="relative z-10 max-w-7xl mx-auto space-y-4 animate-tv-fade">
          <p className="subheadline-tv text-gray-400">COMMUNICATION UPLINK</p>
          <h1 className="headline-tv text-6xl text-white tracking-[-0.04em]">
            CONNECT TO THE VAULT.
          </h1>
        </div>
      </section>

      <div className="pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="flex items-start gap-6 border-l-2 border-neutral-900 pl-8 py-4">
                <div className="w-10 h-10 bg-black flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-white" size={16} />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">SECURE_EMAIL</p>
                  <p className="headline-tv text-lg">UPLINK@TECHVAULT.SYSTEM</p>
                </div>
              </div>

              <div className="flex items-start gap-6 border-l-2 border-neutral-100 pl-8 py-4">
                <div className="w-10 h-10 bg-neutral-100 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-black" size={16} />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">BASE_STATION</p>
                  <p className="headline-tv text-lg text-black">NEUTRAL_ZONE, SECTOR 7G</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-50 p-10 lg:p-16 rounded-[3rem] border border-neutral-100">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 pl-4 uppercase tracking-widest">IDENTITY</label>
                  <input type="text" placeholder="OPERATOR NAME" className="tv-input" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 pl-4 uppercase tracking-widest">RETURN_PORT</label>
                  <input type="email" placeholder="SECURE EMAIL" className="tv-input" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 pl-4 uppercase tracking-widest">TRANSMISSION_CONTENT</label>
                  <textarea 
                    placeholder="ENTER MESSAGE..." 
                    className="tv-input min-h-[150px] py-4 resize-none" 
                    required
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="btn-tv-dark w-full bg-black text-white hover:bg-neutral-800 transition-colors flex items-center justify-center gap-3 py-5 rounded-3xl">
                SUBMIT UPLINK <FaTerminal size={12} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
