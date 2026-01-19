'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function ActivitiesDashboard() {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. AMBIL DATA
  const fetchActivities = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('activities')
      .select('*')
      .order('id', { ascending: false });
    
    if (data) setActivities(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // 2. HAPUS DATA
  const handleDelete = async (id: number) => {
    const confirm = window.confirm("Yakin mau hapus kegiatan ini?");
    if (!confirm) return;

    const { error } = await supabase
      .from('activities')
      .delete()
      .eq('id', id);

    if (error) {
      alert("Gagal menghapus: " + error.message);
    } else {
      fetchActivities(); 
    }
  };

  return (
    <div>
      {/* Header Adaptif */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Manajemen Kegiatan 📅</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Kelola daftar event dan aktivitas HMIT.</p>
        </div>
        <Link 
          href="/dashboard/activities/create" 
          className="bg-gradient-to-r from-[#FF6B00] to-orange-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-orange-500/20 font-bold text-sm transition-all transform hover:scale-105 w-full md:w-auto text-center"
        >
          + Tambah Baru
        </Link>
      </div>

      {/* Tabel Adaptif */}
      <div className="rounded-2xl shadow-sm border overflow-hidden
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl"
      >
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200 dark:bg-white/5 dark:border-white/10">
                <tr>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Foto</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Judul Kegiatan</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tanggal</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Kategori</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/5">
                {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500 dark:text-gray-400 animate-pulse">Sedang memuat data...</td></tr>
                ) : activities.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500 dark:text-gray-400">Belum ada data kegiatan.</td></tr>
                ) : (
                activities.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    
                    {/* KOLOM FOTO */}
                    <td className="p-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-black relative group">
                            {item.image_url ? (
                            <img 
                                src={item.image_url} 
                                alt="Foto" 
                                className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                            />
                            ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                                No Pic
                            </div>
                            )}
                        </div>
                    </td>

                    <td className="p-4 font-bold text-gray-900 dark:text-white">{item.title}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400 text-sm whitespace-nowrap">{item.date}</td>
                    <td className="p-4">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                            item.category === 'Event' ? 'bg-purple-100 text-purple-600 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20' :
                            item.category === 'Workshop' ? 'bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' :
                            item.category === 'Lomba' ? 'bg-orange-100 text-orange-600 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20' :
                            'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-500/10 dark:text-gray-400 dark:border-gray-500/20'
                        }`}>
                        {item.category}
                        </span>
                    </td>

                    {/* KOLOM AKSI */}
                    <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                        <Link 
                            href={`/dashboard/activities/${item.id}/edit`} 
                            className="bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 p-2 rounded-lg transition dark:bg-blue-500/10 dark:hover:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/20"
                            title="Edit"
                        >
                            ✏️
                        </Link>
                        <button 
                            onClick={() => handleDelete(item.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 p-2 rounded-lg transition dark:bg-red-500/10 dark:hover:bg-red-500/20 dark:text-red-400 dark:border-red-500/20"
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