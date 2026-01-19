'use client'; 

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function ContactPage() {
  // --- LOGIC (TETAP SAMA) ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault(); 
    setLoading(true);

    const { error } = await supabase
      .from('contacts')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
      ]);

    setLoading(false);

    if (error) {
      alert('Gagal mengirim pesan: ' + error.message);
    } else {
      setSuccess(true); 
      setFormData({ name: '', email: '', subject: '', message: '' }); 
    }
  };

  // --- UI (UPDATED: ADAPTIVE LIGHT & DARK THEME) ---
  return (
    // 1. Background Adaptif (bg-theme-gradient)
    <main className="min-h-screen bg-theme-gradient transition-colors duration-300 py-20 px-6 relative overflow-hidden">
      
      {/* Pattern Dot (Opsional) */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      ></div>

      {/* Ornamen Background Blur (Hanya muncul di Dark Mode) */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-0 dark:opacity-10 transition-opacity"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none opacity-0 dark:opacity-10 transition-opacity"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-12">
            <span className="text-[#FF6B00] font-bold tracking-[0.2em] uppercase text-sm mb-4 block w-max px-3 py-1 rounded-full backdrop-blur-sm mx-auto border bg-orange-50 border-orange-200 dark:bg-white/5 dark:border-orange-500/20">
              Hubungi Kami
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-sm text-gray-900 dark:text-white">
              Mari <span className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-sm text-white dark:text-orange-500">Berkolaborasi.</span>
            </h1>
            <p className="max-w-lg mx-auto font-light text-gray-600 dark:text-gray-300">
              Punya pertanyaan seputar HMIT atau ingin mengajak kerjasama? 
              Jangan ragu untuk mengirimkan pesan kepada kami.
            </p>
        </div>

        {/* Card Form Adaptif */}
        {/* Light: Putih, Border Abu | Dark: Hitam (#121212), Border Abu Gelap */}
        <div className="rounded-3xl shadow-2xl relative overflow-hidden backdrop-blur-sm transition-all duration-300
          bg-white border border-gray-200 p-8 md:p-10
          dark:bg-[#121212] dark:border-gray-800"
        >
          
          {/* Efek Glow Halus di dalam card (Hanya Dark Mode) */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-0 dark:opacity-100"></div>

          {success ? (
            // Tampilan Sukses Adaptif
            <div className="text-center py-16 animate-in zoom-in duration-300">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 bg-green-100 dark:bg-green-500/20">
                 <div className="text-5xl">✅</div>
              </div>
              <h3 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">Pesan Terkirim!</h3>
              <p className="mb-8 max-w-md mx-auto text-gray-600 dark:text-gray-400">
                Terima kasih telah menghubungi kami. Admin HMIT akan segera membalas emailmu dalam waktu 1x24 jam.
              </p>
              <button 
                onClick={() => setSuccess(false)} 
                className="text-[#FF6B00] font-bold hover:text-orange-600 transition underline underline-offset-4"
              >
                Kirim pesan lagi
              </button>
            </div>
          ) : (
            // Tampilan Form Adaptif
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Nama Lengkap</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border outline-none transition focus:ring-2 focus:ring-[#FF6B00]/50 focus:border-[#FF6B00]
                      bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400
                      dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-white dark:placeholder-gray-500"
                    placeholder="Contoh: Budi Santoso"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border outline-none transition focus:ring-2 focus:ring-[#FF6B00]/50 focus:border-[#FF6B00]
                      bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400
                      dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-white dark:placeholder-gray-500"
                    placeholder="budi@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Subjek</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border outline-none transition focus:ring-2 focus:ring-[#FF6B00]/50 focus:border-[#FF6B00]
                    bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400
                    dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-white dark:placeholder-gray-500"
                  placeholder="Ajak Kerjasama / Pertanyaan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Pesan</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border outline-none transition resize-none focus:ring-2 focus:ring-[#FF6B00]/50 focus:border-[#FF6B00]
                    bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400
                    dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-white dark:placeholder-gray-500"
                  placeholder="Tulis pesanmu di sini..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#FF6B00] text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-600/20 transform active:scale-[0.98] duration-200"
              >
                {loading ? 'Mengirim...' : 'Kirim Pesan 🚀'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}