"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RefreshCcw, 
  ChevronRight, 
  Star,
  Check,
  Zap,
  Package,
  Cpu,
  CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/Skeleton';
import apiClient from '@/lib/api/client';
import { useCartStore } from '@/lib/store/cartStore';
import ProductCard from '@/components/ProductCard';
import { cn } from '@/lib/utils';


export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const addItem = useCartStore(s => s.addItem);
  
  const [product, setProduct] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await apiClient.get(`/products/${id}`);
        setProduct(data);
        
        // Fetch related products
        const { data: allProducts } = await apiClient.get(`/products?category=${data.category}&limit=5`);
        const pList = Array.isArray(allProducts) ? allProducts : allProducts.products || [];
        setRelated(pList.filter((p: any) => (p._id || p.id) !== (data._id || data.id)));
      } catch (err) {
        console.error(err);
        // router.push('/products');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id, router]);

  const handleAdd = () => {
    if (!product) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="bg-white min-h-screen pt-32 pb-40">
        <div className="max-w-7xl mx-auto px-6">
          <Skeleton className="h-4 w-32 mb-12" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
            <div className="lg:col-span-7">
              <Skeleton className="aspect-[4/5] rounded-[3rem]" />
            </div>
            <div className="lg:col-span-5 space-y-8 pt-10">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-32 w-full rounded-2xl" />
              <div className="space-y-4 pt-10">
                <Skeleton className="h-20 w-full rounded-full" />
                <Skeleton className="h-20 w-full rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const images = product.images?.length > 0 ? product.images.map((img: any) => img.url) : [product.image];

  return (
    <div className="bg-white min-h-screen pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6">
        <Link href="/products" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-colors mb-12 group">
           <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
           Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-8">
             <div className="relative aspect-[4/5] bg-gray-50 rounded-[3rem] overflow-hidden border border-gray-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full relative p-12"
                  >
                    <Image
                      src={images[selectedImage]}
                      alt={product.name}
                      fill
                      className="object-contain p-12"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
             </div>
             
             {images.length > 1 && (
               <div className="grid grid-cols-4 gap-4">
                 {images.map((img: string, i: number) => (
                   <button
                     key={i}
                     onClick={() => setSelectedImage(i)}
                     className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                       selectedImage === i ? 'border-black' : 'border-transparent bg-gray-50 hover:bg-gray-100'
                     }`}
                   >
                     <Image src={img} alt="" fill className="object-contain p-2" />
                   </button>
                 ))}
               </div>
             )}
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 flex flex-col pt-10">
             <div className="space-y-6 mb-12">
                <div className="flex items-center gap-3">
                   <span className="px-3 py-1 bg-black text-white text-[9px] font-black uppercase tracking-widest rounded-full">
                      {product.badge || 'Premium Asset'}
                   </span>
                   <div className="flex items-center gap-1 text-amber-500">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-black text-black">{product.rating || '5.0'}</span>
                   </div>
                </div>

                <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] italic">
                   {product.name}
                </h1>

                <p className="text-4xl font-black tracking-tighter tabular-nums">
                   ${(product.price || product.basePrice || 0).toFixed(2)}
                </p>

                <p className="text-gray-500 font-medium leading-relaxed text-lg pb-8 border-b border-gray-100 italic">
                   {product.description}
                </p>
             </div>

             <div className="space-y-12">
                {/* Meta Attributes */}
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Inventory Status</p>
                      <div className="flex items-center gap-2">
                         <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-emerald-500' : 'bg-red-500'}`} />
                         <span className="text-sm font-black uppercase tracking-tight">
                            {product.inStock ? 'Available for Acquisition' : 'Depleted'}
                         </span>
                      </div>
                   </div>
                   <div className="space-y-2 text-right lg:text-left">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Class Type</p>
                      <span className="text-sm font-black uppercase tracking-tight">{product.category}</span>
                   </div>
                </div>

                {/* Main Action */}
                <div className="space-y-6">
                   <Button 
                     onClick={handleAdd}
                     size="xl" 
                     className={cn(
                       "w-full h-20 transition-all duration-500 shadow-2xl",
                       added ? "bg-emerald-500 text-white" : "bg-black text-white"
                     )}
                   >
                     {added ? (
                       <>
                         <Check className="mr-2" />
                         Asset Secured
                       </>
                     ) : (
                       <>
                         Acquire Asset
                         <ChevronRight className="ml-2" />
                       </>
                     )}
                   </Button>
                   <Button variant="outline" size="xl" className="w-full !border-gray-200">
                      <Heart size={20} className="mr-2" />
                      Add to Wishlist
                   </Button>
                </div>

                {/* Trust Matrix */}
                <div className="grid grid-cols-3 gap-4 pt-10">
                   {[
                     { icon: ShieldCheck, label: 'Secured' },
                     { icon: Zap, label: 'Express' },
                     { icon: Package, label: 'Tracked' }
                   ].map((item, i) => (
                     <div key={i} className="flex flex-col items-center gap-2 p-6 bg-gray-50 rounded-[2rem] border border-gray-100 italic transition-all hover:bg-white hover:shadow-xl group">
                        <item.icon size={20} className="text-gray-300 group-hover:text-black transition-colors" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black">{item.label}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* Deep Specs Tab (Visual) */}
        <div className="mb-32 bg-gray-50 rounded-[4rem] p-12 lg:p-24 border border-gray-100 overflow-hidden relative">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/50 blur-[120px] rounded-full" />
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div className="space-y-8">
                 <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/50 backdrop-blur rounded-full text-[9px] font-black uppercase tracking-widest">
                    <Cpu size={12} />
                    Technical Specifications
                 </div>
                 <h2 className="text-5xl font-black uppercase tracking-tighter leading-none italic">HIGH PERFORMANCE <br /> <span className="text-gray-300">ARCHITECTURE.</span></h2>
                 <p className="text-gray-500 font-medium leading-relaxed italic">
                    Engineered with premium materials and cutting-edge technology to ensure unparalleled durability and high-fidelity output.
                 </p>
              </div>
              <div className="space-y-6">
                 {[
                   { label: 'Build Material', value: 'High-Density Polymer' },
                   { label: 'Architecture', value: 'V4 Modular Frame' },
                   { label: 'Weight Class', value: 'Ultralight / 240g' },
                   { label: 'Protocol', value: 'AES-256 Integrated' }
                 ].map((spec, i) => (
                   <div key={i} className="flex justify-between items-center py-4 border-b border-gray-200 last:border-0 hover:px-2 transition-all group">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">{spec.label}</span>
                      <span className="text-sm font-black uppercase tracking-tight italic">{spec.value}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Related Section */}
        {related.length > 0 && (
          <div className="space-y-12">
             <div className="flex flex-col gap-2">
                <div className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em]">Recommended Requisitions</div>
                <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter leading-none italic">YOU MAY ALSO <br /> <span className="text-gray-200">ACQUIRE.</span></h2>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {related.map(p => (
                   <ProductCard key={p._id || p.id} product={p} />
                ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
