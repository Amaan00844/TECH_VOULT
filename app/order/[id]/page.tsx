"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import apiClient from '@/lib/api/client';
import { motion } from 'framer-motion';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowLeft,
  QrCode,
  MapPin,
  Calendar,
  Zap,
  Cpu,
  CreditCard,
  LayoutGrid
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);
    
    try {
      setProcessingStep('Encrypting');
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setProcessingStep('Validating');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProcessingStep('Authorizing');
      await new Promise(resolve => setTimeout(resolve, 1200));

      setProcessingStep('Finalizing');
      
      // Update to Paid
      const { data: paidOrder } = await apiClient.put(`/orders/${id}/pay`, {
        id: 'PAY-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        status: 'COMPLETED'
      });
      
      setOrder(paidOrder);
      await new Promise(resolve => setTimeout(resolve, 500));

      setProcessingStep('Shipping');
      const { data: deliveredOrder } = await apiClient.put(`/orders/${id}/deliver`);
      setOrder(deliveredOrder);
      
    } catch (err: any) {
      console.error('Payment failed:', err);
      setError(err.response?.data?.message || 'Payment processing failed');
    } finally {
      setIsProcessing(false);
      setProcessingStep('');
    }
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await apiClient.get(`/orders/${id}`);
        setOrder(data);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.message || 'Order protocol mismatch');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchOrder();
  }, [id]);

  if (loading) {
     return (
        <div className="min-h-screen bg-white flex items-center justify-center pt-20">
           <div className="w-12 h-12 border-4 border-gray-100 border-t-black rounded-full animate-spin" />
        </div>
     );
  }

  if (error || !order) {
     return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 pt-20">
           <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
             {error || "Order Not Found"}
           </h2>
           <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-8">
             ERROR_PROTOCOL_VOID_{id?.toString().toUpperCase()}
           </p>
           <Link href="/products">
              <Button variant="secondary" size="lg">Return to Products</Button>
           </Link>
        </div>
     );
  }

  const steps = [
    { name: 'Order Placed', icon: Clock, completed: true, active: false },
    { name: 'Payment Received', icon: CreditCard, completed: order.isPaid, active: !order.isPaid },
    { name: 'Processing', icon: Cpu, completed: order.isDelivered, active: order.isPaid && !order.isDelivered },
    { name: 'Shipped', icon: Truck, completed: order.isDelivered, active: false },
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6">
        <Link href="/orders" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors mb-12 group">
           <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
           Back to Order History
        </Link>

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
           <div className="space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-gray-400">
                 <Package size={14} />
                 <span>Shipment Status</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-none">
                 TRACK <br /> 
                 <span className="text-gray-300 italic">ORDER</span>
              </h1>
              <p className="text-sm font-medium text-gray-400 font-mono tracking-tight">
                 Order Ref: #{order._id.toUpperCase()}
              </p>
           </div>
           
           <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex items-center gap-8 shadow-sm">
              <div className="space-y-1">
                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Tracking Code</p>
                 <p className="text-2xl font-black tabular-nums tracking-tighter">
                   PV-{order._id.slice(-8).toUpperCase()}
                 </p>
              </div>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm">
                 <QrCode size={30} className="text-black" />
              </div>
           </div>
        </div>

        {/* Tracking Progress */}
        <div className="bg-gray-50 rounded-[3rem] p-12 lg:p-20 mb-20 border border-gray-100 shadow-sm">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                    <div className={`w-20 h-20 rounded-[1.75rem] flex items-center justify-center transition-all duration-500 relative z-10 border-2 ${
                      step.completed ? 'bg-black text-white border-black shadow-lg' : 
                      step.active ? 'bg-white text-black border-black border-dashed animate-pulse' : 
                      'bg-white text-gray-200 border-gray-100'
                    }`}>
                      <step.icon size={28} />
                    </div>
                    <div>
                      <h3 className={`text-[12px] font-black uppercase tracking-widest mb-1 ${step.completed || step.active ? 'text-black' : 'text-gray-300'}`}>
                        {step.name}
                      </h3>
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${step.completed ? 'text-gray-400' : step.active ? 'text-black' : 'text-gray-200'}`}>
                         {step.completed ? 'Completed' : step.active ? 'In Progress' : 'Pending'}
                      </span>
                    </div>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-[80px] w-[calc(100%-80px)] h-[2px] bg-gray-100">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: step.completed ? '100%' : '0%' }}
                          transition={{ duration: 1.5, ease: "easeInOut" }}
                          className="h-full bg-black" 
                       />
                    </div>
                  )}
                </div>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
           <div className="lg:col-span-8 space-y-12">
             <div className="flex items-center gap-4 border-b border-gray-100 pb-8">
                <LayoutGrid size={24} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">Purchase Manifest</h2>
             </div>
                 
             <div className="space-y-12">
                {(order.items || []).map((item: any) => (
                  <div key={item._id} className="flex flex-col md:flex-row items-center gap-10 group/item">
                    <div className="relative w-44 h-44 rounded-[2rem] overflow-hidden bg-gray-50 p-8 border border-gray-100 group-hover/item:scale-105 transition-transform duration-500 shadow-sm">
                       <img 
                         src={item.design?.previewImage || item.product?.images?.[0]?.url || item.product?.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'} 
                         alt="" 
                         className="w-full h-full object-contain" 
                       />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                       <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Premium Collection</span>
                       </div>
                       <h4 className="text-2xl font-black uppercase tracking-tight mb-4">{item.product?.name || 'Asset Bundle'}</h4>
                       <div className="flex items-center justify-center md:justify-start gap-6">
                          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Qty: <span className="text-black ml-1">{item.quantity}</span></div>
                          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Unit: <span className="text-black ml-1">${(item.price || 0).toFixed(2)}</span></div>
                       </div>
                    </div>
                    <p className="text-4xl font-black tracking-tighter tabular-nums">${((item.price || 0) * (item.quantity || 0)).toFixed(2)}</p>
                  </div>
                ))}
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
                <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 space-y-6">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm">
                         <MapPin size={20} className="text-black" />
                     </div>
                     <h3 className="text-xl font-bold uppercase tracking-tight">Delivery Address</h3>
                   </div>
                   <p className="text-xs font-medium text-gray-500 leading-relaxed uppercase tracking-widest">
                       {order.shippingAddress?.address}<br />
                       {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}<br />
                       {order.shippingAddress?.country}
                   </p>
                </div>

                <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 space-y-6">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm">
                         <Calendar size={20} className="text-black" />
                     </div>
                     <h3 className="text-xl font-bold uppercase tracking-tight">Order Timeline</h3>
                   </div>
                   <p className="text-xs font-medium text-gray-500 leading-relaxed uppercase tracking-widest">
                       Placed on {new Date(order.createdAt).toLocaleDateString()}
                   </p>
                </div>
             </div>
           </div>

           <div className="lg:col-span-4">
              <div className="bg-black text-white p-12 lg:p-14 rounded-[3rem] shadow-2xl sticky top-32 overflow-hidden">
                 <h2 className="text-2xl font-black uppercase tracking-tighter mb-12 italic">Summary</h2>
                 
                 <div className="space-y-8 mb-16 text-[11px] font-black uppercase tracking-widest text-gray-400">
                    <div className="flex justify-between items-center hover:text-white transition-colors">
                       <span>Subtotal</span>
                       <span className="text-white">${order.itemsPrice?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div className="flex justify-between items-center hover:text-white transition-colors">
                       <span>Processing & Tax</span>
                       <span className="text-white">${order.taxPrice?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-300">
                       <span>Shipping Cost</span>
                       <span>FREE</span>
                    </div>
                    <div className="pt-10 border-t border-white/10 flex justify-between items-end">
                       <div>
                          <p className="text-gray-400 text-[10px] mb-1">Total Payment</p>
                          <p className="text-4xl font-black tracking-tighter tabular-nums">${(order.totalPrice || 0).toFixed(2)}</p>
                       </div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    {!order.isPaid ? (
                       <div className="space-y-6">
                          <Button 
                             onClick={handlePayment}
                             isLoading={isProcessing}
                             variant="primary"
                             className="w-full text-black"
                          >
                             Establish Payment
                          </Button>
                       </div>
                    ) : order.isDelivered ? (
                       <motion.div 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-8 bg-green-500/10 rounded-[2rem] border border-green-500/20 text-center space-y-4"
                       >
                          <CheckCircle2 size={32} className="text-green-500 mx-auto" />
                          <div>
                             <p className="text-sm font-black uppercase tracking-tighter text-green-400">Shipment Confirmed</p>
                          </div>
                       </motion.div>
                    ) : (
                       <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 flex flex-col items-center gap-4 text-center">
                          <p className="text-[10px] font-black uppercase tracking-widest text-green-400">
                             Payment Verified
                          </p>
                          <CheckCircle2 size={24} className="text-green-400" />
                       </div>
                    )}
                 </div>

                 <div className="mt-12 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-600">
                    <ShieldCheck size={16} />
                    <span>Secure Protocol</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
