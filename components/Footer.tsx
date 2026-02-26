'use client';

import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { FaInstagram, FaTwitter, FaYoutube, FaGithub, FaMobileAlt } from 'react-icons/fa';

const footerLinks = {
  shop: [
    { href: '/products?cat=flagship',  label: 'Flagship Phones' },
    { href: '/products?cat=midrange',  label: 'Mid-Range' },
    { href: '/products?cat=budget',    label: 'Budget Phones' },
    { href: '/products?cat=foldable',  label: 'Foldables' },
    { href: '/products?cat=gaming',    label: 'Gaming Phones' },
    { href: '/products?cat=refurb',    label: 'Refurbished' },
  ],
  brands: [
    { href: '/products?brand=apple',   label: 'Apple' },
    { href: '/products?brand=samsung', label: 'Samsung' },
    { href: '/products?brand=google',  label: 'Google' },
    { href: '/products?brand=oneplus', label: 'OnePlus' },
    { href: '/products?brand=xiaomi',  label: 'Xiaomi' },
    { href: '/products?brand=nothing', label: 'Nothing' },
  ],
  support: [
    { href: '#', label: 'Help Center' },
    { href: '#', label: 'Track Order' },
    { href: '#', label: 'Shipping Info' },
    { href: '#', label: 'Returns & Warranty' },
    { href: '#', label: 'Compare Phones' },
  ],
  company: [
    { href: '#', label: 'About Us' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Blog' },
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
  ],
};

const socials = [
  { Icon: FaInstagram, href: '#', label: 'Instagram' },
  { Icon: FaTwitter,   href: '#', label: 'Twitter' },
  { Icon: FaYoutube,   href: '#', label: 'YouTube' },
  { Icon: FaGithub,    href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0f', color: '#fff' }}>

      {/* Newsletter */}
      <div className="py-12 px-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-xl mx-auto text-center">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #000, #333)' }}>
            <Mail size={22} stroke="#fff" />
          </div>
          <h3 className="font-black text-2xl mb-2 uppercase tracking-tight">
            Stay in the Loop
          </h3>
          <p className="text-sm mb-6" style={{ color: '#9ca3af' }}>
            New launches, vault drops & exclusive access — direct to your inbox.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 px-4 py-3 text-sm rounded-xl outline-none"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
            />
            <button className="btn-tv-dark bg-white text-black !px-6 !py-3 text-sm flex-shrink-0">
              Subscribe <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="section py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {[
            { title: 'Shop',    links: footerLinks.shop },
            { title: 'Brands',  links: footerLinks.brands },
            { title: 'Support', links: footerLinks.support },
            { title: 'Company', links: footerLinks.company },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-5" style={{ color: '#fff' }}>
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map(l => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm transition-colors duration-150"
                      style={{ color: '#6b7280' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#6b7280')}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-white">
              <FaMobileAlt size={16} color="#000" />
            </div>
            <div>
              <span className="font-black text-sm uppercase tracking-wider">
                TECH<span className="text-gray-500">VAULT</span>
              </span>
              <p className="text-[10px] mt-0.5" style={{ color: '#4b5563' }}>
                © 2026 TECH VAULT. All rights reserved.
              </p>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {socials.map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                title={label}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              >
                <Icon size={15} color="#9ca3af" />
              </Link>
            ))}
          </div>

          {/* Payment badges */}
          <div className="flex items-center gap-2">
            {['VISA', 'MC', 'PayPal', 'Apple Pay'].map(m => (
              <span key={m} className="text-[9px] font-black px-2 py-1 rounded-md"
                style={{ background: 'rgba(255,255,255,0.06)', color: '#6b7280', border: '1px solid rgba(255,255,255,0.08)' }}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
