"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import apiClient from '@/lib/api/client';
import { motion } from 'framer-motion';
import { 
  ClipboardList, 
  Search,
  MoreVertical,
  LayoutDashboard,
  Box,
  LogOut
} from 'lucide-react';
import Link from 'next/link';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/admin/login');
      return;
    }
    fetchOrders();
  }, [user, router]);

  const fetchOrders = async () => {
    try {
      const { data } = await apiClient.get('/admin/orders');
      setOrders(data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'All' || 
      (filter === 'Paid' && order.isPaid) || 
      (filter === 'Pending' && !order.isPaid);
    const matchesSearch = order._id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.user?.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-[#020202] text-white flex">
      {/* Sidebar - Consistent with Dashboard */}
      <div className="w-80 border-r border-white/5 p-8 flex flex-col hidden lg:flex">
         <div className="mb-16">
            <span className="text-2xl font-black tracking-tighter cursor-pointer" onClick={() => router.push('/admin/dashboard')}>
               TV<span className="text-white/20">.OS</span>
            </span>
         </div>

         <nav className="flex-1 space-y-2">
            <Link href="/admin/dashboard" className="flex items-center gap-4 p-4 rounded-2xl text-white/40 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:bg-white/[0.02]">
               <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link href="/admin/products" className="flex items-center gap-4 p-4 rounded-2xl text-white/40 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:bg-white/[0.02]">
               <Box size={18} /> Inventory
            </Link>
            <Link href="/admin/orders" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all">
               <ClipboardList size={18} /> Protocol Logs
            </Link>
         </nav>

         <button 
          onClick={() => {
            logout();
            router.push('/admin/login');
          }}
          className="flex items-center gap-4 p-4 rounded-2xl text-red-500/50 hover:text-red-500 font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:bg-red-500/5 mt-auto"
        >
          <LogOut size={18} /> Terminate Session
        </button>
      </div>

      <div className="flex-1 p-12 overflow-y-auto">
        <header className="flex items-center justify-between mb-16">
          <div>
            <h1 className="text-5xl font-black tracking-tight uppercase mb-2">Protocol <span className="text-white/20">Logs</span></h1>
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">Global Order Fulfillment Matrix</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text"
                placeholder="Search Identity or Protocol ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-80 h-14 bg-white/5 border border-white/5 rounded-2xl pl-12 pr-6 outline-none focus:border-white/20 transition-all font-bold text-[10px] uppercase tracking-widest"
              />
            </div>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="flex gap-4 mb-12">
           {['All', 'Paid', 'Pending'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-8 py-3 rounded-xl font-black text-[9px] uppercase tracking-widest border transition-all ${
                  filter === f ? 'bg-white text-black border-white' : 'border-white/5 text-white/40 hover:text-white'
                }`}
              >
                {f}
              </button>
           ))}
        </div>

        {loading ? (
          <div className="flex justify-center p-20">
            <div className="w-10 h-10 border-2 border-white/5 border-t-white rounded-full animate-spin" />
          </div>
        ) : (
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-[3rem] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/[0.02] text-white/20 text-[10px] font-black uppercase tracking-widest border-b border-white/5">
                <tr>
                  <th className="p-8">Protocol ID</th>
                  <th className="p-8">Assigned Identity</th>
                  <th className="p-8">Financial Value</th>
                  <th className="p-8">Status</th>
                  <th className="p-8">Timestamp</th>
                  <th className="p-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-white/[0.01] transition-colors group">
                    <td className="p-8 font-mono text-[10px] text-white/40">#{order._id.slice(-12).toUpperCase()}</td>
                    <td className="p-8">
                       <p className="font-black text-[11px] uppercase tracking-widest">{order.user?.firstName} {order.user?.lastName}</p>
                       <p className="text-[9px] text-white/20 font-bold uppercase tracking-tighter">{order.user?.email}</p>
                    </td>
                    <td className="p-8">
                       <p className="font-black text-lg tracking-tighter">${(order.totalPrice || 0).toFixed(2)}</p>
                    </td>
                    <td className="p-8">
                       <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[9px] font-black tracking-[0.2em] border ${
                          order.isPaid ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                       }`}>
                          {order.isPaid ? 'DEPOSITED' : 'TX PENDING'}
                       </div>
                    </td>
                    <td className="p-8 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                       {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-8">
                       <Link href={`/order/${order._id}`} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                          <MoreVertical size={16} />
                       </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredOrders.length === 0 && (
              <div className="p-32 text-center text-white/10 font-black uppercase tracking-[0.5em]">
                 No Data Packets Found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
