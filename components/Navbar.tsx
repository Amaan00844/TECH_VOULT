"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Heart, ShoppingCart, User, Menu, X, LogOut, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import { useCartStore } from '@/lib/store/cartStore';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '/', label: 'HOME' },
  { href: '/products', label: 'TECH CATALOG' },
  { href: '/wishlist', label: 'SAVED TECH' },
  { href: '/orders', label: 'TRACKING' },
  { href: '/about', label: 'ABOUT' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const cartItemsCount = useCartStore(s => (s.items || []).length);
  const { user, logout, isAuthenticated } = useAuthStore();
  const isAuth = isAuthenticated();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 z-[60] w-full transition-all duration-500",
        scrolled ? "bg-white/80 backdrop-blur-xl border-b border-gray-100 py-4" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-[70] flex items-center gap-3 group">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-black text-xl transition-transform group-hover:scale-110">
            TV
          </div>
          <span className={cn(
            "text-xl font-black uppercase tracking-tighter transition-colors",
            !scrolled && pathname === '/' ? "text-white" : "text-black"
          )}>
            TECH<span className="opacity-20">VAULT</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:opacity-50",
                !scrolled && pathname === '/' ? "text-white" : "text-black",
                pathname === link.href && "opacity-50"
              )}
            >
              {link.label}
            </Link>
          ))}
          {mounted && isAuth && user?.role === 'admin' && (
            <Link 
              href="/admin/dashboard" 
              className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:opacity-50 text-red-500",
                !scrolled && pathname === '/' ? "text-red-400" : "text-red-600"
              )}
            >
              ADMIN
            </Link>
          )}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-2 lg:gap-4 relative z-[70]">
          <Link href="/products" className={cn(
            "p-2 hover:opacity-50 transition-all",
            !scrolled && pathname === '/' ? "text-white" : "text-black"
          )}>
            <Search size={20} />
          </Link>
          
          <Link href="/cart" className={cn(
            "p-2 relative hover:opacity-50 transition-all",
            !scrolled && pathname === '/' ? "text-white" : "text-black"
          )}>
            <ShoppingCart size={20} />
            {mounted && cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {mounted && isAuth ? (
            <div className="flex items-center gap-2">
               <Link href="/orders">
                 <div className={cn(
                   "w-9 h-9 rounded-full border-2 border-gray-100 flex items-center justify-center overflow-hidden bg-gray-50",
                   !scrolled && pathname === '/' && "bg-white/10 border-white/20"
                 )}>
                   <User size={18} className={!scrolled && pathname === '/' ? "text-white" : "text-black"} />
                 </div>
               </Link>
               <button 
                onClick={() => { logout(); router.push('/'); }}
                className={cn(
                  "p-2 hover:text-red-500 transition-all",
                  !scrolled && pathname === '/' ? "text-white" : "text-black"
                )}
               >
                 <LogOut size={18} />
               </button>
            </div>
          ) : mounted ? (
            <Link href="/login" className={cn(
               "px-5 py-2 rounded-lg font-black text-[9px] uppercase tracking-widest transition-all",
               !scrolled && pathname === '/' 
                ? "bg-white text-black hover:bg-gray-100" 
                : "bg-black text-white hover:bg-zinc-800"
            )}>
              REQUISITION_LOGIN
            </Link>
          ) : null}

          <button 
            className={cn(
              "lg:hidden p-2 hover:opacity-50 transition-all",
              !scrolled && pathname === '/' ? "text-white" : "text-black"
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[65] bg-white pt-32 px-10 lg:hidden"
          >
            <nav className="flex flex-col gap-6">
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="text-4xl font-black uppercase tracking-tighter"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {isAuth && user?.role === 'admin' && (
                <Link 
                  href="/admin/dashboard" 
                  className="text-4xl font-black uppercase tracking-tighter text-red-600"
                  onClick={() => setMobileOpen(false)}
                >
                  ADMIN_PANEL
                </Link>
              )}
              <hr className="border-gray-100" />
              {isAuth ? (
                <div className="space-y-6">
                  <Link 
                    href="/orders" 
                    className="block text-xl font-bold text-gray-400 uppercase tracking-widest"
                    onClick={() => setMobileOpen(false)}
                  >
                    SYSTEMS_PROFILE
                  </Link>
                  <button 
                    onClick={() => { logout(); setMobileOpen(false); router.push('/'); }}
                    className="text-xl font-bold text-red-500 uppercase tracking-widest"
                  >
                    INITIATE_LOGOUT
                  </button>
                </div>
              ) : (
                <Link 
                  href="/login" 
                  className="block text-4xl font-black uppercase tracking-tighter text-black"
                  onClick={() => setMobileOpen(false)}
                >
                  ACCESS_VAULT
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
