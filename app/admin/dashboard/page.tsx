"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import apiClient from '@/lib/api/client';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  ShoppingCart, 
  Users, 
  Package, 
  TrendingUp, 
  ChevronRight, 
  LayoutDashboard,
  Box,
  ClipboardList,
  LogOut,
  Bell
} from 'lucide-react';
import { Skeleton } from '@/components/ui/Skeleton';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/admin/login');
      return;
    }
    fetchData();
  }, [user, router]);

  const fetchData = async () => {
    try {
      const { data } = await apiClient.get('/admin/stats');
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch admin data', err);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') return null;
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020202] text-white flex">
        <div className="w-80 border-r border-white/5 p-8 flex flex-col hidden lg:flex">
          <Skeleton className="h-8 w-24 mb-16 bg-white/5" />
          <div className="space-y-4">
            <Skeleton className="h-12 w-full rounded-2xl bg-white/5" />
            <Skeleton className="h-12 w-full rounded-2xl bg-white/5" />
            <Skeleton className="h-12 w-full rounded-2xl bg-white/5" />
          </div>
        </div>
        <div className="flex-1 p-12">
          <Skeleton className="h-16 w-96 mb-16 bg-white/5 rounded-3xl" />
          <div className="grid grid-cols-4 gap-8 mb-16">
            <Skeleton className="h-48 w-full rounded-[3rem] bg-white/5" />
            <Skeleton className="h-48 w-full rounded-[3rem] bg-white/5" />
            <Skeleton className="h-48 w-full rounded-[3rem] bg-white/5" />
            <Skeleton className="h-48 w-full rounded-[3rem] bg-white/5" />
          </div>
          <Skeleton className="h-[400px] w-full rounded-[4rem] bg-white/5" />
        </div>
      </div>
    );
  }

  const cards = [
    { title: 'Weekly Revenue', value: `$${(stats?.analytics?.weeklyRevenue || 0).toFixed(2)}`, icon: TrendingUp, color: 'text-emerald-500' },
    { title: 'Monthly Revenue', value: `$${(stats?.analytics?.monthlyRevenue || 0).toFixed(2)}`, icon: BarChart3, color: 'text-blue-500' },
    { title: 'Yearly Revenue', value: `$${(stats?.analytics?.yearlyRevenue || 0).toFixed(2)}`, icon: ShoppingCart, color: 'text-purple-500' },
    { title: 'Active Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-amber-500' },
  ];

  return (
    <div className="min-h-screen bg-[#020202] text-white flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-white/5 p-8 flex flex-col hidden lg:flex">
        <div className="mb-16">
          <span className="text-2xl font-black tracking-tighter">TV<span className="text-white/20">.OS</span></span>
        </div>

        <nav className="flex-1 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link href="/admin/products" className="flex items-center gap-4 p-4 rounded-2xl text-white/40 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:bg-white/[0.02]">
            <Box size={18} /> Inventory
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-4 p-4 rounded-2xl text-white/40 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:bg-white/[0.02]">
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

      <div className="flex-1 min-h-screen relative overflow-y-auto subtle-scrollbar">
        {/* Header */}
        <header className="h-24 border-b border-white/5 flex items-center justify-between px-12 sticky top-0 bg-[#020202]/80 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Network Status: Optimized</span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 pl-8">
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">{user.firstName} {user.lastName}</p>
                <p className="text-[9px] font-bold uppercase text-white/20 tracking-widest leading-none">Global Admin</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-12 max-w-screen-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h1 className="text-6xl font-black tracking-tight uppercase mb-2">Systems <span className="text-white/20">Command</span></h1>
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">Financial Intelligence & Protocol Monitoring</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {cards.map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.02] border border-white/[0.05] p-8 rounded-[3rem] hover:border-white/10 transition-all duration-500 group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${card.color} mb-6 group-hover:scale-110 transition-transform`}>
                  <card.icon size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{card.title}</p>
                  <p className="text-4xl font-black tracking-tighter">{card.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
            {/* Customer Purchase Stats */}
            <div className="xl:col-span-2 bg-white/[0.02] border border-white/[0.05] rounded-[4rem] overflow-hidden">
              <div className="p-10 border-b border-white/5 flex items-center justify-between">
                <h2 className="text-xl font-black uppercase tracking-tight">Customer Intelligence</h2>
                <div className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Sorted by Total Spent</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/[0.02] text-white/20 text-[10px] font-black uppercase tracking-widest">
                    <tr>
                      <th className="p-8">Customer</th>
                      <th className="p-8">Email</th>
                      <th className="p-8">Orders / Items</th>
                      <th className="p-8">Total Velocity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {stats?.customerStats?.map((customer: any) => (
                      <tr key={customer._id} className="hover:bg-white/[0.01] transition-colors group">
                        <td className="p-8">
                          <p className="text-[11px] font-black uppercase tracking-widest">{customer.name}</p>
                        </td>
                        <td className="p-8 font-mono text-[10px] text-white/40">{customer.email}</td>
                        <td className="p-8">
                          <span className="font-bold text-xs">{customer.orderCount} Orders</span>
                          <span className="text-white/20 mx-2">/</span>
                          <span className="text-white/40 text-xs">{customer.productCount} Items</span>
                        </td>
                        <td className="p-8 font-black text-lg tracking-tighter text-emerald-500">${(customer.totalSpent || 0).toFixed(2)}</td>
                      </tr>
                    ))}
                    {(!stats?.customerStats || stats.customerStats.length === 0) && (
                      <tr>
                        <td colSpan={4} className="p-20 text-center text-white/20 font-black uppercase tracking-[0.3em] text-xs">No customer data available</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions / Summary */}
            <div className="space-y-8">
              <div className="bg-white/[0.02] border border-white/[0.05] rounded-[4rem] p-10">
                <h3 className="text-xl font-black uppercase tracking-tight mb-8">System Summary</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center py-4 border-b border-white/5">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Revenue</span>
                    <span className="font-black">${(stats?.totalRevenue || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 border-b border-white/5">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">SKU Inventory</span>
                    <span className="font-black">{stats?.totalProducts}</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">User Nodes</span>
                    <span className="font-black">{stats?.totalUsers}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[4rem] p-10 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                 <h3 className="text-xl font-black uppercase tracking-tight mb-4 relative z-10 italic">Data Scaled</h3>
                 <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-8 relative z-10 leading-relaxed">System successfully monitoring {stats?.totalProducts || 0} assets across the matrix.</p>
                 <Link href="/products">
                    <Button className="w-full h-16 bg-white text-black hover:bg-white/90 rounded-2xl font-black text-[9px] uppercase tracking-[0.3em] relative z-10">
                       Verify Catalog
                    </Button>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
