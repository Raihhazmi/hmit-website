'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function ContactsDashboard() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setMessages(data);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus pesan ini?")) return;
    await supabase.from('contacts').delete().eq('id', id);
    fetchMessages();
  };

  return (
    <div>
      {/* Header Adaptif */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Kotak Masuk 📩</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Pesan dari pengunjung website.</p>
        </div>
        
        {/* Badge Counter */}
        <div className="bg-white dark:bg-[#121212] px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400 shadow-sm">
            Total Pesan: <span className="text-gray-900 dark:text-white font-bold ml-1">{messages.length}</span>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="h-40 bg-gray-100 dark:bg-[#121212] rounded-2xl animate-pulse"></div>
            ))}
        </div>
      ) : messages.length === 0 ? (
        // Empty State
        <div className="text-center py-20 rounded-2xl border border-dashed border-gray-300 dark:border-white/10 bg-gray-50 dark:bg-[#121212]">
          <p className="text-gray-500 dark:text-gray-400">Belum ada pesan masuk.</p>
        </div>
      ) : (
        // List Pesan Grid Responsif
        <div className="grid grid-cols-1 gap-6">
          {messages.map((msg) => (
            <div 
                key={msg.id} 
                className="p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group border
                  bg-white border-gray-200 
                  dark:bg-[#121212] dark:border-white/10 dark:hover:border-blue-500/30"
            >
              
              {/* Header Card */}
              <div className="flex flex-col md:flex-row justify-between items-start mb-4 border-b border-gray-100 dark:border-white/5 pb-4 gap-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {msg.subject}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span>Dari:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{msg.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded border 
                      bg-gray-100 border-gray-200 text-gray-600
                      dark:bg-white/5 dark:border-white/10 dark:text-gray-400">
                      {msg.email}
                    </span>
                  </div>
                </div>

                <div className="text-left md:text-right w-full md:w-auto">
                    <span className="text-xs text-gray-500 block mb-1">Diterima pada</span>
                    <span className="text-xs font-bold px-2 py-1 rounded inline-block
                      bg-gray-100 text-gray-700
                      dark:bg-black/20 dark:text-gray-300">
                      {new Date(msg.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute:'2-digit' })}
                    </span>
                </div>
              </div>
              
              {/* Isi Pesan */}
              <div className="p-5 rounded-xl text-sm mb-6 leading-relaxed border font-light
                bg-gray-50 border-gray-100 text-gray-700
                dark:bg-black/20 dark:border-white/5 dark:text-gray-300">
                "{msg.message}"
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 justify-end">
                {/* Tombol Balas */}
                <a 
                  href={`mailto:${msg.email}?subject=Balasan: ${msg.subject}`}
                  className="px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition border
                    bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-600 hover:text-white
                    dark:bg-blue-600/10 dark:text-blue-400 dark:border-blue-600/20 dark:hover:bg-blue-600 dark:hover:text-white"
                >
                  ↩️ Balas Email
                </a>
                
                {/* Tombol Hapus */}
                <button 
                  onClick={() => handleDelete(msg.id)}
                  className="px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition border
                    bg-red-50 text-red-600 border-red-100 hover:bg-red-600 hover:text-white
                    dark:bg-red-600/10 dark:text-red-400 dark:border-red-600/20 dark:hover:bg-red-600 dark:hover:text-white"
                >
                  🗑️ Hapus
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}