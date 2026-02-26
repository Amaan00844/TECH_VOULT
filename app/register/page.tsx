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

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const setAuth = useAuthStore((state) => state.setAuth);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Given name required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Surname required';
    if (!formData.email) {
      newErrors.email = 'Terminal ID required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid protocol format';
    }
    if (!formData.password) {
      newErrors.password = 'Security key required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Minimum 8 characters required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setError('');
    setLoading(true);

    try {
      const { data } = await apiClient.post('/auth/register', formData);
      setAuth(data.user, data.token);
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'ENROLLMENT_REJECTED: Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center pt-20 pb-40">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full mx-6"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-8">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-white mx-auto">
              <span className="font-black text-2xl">TV</span>
            </div>
          </Link>
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">SYSTEM_ENROLLMENT</h1>
          <p className="text-gray-400 font-bold text-[10px] tracking-widest uppercase">Become a verified operative of the Tech Vault network.</p>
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

        <form onSubmit={handleSubmit} className="space-y-6 bg-neutral-50 p-10 rounded-[2.5rem] border border-neutral-100">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Given Name</label>
              <input
                type="text"
                placeholder="FIRST"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className={cn(
                  "w-full h-14 bg-white border rounded-xl px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all text-black",
                  errors.firstName ? "border-red-500/50" : "border-gray-100"
                )}
              />
              {errors.firstName && <p className="text-[9px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.firstName}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Surname</label>
              <input
                type="text"
                placeholder="LAST"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className={cn(
                  "w-full h-14 bg-white border rounded-xl px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all text-black",
                  errors.lastName ? "border-red-500/50" : "border-gray-100"
                )}
              />
              {errors.lastName && <p className="text-[9px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.lastName}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Terminal Email</label>
            <div className="relative">
               <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
               <input
                 type="email"
                 placeholder="ID@VAULT.SYS"
                 value={formData.email}
                 onChange={(e) => setFormData({...formData, email: e.target.value})}
                 className={cn(
                   "w-full h-14 bg-white border rounded-xl px-12 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all text-black",
                   errors.email ? "border-red-500/50" : "border-gray-100"
                 )}
               />
            </div>
            {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Security Key (Password)</label>
            <div className="relative">
               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
               <input
                 type="password"
                 placeholder="MIN 8 CHARS"
                 value={formData.password}
                 onChange={(e) => setFormData({...formData, password: e.target.value})}
                 className={cn(
                   "w-full h-14 bg-white border rounded-xl px-12 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all text-black",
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
            className="w-full h-16 bg-black text-white hover:bg-neutral-800 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em]"
          >
            CONFIRM_ENROLLMENT
            <ArrowRight size={18} className="ml-2" />
          </Button>
        </form>

        <div className="mt-12 text-center pt-8 border-t border-gray-100">
          <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
            Already verified?{' '}
            <Link href="/login" className="text-black underline underline-offset-4 hover:opacity-70 transition-opacity">
              Initiate Uplink.
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
