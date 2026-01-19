'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  // --- LOGIC BARU: HIDE NAVBAR ON DASHBOARD ---
  // Jika sedang di halaman dashboard, jangan render Navbar ini.
  // Biarkan layout dashboard yang menangani navigasinya sendiri.
  if (pathname.startsWith('/dashboard')) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-[100] border-b backdrop-blur-md transition-colors duration-300 
      bg-white/80 border-gray-200 
      dark:bg-[#121212]/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-110">
              <Image 
                src="/LOGO.jpg" 
                alt="Logo HMIT" 
                fill 
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white flex items-center leading-none">
                HMIT <span className="text-[#FF6B00] ml-1">.</span>
              </span>
              <span className="text-[10px] text-black dark:text-white font-medium tracking-wider hidden md:block">
                Himpunan Mahasiswa Information Technology
              </span>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex space-x-8 text-sm font-bold text-gray-600 dark:text-gray-300">
            <Link href="/" className="hover:text-[#FF6B00] transition-colors">Home</Link>
            <Link href="/about" className="hover:text-[#FF6B00] transition-colors">About</Link>
            <Link href="/projects" className="hover:text-[#FF6B00] transition-colors">Projects</Link>
            <Link href="/contact" className="hover:text-[#FF6B00] transition-colors">Contact</Link>
          </div>

          {/* KANAN */}
          <div className="flex items-center gap-4">
            <ThemeToggle /> 
            
            {/* Tombol Login (Hanya muncul di public navbar) */}
            <div className="hidden md:block">
              <Link 
                href="/login" 
                className="px-6 py-2 rounded-full text-sm font-bold transition shadow-lg 
                  bg-gray-900 text-white hover:bg-gray-700 
                  dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Login 🔒
              </Link>
            </div>

            {/* Hamburger Button (Mobile Only) */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden text-2xl text-gray-900 dark:text-white hover:text-[#FF6B00] transition"
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full p-6 shadow-xl border-b 
          bg-white border-gray-200 
          dark:bg-[#121212] dark:border-white/10 flex flex-col gap-4 animate-in slide-in-from-top-5 z-50"
        >
          <Link href="/" onClick={() => setIsOpen(false)} className="text-gray-900 dark:text-white font-bold hover:text-[#FF6B00] py-2 border-b border-gray-100 dark:border-white/5">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-gray-900 dark:text-white font-bold hover:text-[#FF6B00] py-2 border-b border-gray-100 dark:border-white/5">About</Link>
          <Link href="/projects" onClick={() => setIsOpen(false)} className="text-gray-900 dark:text-white font-bold hover:text-[#FF6B00] py-2 border-b border-gray-100 dark:border-white/5">Projects</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-gray-900 dark:text-white font-bold hover:text-[#FF6B00] py-2 border-b border-gray-100 dark:border-white/5">Contact</Link>
          
          <Link href="/login" onClick={() => setIsOpen(false)} className="mt-2 text-center bg-[#FF6B00] text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition">
            Login Admin
          </Link>
        </div>
      )}
    </nav>
  );
}