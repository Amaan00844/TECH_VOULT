"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import apiClient from '@/lib/api/client';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Box, LayoutDashboard, ClipboardList, LogOut, Edit2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Apparel',
    basePrice: '',
    imageUrl: ''
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/admin/login');
      return;
    }
    fetchProducts();
  }, [user, router]);

  const fetchProducts = async () => {
    try {
      const { data } = await apiClient.get('/products?limit=100');
      setProducts(data.products || []);
    } catch (err) {
      console.error('Failed to fetch products', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        basePrice: parseFloat(formData.basePrice),
        images: [{ 
          url: formData.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 
          alt: formData.name, 
          isPrimary: true, 
          order: 0 
        }],
        variants: [{ name: 'Default', price: parseFloat(formData.basePrice), stock: 100, isAvailable: true }]
      };

      if (editingProduct) {
        await apiClient.put(`/products/${editingProduct._id}`, payload);
      } else {
        await apiClient.post('/products', payload);
      }
      
      closeModal();
      fetchProducts();
    } catch (err) {
      console.error('Failed to save product', err);
    }
  };

  const openEditModal = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      basePrice: product.basePrice.toString(),
      imageUrl: product.images?.[0]?.url || ''
    });
    setIsAddModalOpen(true);
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: '', description: '', category: 'Apparel', basePrice: '', imageUrl: '' });
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this asset from the vault?')) return;
    try {
      await apiClient.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Failed to delete product', err);
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-[#020202] text-white flex">
      {/* Sidebar */}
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
            <Link href="/admin/products" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all">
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

      <div className="flex-1 p-12 overflow-y-auto">
        <header className="flex items-center justify-between mb-16">
          <div>
            <h1 className="text-5xl font-black tracking-tight uppercase mb-2">Asset <span className="text-white/20">Archive</span></h1>
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">TECH VAULT Central Inventory Control</p>
          </div>

          <Button 
            onClick={() => setIsAddModalOpen(true)}
            size="lg"
            className="flex items-center gap-4"
          >
            Add Asset <Plus size={18} />
          </Button>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-96 bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode='popLayout'>
              {products.map((product) => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] overflow-hidden hover:border-white/10 transition-all p-6"
                >
                  <div className="relative aspect-square w-full mb-6 rounded-3xl overflow-hidden bg-white p-4">
                    <Image
                      src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-blue-500 uppercase tracking-widest">{product.category}</span>
                      <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">#{product._id.slice(-6).toUpperCase()}</span>
                    </div>
                    <h3 className="text-lg font-black text-white uppercase tracking-tight truncate">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-black text-white tracking-tighter">${(product.basePrice || 0).toFixed(2)}</p>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => openEditModal(product)}
                          className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 hover:text-white hover:bg-white/10 transition-all"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product._id)}
                          className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              onClick={closeModal}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-12 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-black uppercase tracking-tight mb-8">
                {editingProduct ? 'Update Asset' : 'Register Asset'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full h-14 bg-white/5 rounded-2xl border border-white/10 px-6 focus:border-blue-500 outline-none transition-all text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Category</label>
                    <select
                      className="w-full h-14 bg-white/5 rounded-2xl border border-white/10 px-6 focus:border-blue-500 outline-none transition-all text-sm appearance-none"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option>Apparel</option>
                      <option>Accessories</option>
                      <option>Home Decore</option>
                      <option>Drinkware</option>
                      <option>Stationery</option>
                      <option>Office</option>
                      <option>Lifestyle</option>
                      <option>Books</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Price ($)</label>
                    <input
                      type="number"
                      required
                      step="0.01"
                      className="w-full h-14 bg-white/5 rounded-2xl border border-white/10 px-6 focus:border-blue-500 outline-none transition-all text-sm"
                      value={formData.basePrice}
                      onChange={(e) => setFormData({...formData, basePrice: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Image URL</label>
                  <input
                    type="url"
                    className="w-full h-14 bg-white/5 rounded-2xl border border-white/10 px-6 focus:border-blue-500 outline-none transition-all text-sm"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Description</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-white/5 rounded-2xl border border-white/10 p-6 focus:border-blue-500 outline-none transition-all text-sm resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <Button variant="primary" size="lg" className="w-full">
                  {editingProduct ? 'Commit Changes' : 'Initialize Launch'}
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
