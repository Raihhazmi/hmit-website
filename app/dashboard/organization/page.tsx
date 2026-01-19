'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function OrganizationDashboard() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTeam = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('organization')
      .select('*')
      .order('id', { ascending: true });
    
    if (data) setTeam(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus anggota ini dari struktur?")) return;
    const { error } = await supabase.from('organization').delete().eq('id', id);
    if (error) alert(error.message);
    else fetchTeam();
  };

  return (
    <div>
      {/* Header Adaptif */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Struktur Organisasi 👥</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Kelola anggota dan divisi HMIT.</p>
        </div>
        <Link 
          href="/dashboard/organization/create" 
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-purple-500/20 font-bold text-sm transition-all transform hover:scale-105 w-full md:w-auto text-center"
        >
          + Tambah Anggota
        </Link>
      </div>

      {/* Grid Anggota Adaptif */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
           <p className="text-gray-500 dark:text-gray-400 col-span-3 text-center py-10 animate-pulse">Memuat data pengurus...</p>
        ) : team.length === 0 ? (
           <p className="text-gray-500 dark:text-gray-400 col-span-3 text-center py-10">Belum ada data pengurus.</p>
        ) : (
           team.map((member) => (
            // Card Adaptif: Putih di Light, Hitam di Dark
            <div key={member.id} className="p-6 rounded-2xl flex gap-4 items-center shadow-sm hover:shadow-md transition-all duration-300 group border
              bg-white border-gray-200 
              dark:bg-[#121212] dark:border-white/10 dark:hover:border-purple-500/50">
              
              {/* Foto Profil Bulat */}
              <div className="w-16 h-16 flex-shrink-0 rounded-full overflow-hidden border-2 transition
                bg-gray-100 border-gray-200 group-hover:border-purple-500
                dark:bg-gray-800 dark:border-gray-700">
                {member.image_url ? (
                  <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">👤</div>
                )}
              </div>

              <div className="flex-grow min-w-0">
                <h3 className="font-bold text-lg truncate text-gray-900 dark:text-white">{member.name}</h3>
                <p className="text-sm font-medium truncate text-purple-600 dark:text-purple-400">{member.role}</p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded mt-1 inline-block border
                  bg-gray-100 text-gray-600 border-gray-200
                  dark:bg-white/5 dark:text-gray-400 dark:border-white/10">
                  {member.division}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                <Link 
                  href={`/dashboard/organization/${member.id}/edit`} 
                  className="w-8 h-8 flex items-center justify-center rounded-lg transition
                    bg-blue-50 text-blue-600 hover:bg-blue-100
                    dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                  title="Edit"
                >
                  ✏️
                </Link>
                <button 
                  onClick={() => handleDelete(member.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg transition
                    bg-red-50 text-red-600 hover:bg-red-100
                    dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                  title="Hapus"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}