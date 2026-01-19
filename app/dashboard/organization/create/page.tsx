'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload'; 

export default function CreateMember() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: '', 
    role: '', 
    division: '',
    image_url: '' 
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (url: string) => {
    setFormData({ ...formData, image_url: url });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('organization').insert([formData]);

    if (error) {
      alert("Gagal: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/organization');
      router.refresh();
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10">
              ←
          </button>
          <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tambah Pengurus</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Input data anggota baru.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Upload Foto Profil */}
          <div className="p-6 rounded-xl border flex flex-col items-center
            bg-gray-50 border-gray-200 
            dark:bg-black/20 dark:border-white/5">
            <label className="text-sm font-bold mb-3 w-full text-left text-gray-700 dark:text-gray-300">Foto Profil</label>
            <div className="w-full">
                <ImageUpload folder="members" onUpload={handleImageUpload} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Lengkap</label>
            <input type="text" name="name" required onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-purple-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="Budi Santoso" />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Jabatan (Role)</label>
            <input type="text" name="role" required onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-purple-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="Ketua Himpunan / Staff" />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Divisi</label>
            <select name="division" required onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1 appearance-none
                bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-purple-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white">
              <option value="">Pilih Divisi</option>
              <option value="BPH">Badan Pengurus Harian (BPH)</option>
              <option value="RISTEK">Riset dan Teknologi (RISTEK)</option>
              <option value="HUKES">Hubungan Kerjasama (HUKES)</option>
              <option value="KEWISHAN">Kewirausahaan (KEWISHAN)</option>
              <option value="BDK">Branding Digital Kreatif (BDK)</option>
              <option value="KEMHAS">Kemahasiswaan (KEMHAS)</option>
            </select>
          </div>

          <div className="pt-4 flex gap-4">
             <button type="button" onClick={() => router.back()} 
                className="px-6 py-3 rounded-xl font-bold transition text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5">
                Batal
             </button>
             <button type="submit" disabled={loading} className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-700 transition shadow-lg shadow-purple-900/20 flex-grow">
               {loading ? 'Menyimpan...' : 'Simpan Anggota'}
             </button>
          </div>

        </form>
      </div>
    </div>
  );
}