'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function PrestationsDashboard() {
  const [prestations, setPrestations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. AMBIL DATA
  const fetchPrestations = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('prestations')
      .select('*')
      .order('id', { ascending: false });
    
    if (data) setPrestations(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPrestations();
  }, []);

  // 2. HAPUS DATA
  const handleDelete = async (id: number) => {
    if (!confirm("Hapus data prestasi ini?")) return;

    const { error } = await supabase.from('prestations').delete().eq('id', id);

    if (error) alert("Gagal: " + error.message);
    else fetchPrestations();
  };

  return (
    <div>
      {/* Header Adaptif */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Daftar Prestasi 🏆</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Rekam jejak kemenangan mahasiswa HMIT.</p>
        </div>
        <Link 
          href="/dashboard/prestations/create" 
          className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-yellow-500/20 font-bold text-sm transition-all transform hover:scale-105 w-full md:w-auto text-center"
        >
          + Tambah Prestasi
        </Link>
      </div>

      {/* Tabel Adaptif */}
      <div className="rounded-2xl shadow-sm border overflow-hidden
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200 dark:bg-white/5 dark:border-white/10">
                <tr>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Foto</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Judul / Juara</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Event</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pemenang</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/5">
                {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500 dark:text-gray-400 animate-pulse">Loading...</td></tr>
                ) : prestations.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500 dark:text-gray-400">Belum ada prestasi.</td></tr>
                ) : (
                prestations.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    
                    {/* Foto Thumbnail */}
                    <td className="p-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-black relative group">
                            {item.image_url ? (
                            <img src={item.image_url} alt="Prestasi" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                            ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Pic</div>
                            )}
                        </div>
                    </td>

                    <td className="p-4">
                        <div className="font-bold text-gray-900 dark:text-white">{item.title}</div>
                        <div className="text-[10px] font-bold px-2 py-0.5 rounded mt-1 inline-block border
                          bg-yellow-50 text-yellow-600 border-yellow-200
                          dark:bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-500/20">
                        {item.rank}
                        </div>
                    </td>
                    <td className="p-4 text-sm text-gray-600 dark:text-gray-300">
                        {item.event_name} 
                        <span className="text-xs block mt-0.5 text-gray-400 dark:text-gray-500">{item.year}</span>
                    </td>
                    <td className="p-4 text-sm text-gray-600 dark:text-gray-300">{item.student_name}</td>
                    
                    {/* Tombol Aksi */}
                    <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                            <Link 
                            href={`/dashboard/prestations/${item.id}/edit`} 
                            className="w-8 h-8 flex items-center justify-center rounded-lg transition
                              bg-blue-50 text-blue-600 hover:bg-blue-100
                              dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                            title="Edit"
                            >
                            ✏️
                            </Link>
                            <button 
                            onClick={() => handleDelete(item.id)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg transition
                              bg-red-50 text-red-600 hover:bg-red-100
                              dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                            title="Hapus"
                            >
                            🗑️
                            </button>
                        </div>
                    </td>
                    </tr>
                ))
                )}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}