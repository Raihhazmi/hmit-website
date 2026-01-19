'use client';

import { usePathname } from 'next/navigation';
import Footer from './Footer';

export default function ClientFooter() {
  const pathname = usePathname();

  // LOGIKA: Jika URL diawali dengan "/dashboard" atau halaman "/login", 
  // maka JANGAN tampilkan footer (return null)
  if (pathname.startsWith('/dashboard') || pathname === '/login') {
    return null;
  }

  // Selain itu (halaman public), tampilkan Footer seperti biasa
  return <Footer />;
}