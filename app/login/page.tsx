'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      router.push('/dashboard');
      router.refresh();
    }
  };

  return (
    // MAIN WRAPPER: Background Gradient Adaptif
    <main className="min-h-screen flex items-center justify-center bg-theme-gradient transition-colors duration-300 relative overflow-hidden px-4">
      
      {/* Pattern Dot (Adaptif) */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      ></div>

      {/* Ornamen Background (Hanya Dark Mode) */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-600 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 dark:opacity-20 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none opacity-0 dark:opacity-20 transition-opacity"></div>
      
      {/* LOGIN CARD (Adaptif) */}
      <div className="w-full max-w-md backdrop-blur-xl rounded-3xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-500
        bg-white/80 border border-gray-200 p-8 md:p-10
        dark:bg-[#121212]/80 dark:border-white/10"
      >
        
        {/* Header Login */}
        <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4 text-3xl overflow-hidden bg-transparent border dark:bg-transparent dark: dark:shadow-orange-500/20">
                <img src="/LOGO.jpg" alt="Logo HMIT" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Admin Portal</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Masuk untuk mengelola konten HMIT.</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* Input Email */}
          <div className="group">
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 transition-colors text-gray-500 group-focus-within:text-[#FF6B00]">Email Address</label>
            <div className="relative">
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all
                    bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]
                    dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-white dark:placeholder-gray-600"
                  placeholder="admin@hmit.com"
                  required 
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
            </div>
          </div>

          {/* Input Password */}
          <div className="group">
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 transition-colors text-gray-500 group-focus-within:text-[#FF6B00]">Password</label>
            <div className="relative">
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all
                    bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]
                    dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-white dark:placeholder-gray-600"
                  placeholder="••••••••"
                  required 
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg text-center animate-in fade-in slide-in-from-top-2 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400">
                ⚠️ {errorMsg}
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#FF6B00] to-orange-600 text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {loading ? (
                <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Memverifikasi...
                </span>
            ) : 'Masuk Dashboard 🚀'}
          </button>
        </form>

        {/* Back to Home Link */}
        <div className="mt-8 text-center pt-6 border-t border-gray-100 dark:border-white/5">
            <Link href="/" className="text-sm transition flex items-center justify-center gap-2 text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white">
                ← Kembali ke Website
            </Link>
        </div>

      </div>
    </main>
  );
}