'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function ProjectsDashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. AMBIL DATA
  const fetchProjects = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('id', { ascending: false });
    
    if (data) setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 2. HAPUS DATA
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin mau hapus project ini?")) return;

    const { error } = await supabase.from('projects').delete().eq('id', id);

    if (error) alert("Gagal menghapus: " + error.message);
    else fetchProjects();
  };

  return (
    <div>
      {/* Header Adaptif */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Manajemen Project 💻</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Showcase karya terbaik mahasiswa.</p>
        </div>
        <Link 
          href="/dashboard/projects/create" 
          className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-blue-500/20 font-bold text-sm transition-all transform hover:scale-105 w-full md:w-auto text-center"
        >
          + Tambah Project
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
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Judul Project</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pembuat</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tech Stack</th>
                <th className="p-5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/5">
                {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500 dark:text-gray-400 animate-pulse">Loading...</td></tr>
                ) : projects.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500 dark:text-gray-400">Belum ada project.</td></tr>
                ) : (
                projects.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    
                    {/* Foto Thumbnail */}
                    <td className="p-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-black relative group">
                            {item.image_url ? (
                            <img src={item.image_url} alt="Project" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                            ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Pic</div>
                            )}
                        </div>
                    </td>

                    <td className="p-4 font-bold text-gray-900 dark:text-white">{item.title}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-300 text-sm">{item.author}</td>
                    
                    {/* Tech Stack Chips */}
                    <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                        {item.tech_stack?.slice(0, 3).map((tech: string, i: number) => (
                            <span key={i} className="text-[10px] font-bold px-2 py-1 rounded border
                              bg-blue-50 text-blue-600 border-blue-200
                              dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20">
                            {tech}
                            </span>
                        ))}
                        {item.tech_stack?.length > 3 && (
                            <span className="text-gray-500 dark:text-gray-400 text-[10px] px-1">+{item.tech_stack.length - 3}</span>
                        )}
                        </div>
                    </td>
                    
                    {/* Tombol Aksi */}
                    <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                            <Link 
                            href={`/dashboard/projects/${item.id}/edit`} 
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