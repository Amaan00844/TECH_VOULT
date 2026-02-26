'use client';

import Link from 'next/link';
import { FaChevronRight, FaBox, FaTruck, FaCheckCircle, FaQrcode } from 'react-icons/fa';

const statusSteps = [
  { label: 'PREPARING', sub: 'YOUR DEVICE IS BEING AUTHENTICATED', icon: FaBox, done: true },
  { label: 'DISPATCHED', sub: 'DEPARTED FROM NEUTRAL ZONE', icon: FaTruck, done: true, active: true },
  { label: 'IN TRANSIT', sub: 'EN ROUTE TO YOUR VAULT', icon: FaTruck, done: false },
  { label: 'ARRIVED', sub: 'SECURE DELIVERY COMPLETE', icon: FaCheckCircle, done: false },
];

export default function TrackOrderPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-12 px-6 bg-black">
        <div className="relative z-10 space-y-2 animate-tv-fade">
          <p className="subheadline-tv text-gray-500">SHIPMENT TRACKING</p>
          <h1 className="headline-tv text-4xl text-white tracking-tight">LOGISTICS</h1>
          <p className="text-[10px] font-black tracking-widest text-neutral-500 uppercase">ORDER #VAULT-92834</p>
        </div>
      </section>

      <div className="px-6 py-12 space-y-16">
        
        {/* VAULT PASS / QR CARD */}
        <section className="bg-neutral-50 rounded-[2.5rem] p-8 border border-neutral-100 flex flex-col items-center text-center space-y-6">
          <div className="w-48 h-48 bg-white p-4 border-2 border-dashed border-neutral-200 rounded-3xl flex items-center justify-center">
            <FaQrcode size={100} className="text-black opacity-80" />
          </div>
          <div className="space-y-1">
            <h3 className="headline-tv text-xl">VAULT PASS</h3>
            <p className="text-[9px] font-black tracking-widest text-gray-400 uppercase">SCAN FOR SECURE ACCESS</p>
          </div>
        </section>

        {/* Timeline */}
        <section className="space-y-10">
          <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">STATUS TIMELINE</p>
          
          <div className="space-y-8 relative">
            {/* Thread line */}
            <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-neutral-100" />
            
            {statusSteps.map((step, i) => (
              <div key={step.label} className="flex gap-6 relative group">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center z-10 transition-colors ${step.done ? 'bg-black text-white' : 'bg-neutral-50 text-gray-300'}`}>
                  <step.icon size={18} />
                </div>
                <div className="flex-1 space-y-1 pt-1">
                  <h4 className={`headline-tv text-sm ${step.active ? 'text-black' : step.done ? 'text-gray-500' : 'text-gray-300'}`}>
                    {step.label} {step.active && <span className="inline-block w-1.5 h-1.5 bg-black rounded-full ml-2 animate-pulse" />}
                  </h4>
                  <p className="text-[9px] font-bold text-gray-400 tracking-wide uppercase">{step.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Actions */}
        <section className="pt-10 border-t border-neutral-100">
          <Link href="/" className="btn-tv-dark bg-black text-white w-full">
            RETURN TO CATALOG
          </Link>
        </section>

      </div>
    </div>
  );
}
