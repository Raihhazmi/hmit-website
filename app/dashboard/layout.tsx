'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  FiMenu, FiX, FiHome, FiCalendar, FiMonitor, 
  FiAward, FiUsers, FiMessageSquare, FiLogOut 
} from 'react-icons/fi'; 
import ThemeToggle from '@/app/components/ThemeToggle'; 

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 1. Cek Session Admin
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
      } else {
        setLoading(false);
      }
    };
    checkSession();
  }, [router]);

  // 2. Tutup menu mobile otomatis saat pindah halaman
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white">
        <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm font-medium animate-pulse">Memuat Dashboard...</span>
        </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white selection:bg-[#FF6B00] selection:text-white transition-colors duration-300">
      
      {/* ===========================
          MOBILE HEADER (VISIBLE ONLY ON MOBILE)
          Berisi: Logo, Toggle Tema, dan Burger Button
      ============================ */}
      <div className="md:hidden fixed top-0 w-full z-40 h-16 px-4 flex items-center justify-between border-b backdrop-blur-md bg-white/80 border-gray-200 dark:bg-[#121212]/80 dark:border-white/10">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 relative rounded-lg overflow-hidden">
               <Image src="/LOGO.jpg" alt="Logo" fill className="object-cover"/>
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">HMIT Admin</span>
         </div>
         
         <div className="flex items-center gap-3">
            <ThemeToggle />
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-2xl text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition"
            >
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
         </div>
      </div>

      {/* ===========================
          MOBILE OVERLAY (BACKGROUND GELAP)
      ============================ */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm animate-in fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* ===========================
          SIDEBAR NAVIGATION (DESKTOP & MOBILE DRAWER)
      ============================ */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 z-50 flex flex-col border-r transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:top-0
      `}>
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-200 dark:border-white/10 h-20 flex items-center gap-3">
           <div className="w-8 h-8 relative rounded-lg overflow-hidden shadow-md">
              <Image src="/LOGO.jpg" alt="Logo HMIT" fill className="object-cover" />
           </div>
           <div>
             <h2 className="text-base font-bold leading-none text-gray-900 dark:text-white">HMIT Admin</h2>
             <p className="text-[10px] text-gray-500 mt-1">Control Panel</p>
           </div>
           {/* Tombol Close di dalam Sidebar (Khusus Mobile) */}
           <button 
             onClick={() => setIsMobileMenuOpen(false)}
             className="md:hidden ml-auto text-gray-500"
           >
             <FiX />
           </button>
        </div>

        {/* Menu Items (Scrollable) */}
        <nav className="flex-grow p-4 space-y-1 overflow-y-auto custom-scrollbar">
          
          {/* SECTION: MAIN MENU */}
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 mt-2">Main Menu</p>
          <NavItem href="/dashboard" icon={<FiHome />} label="Dashboard" active={pathname === '/dashboard'} />
          <NavItem href="/dashboard/activities" icon={<FiCalendar />} label="Kegiatan" active={pathname.includes('activities')} />
          <NavItem href="/dashboard/projects" icon={<FiMonitor />} label="Project" active={pathname.includes('projects')} />
          <NavItem href="/dashboard/prestations" icon={<FiAward />} label="Prestasi" active={pathname.includes('prestations')} />
          <NavItem href="/dashboard/organization" icon={<FiUsers />} label="Pengurus" active={pathname.includes('organization')} />
          
          {/* SECTION: COMMUNICATION */}
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 mt-6">Communication</p>
          <NavItem href="/dashboard/contacts" icon={<FiMessageSquare />} label="Pesan Masuk" active={pathname.includes('contacts')} />
        
        </nav>

        {/* Footer Sidebar (LOGOUT BUTTON) */}
        <div className="p-4 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20">
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200
              bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white
              dark:bg-red-500/10 dark:text-red-500 dark:border-red-500/20 dark:hover:bg-red-600 dark:hover:text-white"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>

      {/* ===========================
          MAIN CONTENT AREA
      ============================ */}
      <main className="flex-grow md:ml-64 min-h-screen pt-20 md:pt-8 p-6 md:p-12 transition-all duration-300">
        
        {/* Desktop Header (Theme Toggle + Info) - Hidden on Mobile */}
        <div className="hidden md:flex justify-end items-center mb-8 gap-4">
           <ThemeToggle />
           <div className="text-right">
              <p className="text-sm font-bold text-gray-900 dark:text-white">Admin HMIT</p>
              <p className="text-xs text-green-500 font-bold">● Online</p>
           </div>
           <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden border border-gray-300 dark:border-gray-700 relative">
              <Image src="/LOGO.jpg" alt="Admin" fill className="object-cover" />
           </div>
        </div>

        {/* Halaman Dashboard yang dirender */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
        </div>
      </main>

    </div>
  );
}

// --- KOMPONEN LINK SIDEBAR (Active State = Orange) ---
function NavItem({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 
      ${active 
        ? 'bg-orange-50 text-[#FF6B00] border border-orange-200 dark:bg-[#FF6B00]/10 dark:text-[#FF6B00] dark:border-[#FF6B00]/20 shadow-sm' 
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
      }`}>
      <span className="text-lg">{icon}</span> {label}
    </Link>
  );
}