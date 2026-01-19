'use client';

import { useEffect, useState, use } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload';

export default function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); 
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    title: '', description: '', author: '', demo_link: '', image_url: '', tech_input: ''
  });

  // 1. AMBIL DATA LAMA
  useEffect(() => {
    const fetchProject = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        alert('Project tidak ditemukan!');
        router.push('/dashboard/projects');
      } else {
        const techString = data.tech_stack ? data.tech_stack.join(', ') : '';
        
        setFormData({
            title: data.title || '',
            description: data.description || '',
            author: data.author || '',
            demo_link: data.demo_link || '', 
            image_url: data.image_url || '',
            tech_input: techString 
        });
        setLoading(false);
      }
    };
    if (id) fetchProject();
  }, [id, router]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const techArray = formData.tech_input.split(',').map(t => t.trim());

    const { error } = await supabase
      .from('projects')
      .update({
        title: formData.title,
        description: formData.description,
        author: formData.author,
        demo_link: formData.demo_link, 
        image_url: formData.image_url,
        tech_stack: techArray
      })
      .eq('id', id);

    if (error) {
      alert("Gagal update: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/projects');
      router.refresh();
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500 dark:text-gray-400 animate-pulse">Mengambil data project...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10">
              ←
          </button>
          <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Project ✏️</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Update informasi karya mahasiswa.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <form onSubmit={handleUpdate} className="space-y-6">
          
          {/* FOTO PROJECT */}
          <div className="p-6 rounded-xl border bg-gray-50 border-gray-200 dark:bg-black/20 dark:border-white/5">
            <label className="block text-sm font-bold mb-3 text-gray-700 dark:text-gray-300">Foto Sampul</label>
            {formData.image_url && (
                <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden border border-gray-300 dark:border-gray-700 group">
                    <img src={formData.image_url} alt="Current" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-sm text-white font-bold">
                        Preview Saat Ini
                    </div>
                </div>
            )}
            <ImageUpload folder="projects" onUpload={(url) => setFormData({...formData, image_url: url})} />
          </div>

          {/* INPUT FIELDS */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Project</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Pembuat</label>
                <input type="text" name="author" value={formData.author} onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
            </div>
            <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Tech Stack (Koma)</label>
                <input type="text" name="tech_input" value={formData.tech_input} onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
                placeholder="Contoh: React, NextJS, CSS" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Link Demo</label>
            <input type="text" name="demo_link" value={formData.demo_link} onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" 
              placeholder="https://..." />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Deskripsi</label>
            <textarea name="description" rows={4} value={formData.description} onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1 resize-none
                bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-blue-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white"></textarea>
          </div>

          <div className="pt-4 flex gap-4">
            <button type="button" onClick={() => router.back()} 
                className="px-6 py-3 rounded-xl font-bold transition text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5">
              Batal
            </button>
            <button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/20 transition flex-grow md:flex-grow-0">
              {loading ? 'Menyimpan...' : 'Update Project'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}