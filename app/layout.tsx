import type { Metadata } from 'next';
import './globals.css';
import BottomNav from '@/components/BottomNav';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'TECH VAULT – Elite Mobile Industrial Tech',
  description:
    'Discover the vault of flagship smartphones, industrial tech, and premium mobile hardware.',
  icons: { icon: '/icon.svg' },
  keywords: 'smartphones, flagship phones, industrial tech, tech vault, premium tech',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700;9..40,800;9..40,900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body style={{ background: '#ffffff', color: '#0a0a0f' }}>
        <Navbar />
        <main className="page-content">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
