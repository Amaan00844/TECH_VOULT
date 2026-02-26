'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import apiClient from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/authStore';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const setAuth = useAuthStore((state) => state.setAuth);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) {
      newErrors.email = 'Terminal ID required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email) && formData.email !== 'admin') {
      newErrors.email = 'Invalid protocol format';
    }
    if (!formData.password) newErrors.password = 'Access protocol required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setError('');
    setLoading(true);

    try {
      const { data } = await apiClient.post('/auth/login', formData);
      setAuth(data.user, data.token);
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'AUTHORization_FAILED: Connection Rejected.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-6"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-8">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-white mx-auto">
              <span className="font-black text-2xl">TV</span>
            </div>
          </Link>
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">
            {redirect === '/checkout' ? 'IDENTITY_UPLINK_REQUIRED' : 'IDENT_LOGIN'}
          </h1>
          <p className="text-gray-400 font-bold text-[10px] tracking-widest uppercase italic">
            {redirect === '/checkout' 
              ? 'Security clearance required for secure asset requisition.' 
              : 'Establish secure uplink to Tech Vault systems.'}
          </p>
          {redirect === '/checkout' && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-xl">
              <p className="text-[9px] text-blue-600 font-black uppercase tracking-widest">Guest Protocol: UNAVAILABLE</p>
            </div>
          )}
        </div>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 text-red-600 p-4 rounded-lg mb-8 text-[10px] font-black uppercase tracking-widest text-center border border-red-100"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Terminal ID (Email)</label>
            <div className="relative">
                <input
                  type="text"
                  placeholder="oper@vault.sys"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={cn(
                    "w-full h-14 bg-gray-50 border rounded-xl px-12 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all",
                    errors.email ? "border-red-500/50" : "border-gray-100"
                  )}
                />
             </div>
             {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Access Protocol (Password)</label>
            <div className="relative">
               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
               <input
                 type="password"
                 placeholder="••••••••"
                 value={formData.password}
                 onChange={(e) => setFormData({...formData, password: e.target.value})}
                 className={cn(
                   "w-full h-14 bg-gray-50 border rounded-xl px-12 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all",
                   errors.password ? "border-red-500/50" : "border-gray-100"
                 )}
               />
            </div>
            {errors.password && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.password}</p>}
          </div>

          <Button
            type="submit"
            isLoading={loading}
            variant="secondary"
            className="w-full h-14 bg-black text-white hover:bg-neutral-800 rounded-xl font-black text-[11px] uppercase tracking-[0.3em]"
          >
            INITIATE_UPLINK
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </form>

        <div className="mt-12 text-center pt-8 border-t border-gray-100">
          <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
            New operative?{' '}
            <Link 
              href={redirect ? `/register?redirect=${redirect}` : "/register"} 
              className="text-black underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              Request Enrollment.
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
