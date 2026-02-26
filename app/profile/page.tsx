'use client';

import { useCartStore } from '@/lib/store/cartStore';
import { useWishlistStore } from '@/lib/store/wishlistStore';
import { useAuthStore } from '@/lib/store/authStore';
import Link from 'next/link';
import { FaHeart, FaShoppingCart, FaStar, FaCog, FaBox, FaChevronRight, FaSignOutAlt, FaShoppingBag, FaUser } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const cartCount  = useCartStore(s => s.count);
  const wishItems  = useWishlistStore(s => s.items);
  const { user, logout, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!user) return null;

  const stats = [
    { label: 'ORDERS',  value: '00' },
    { label: 'SAVED',   value: String(wishItems.length).padStart(2, '0') },
    { label: 'VAULT',   value: String(cartCount()).padStart(2, '0') },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-12 px-6 bg-black text-center space-y-6">
        <div className="mx-auto w-24 h-24 bg-white flex items-center justify-center text-black font-black text-4xl mb-4 border-4 border-neutral-800">
          {user.name ? user.name.charAt(0).toUpperCase() : 'TV'}
        </div>
        <div className="space-y-1">
          <p className="subheadline-tv text-gray-500">{user.email.toUpperCase()}</p>
          <h1 className="headline-tv text-4xl text-white">{user.name?.toUpperCase() || 'MEMBER_VAULT'}</h1>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 divide-x divide-neutral-800 pt-8 border-t border-neutral-800">
          {stats.map(s => (
            <div key={s.label} className="px-2">
              <p className="headline-tv text-2xl text-white">{s.value}</p>
              <p className="text-[9px] font-black text-gray-500 tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Menu */}
      <div className="px-6 py-12">
        <div className="space-y-4">
          {menuItems.map(({ icon: Icon, label, sub, href }) => (
            <Link key={label} href={href}
              className="flex items-center gap-5 p-6 rounded-3xl border border-neutral-100 hover:border-black transition-all group active:scale-[0.98]"
            >
              <div className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                <Icon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="headline-tv text-sm">{label}</p>
                <p className="text-[9px] font-bold text-gray-400 tracking-wider mt-0.5">{sub}</p>
              </div>
              <FaChevronRight size={14} className="text-gray-300 group-hover:text-black transition-colors" />
            </Link>
          ))}
        </div>

        {/* Sign out */}
        <button 
          onClick={() => logout()}
          className="w-full flex items-center justify-center gap-3 mt-12 py-5 rounded-full headline-tv text-xs border border-neutral-200 hover:bg-black hover:text-white transition-all"
        >
          <FaSignOutAlt size={16} />
          SECURE LOGOUT
        </button>
      </div>
    </div>
  );
}

const menuItems = [
  { icon: FaBox,         label: 'MY ORDERS',    sub: 'HISTORY & TRACKING',  href: '/orders' },
  { icon: FaHeart,       label: 'SAVED TECH',    sub: 'YOUR CURATION',       href: '/wishlist' },
  { icon: FaShoppingCart,label: 'CART',          sub: 'READY TO SECURE',     href: '/cart' },
  { icon: FaStar,        label: 'REVIEWS',       sub: 'YOUR FEEDBACK',       href: '#' },
  { icon: FaCog,         label: 'VAULT SETTINGS', sub: 'PREFERENCES',        href: '#' },
];
