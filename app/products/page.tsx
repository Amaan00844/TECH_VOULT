'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Search, SlidersHorizontal, X, ArrowRight } from 'lucide-react';
import apiClient from '@/lib/api/client';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/Skeleton';

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || searchParams.get('cat');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(2000);

  useEffect(() => {
    if (initialCategory) {
      const formattedCategory = initialCategory.charAt(0).toUpperCase() + initialCategory.slice(1).toLowerCase();
      // Special mapping for common categories
      if (formattedCategory === 'Home' || formattedCategory === 'Home-living') {
        setSelectedCategory('Home Decor');
      } else if (formattedCategory === 'Apparel' || formattedCategory === 'Clothing') {
        setSelectedCategory('Apparel');
      } else {
        setSelectedCategory(formattedCategory);
      }
    }
  }, [initialCategory]);

  const categories = ['All', 'Apparel', 'Accessories', 'Headwear', 'Home Decor', 'Drinkware', 'Stationery', 'Office', 'Kitchen', 'Pet', 'Lifestyle', 'Novelty', 'Books'];

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await apiClient.get('/products?limit=150');
        const productsData = Array.isArray(data) ? data : data.products || data.data || [];
        setProducts(productsData);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = (product.basePrice || product.price) <= maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[50vh] overflow-hidden bg-black flex items-center justify-center pt-20">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
          alt="Catalog Header"
          fill
          className="object-cover grayscale opacity-50"
        />
        <div className="relative z-10 text-center px-6 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 mb-2">SYSTEM_MANIFEST</p>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-4 uppercase tracking-tighter italic leading-none">TECH <br /> <span className="text-gray-500">CATALOG</span></h1>
          </motion.div>
        </div>
      </div>

      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-screen-2xl mx-auto px-6 py-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide lg:flex-wrap w-full lg:w-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-lg font-black tracking-widest uppercase transition-all whitespace-nowrap text-[9px] ${
                    selectedCategory === category
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-8 w-full lg:w-auto">
              <div className="hidden md:flex flex-col gap-2 w-48">
                <div className="flex justify-between text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">
                  <span>Price Range</span>
                  <span className="text-black">Max: ${maxPrice}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-black h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="relative group flex-1 lg:flex-none">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="SEARCH_MANIFEST..."
                  className="w-full lg:w-72 h-12 bg-gray-100 rounded-xl pl-12 pr-6 outline-none focus:bg-white focus:border-black border border-transparent transition-all font-bold text-[10px] uppercase tracking-widest"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 py-16">
        <div className="mb-12 flex items-center justify-between border-b border-gray-50 pb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
            Detected <span className="text-black">{filteredProducts.length}</span> Active Models
          </p>
        </div>

        {loading ? (
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
              {[1,2,3,4,5,6,7,8].map(i => (
                 <div key={i} className="space-y-6">
                    <Skeleton className="aspect-[4/5] rounded-[2.5rem]" />
                    <div className="space-y-3">
                       <Skeleton className="h-4 w-2/3" />
                       <Skeleton className="h-3 w-1/3" />
                       <Skeleton className="h-12 w-full rounded-full" />
                    </div>
                 </div>
              ))}
           </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-32 space-y-6">
            <h3 className="text-4xl font-black uppercase tracking-tighter italic">Models Not Found</h3>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Adjust terminal filters to locate assets.</p>
            <Button onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setMaxPrice(2000); }} variant="outline">Reset Terminal</Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ProductsContent />
    </Suspense>
  );
}
