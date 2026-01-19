'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload'; 

export default function CreateActivity() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '', description: '', date: '', location: '', category: 'Event', image_url: ''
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

    const { error } = await supabase.from('activities').insert([formData]);

    if (error) {
      alert("Gagal menyimpan: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/activities');
      router.refresh();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10 transition flex items-center justify-center">
              ←
          </button>
          <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tambah Kegiatan Baru</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Isi detail kegiatan di bawah ini.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* UPLOAD FOTO */}
          <div className="p-6 rounded-xl border bg-gray-50 border-gray-200 dark:bg-black/20 dark:border-white/5">
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Foto Sampul (Cover)</label>
              <ImageUpload folder="activities" onUpload={handleImageUpload} />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nama Kegiatan</label>
            <input 
              type="text" name="title" required onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-[#FF6B00] focus:ring-[#FF6B00]
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="Contoh: Seminar Nasional"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Kategori</label>
              <select 
                name="category" onChange={handleChange} 
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1 appearance-none
                  bg-white border-gray-200 text-gray-900 focus:border-[#FF6B00] focus:ring-[#FF6B00]
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white"
              >
                <option value="Event">Event</option>
                <option value="Workshop">Workshop</option>
                <option value="Rapat">Rapat</option>
                <option value="Lomba">Lomba</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Tanggal</label>
              <input 
                type="date" name="date" required onChange={handleChange} 
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-[#FF6B00] focus:ring-[#FF6B00]
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white [color-scheme:light] dark:[color-scheme:dark]" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Lokasi</label>
            <input 
              type="text" name="location" required onChange={handleChange} 
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-[#FF6B00] focus:ring-[#FF6B00]
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="Contoh: Aula Kampus / Zoom"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Deskripsi</label>
            <textarea 
              name="description" required rows={5} onChange={handleChange} 
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1 resize-none
                bg-white border-gray-200 text-gray-900 focus:border-[#FF6B00] focus:ring-[#FF6B00]
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white"
              placeholder="Jelaskan detail kegiatannya..."
            ></textarea>
          </div>
          
          <div className="pt-4 flex gap-4">
             <button 
                type="button" onClick={() => router.back()}
                className="px-6 py-3 rounded-xl font-bold transition
                  text-gray-600 hover:text-gray-900 hover:bg-gray-100
                  dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
             >
                Batal
             </button>
             <button 
                type="submit" disabled={loading} 
                className="bg-[#FF6B00] text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/20 flex-grow md:flex-grow-0"
            >
                {loading ? 'Menyimpan...' : 'Simpan Kegiatan'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}