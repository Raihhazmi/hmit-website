'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload';

export default function CreatePrestation() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',        
    rank: '',         
    event_name: '',   
    student_name: '', 
    year: new Date().getFullYear().toString(),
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

    const { error } = await supabase
      .from('prestations')
      .insert([formData]);

    if (error) {
      alert("Gagal: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/prestations');
      router.refresh();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10">
              ←
          </button>
          <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Catat Prestasi Baru</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Tambahkan pencapaian mahasiswa.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Upload Foto */}
          <div className="p-6 rounded-xl border bg-gray-50 border-gray-200 dark:bg-black/20 dark:border-white/5">
              <label className="block text-sm font-bold mb-3 text-gray-700 dark:text-gray-300">Foto Dokumentasi / Piala</label>
              <ImageUpload folder="prestations" onUpload={handleImageUpload} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Judul Capaian</label>
              <input type="text" name="title" required onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
                placeholder="Juara 1 Web Design" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Peringkat (Rank)</label>
              <input type="text" name="rank" required onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
                placeholder="Gold Medal / 1st Place" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Kompetisi / Event</label>
            <input type="text" name="event_name" required onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="Gemastik 2025" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Pemenang / Tim</label>
              <input type="text" name="student_name" required onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
                placeholder="Tim HMIT Alpha" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Tahun</label>
              <input type="number" name="year" required value={formData.year} onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
            </div>
          </div>

          <div className="pt-4 flex gap-4">
             <button type="button" onClick={() => router.back()} 
                className="px-6 py-3 rounded-xl font-bold transition text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5">
                Batal
             </button>
             <button type="submit" disabled={loading} className="bg-yellow-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-yellow-700 transition shadow-lg shadow-yellow-900/20 flex-grow md:flex-grow-0">
               {loading ? 'Menyimpan...' : 'Simpan Prestasi'}
             </button>
          </div>

        </form>
      </div>
    </div>
  );
}