"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import apiClient from '@/lib/api/client';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Use "admin" alias or email
      const loginEmail = email === 'admin' ? 'admin@gmail.com' : email;
      const { data } = await apiClient.post('/auth/login', { email: loginEmail, password });
      
      if (data.user?.role !== 'admin') {
        setError('Access denied. Administrator privileges required.');
        return;
      }

      setAuth(data.user, data.token);
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[200px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/10">
            <Shield className="text-blue-500" size={32} />
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-2 uppercase">Systems Command</h1>
          <p className="text-gray-500 font-medium tracking-widest text-[10px] uppercase">Restricted Access // Administrator Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Admin Identity</label>
            <input
              type="text"
              placeholder="admin"
              className="w-full h-16 bg-white/5 rounded-2xl border border-white/10 px-6 focus:border-blue-500/50 outline-none transition-all font-medium text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Secure Protocol</label>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                className="w-full h-16 bg-white/5 rounded-2xl border border-white/10 px-6 focus:border-blue-500/50 outline-none transition-all font-medium text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold uppercase tracking-widest text-center">
              {error}
            </div>
          )}

          <Button 
            disabled={loading}
            className="w-full h-16 bg-white text-black hover:bg-white/90 rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all group"
          >
            {loading ? 'Authenticating...' : 'Establish Connection'}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
          </Button>
        </form>

        <p className="text-center mt-12 text-gray-600 text-[10px] uppercase font-bold tracking-widest">
          Vault © 2026 // Global Administration
        </p>
      </motion.div>
    </div>
  );
}
