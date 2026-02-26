'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import apiClient from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/authStore';
import { 
  Package, 
  ChevronRight, 
  Calendar, 
  CreditCard, 
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/Skeleton';
import Image from 'next/image';

interface OrderItem {
  _id: string;
  product: {
    _id: string;
    name: string;
    images: { url: string }[];
    image?: string;
  } | null;
  design: {
    _id: string;
    previewImage: string;
  } | null;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  createdAt: string;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  status: string;
  items: OrderItem[];
}

export default function OrderHistoryPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await apiClient.get('/orders/myorders');
        setOrders(data);
      } catch (err: any) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40">
        <div className="max-w-5xl mx-auto space-y-8 px-6">
          <Skeleton className="h-16 w-64 mb-12 rounded-2xl" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-8 lg:p-12 border border-gray-100 rounded-[2.5rem] flex flex-col lg:flex-row gap-12">
               <div className="lg:w-1/3 space-y-6">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-12 w-full" />
               </div>
               <div className="flex-1 space-y-6">
                  <Skeleton className="h-4 w-32" />
                  <div className="flex gap-4">
                     <Skeleton className="w-20 h-20 rounded-2xl" />
                     <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-3 w-1/3" />
                     </div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40">
        <div className="max-w-2xl mx-auto text-center px-6">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Package size={40} className="text-gray-400" />
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">No Orders Yet</h1>
          <p className="text-gray-500 mb-12">When you place an order, it will appear here. Start exploring our collection today!</p>
          <Link href="/products">
            <Button variant="secondary" size="lg">
              Explore Products
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-4">Order History</h1>
          <p className="text-gray-500 font-medium">Track your recent orders and manage your account.</p>
        </div>

        <div className="space-y-8">
          {orders.map((order, index) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white border border-gray-100 hover:border-black transition-all rounded-[2.5rem] overflow-hidden p-8 lg:p-12 shadow-sm hover:shadow-xl"
            >
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-100 pb-8 lg:pb-0 lg:pr-12">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-3 h-3 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-amber-500'}`} />
                    <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                      {order.isPaid ? 'Payment Confirmed' : 'Payment Pending'}
                    </span>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Order Number</p>
                      <p className="font-bold text-sm truncate">#{order._id.substring(order._id.length - 12).toUpperCase()}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                        <Calendar size={18} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Date Placed</p>
                        <p className="font-bold text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                        <CreditCard size={18} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Total Amount</p>
                        <p className="font-black text-2xl tracking-tighter">${(order.totalPrice || 0).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 lg:pl-12">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-xl font-bold uppercase tracking-tight">Purchase Manifest</h3>
                     <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                       order.isDelivered ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'
                     }`}>
                       {order.isDelivered ? 'Delivered' : 'Processing'}
                     </div>
                  </div>

                  <div className="space-y-6 mb-10 overflow-hidden">
                    {order.items.slice(0, 3).map((item) => (
                      <div key={item._id} className="flex items-center gap-6">
                         <div className="relative w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden p-3 border border-gray-100 group-hover:scale-105 transition-transform duration-500">
                            <Image 
                              src={item.design?.previewImage || item.product?.images?.[0]?.url || item.product?.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop'} 
                              alt={item.product?.name || 'Asset Bundle'}
                              fill
                              className="object-contain"
                            />
                         </div>
                         <div className="flex-1 min-w-0">
                           <h4 className="text-sm font-black uppercase tracking-tight truncate mb-1">
                             {item.product?.name || 'Authorized Requisition'}
                           </h4>
                           <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">
                             MANIFEST_{item.product?._id?.toString().substring(0,6) || 'N/A'}
                           </p>
                           <p className="text-[10px] text-gray-500 font-medium">
                             Qty: {item.quantity} • ${(item.price || 0).toFixed(2)} ea
                           </p>
                         </div>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-4">
                        + {order.items.length - 3} more items
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href={`/order/${order._id}`} className="flex-1">
                      <Button variant="secondary" className="w-full h-14">
                        View Details
                        <ChevronRight className="ml-2" size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
