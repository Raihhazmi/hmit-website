'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload';

export default function CreateProject() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '', description: '', author: '', demo_link: '#', tech_input: '', image_url: ''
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

    const techArray = formData.tech_input.split(',').map(t => t.trim());

    const { error } = await supabase
      .from('projects')
      .insert([
        {
          title: formData.title,
          description: formData.description,
          author: formData.author,
          demo_link: formData.demo_link,
          tech_stack: techArray,
          image_url: formData.image_url
        }
      ]);

    if (error) {
      alert("Gagal: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/projects');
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
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tambah Project Baru</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Upload karya mahasiswa terbaru.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Upload Foto */}
          <div className="p-6 rounded-xl border bg-gray-50 border-gray-200 dark:bg-black/20 dark:border-white/5">
              <label className="block text-sm font-bold mb-3 text-gray-700 dark:text-gray-300">Cover Project</label>
              <ImageUpload folder="projects" onUpload={handleImageUpload} />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Project</label>
            <input type="text" name="title" required onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="Contoh: E-Voting App" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Pembuat</label>
                <input type="text" name="author" required onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
                placeholder="Kelompok 3 / Nama Mahasiswa" />
            </div>
            <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Tech Stack (Pisahkan koma)</label>
                <input type="text" name="tech_input" required onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
                placeholder="React, NextJS, Supabase" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Link Demo (Opsional)</label>
            <input type="text" name="demo_link" onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="https://..." />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Deskripsi Singkat</label>
            <textarea name="description" required rows={3} onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1 resize-none
                bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white"
              placeholder="Jelaskan fitur utama aplikasi ini..."></textarea>
          </div>

          <div className="pt-4 flex gap-4">
             <button type="button" onClick={() => router.back()} 
                className="px-6 py-3 rounded-xl font-bold transition text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5">
                Batal
             </button>
             <button type="submit" disabled={loading} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 flex-grow md:flex-grow-0">
               {loading ? 'Menyimpan...' : 'Simpan Project'}
             </button>
          </div>

        </form>
      </div>
    </div>
  );
}