"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, User, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/lib/store/authStore';
import { useCartStore } from '@/lib/store/cartStore';

export default function BottomNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();
  const cartItemsCount = useCartStore(s => (s.items || []).length);

  const navItems = [
    { href: '/', icon: Home, label: 'HOME' },
    { href: '/products', icon: Search, label: 'CATALOG' },
    { href: '/cart', icon: ShoppingCart, label: 'STORAGE', count: cartItemsCount },
    { href: isAuthenticated() ? '/orders' : '/login', icon: User, label: 'IDENTITY' },
  ];

  if (pathname?.startsWith('/admin')) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden px-6 pb-6">
      <nav className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl h-20 flex items-center justify-between px-8 shadow-2xl shadow-black/10">
        {navItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href} 
            className={cn(
              "relative flex flex-col items-center justify-center p-2 transition-all gap-1",
              pathname === item.href ? "text-black" : "text-gray-300 hover:text-gray-400"
            )}
          >
            <item.icon size={20} strokeWidth={pathname === item.href ? 3 : 2} />
            <span className="text-[7px] font-black uppercase tracking-widest">{item.label}</span>
            {item.count !== undefined && item.count > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[8px] font-black rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in">
                {item.count}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </div>
  );
}
