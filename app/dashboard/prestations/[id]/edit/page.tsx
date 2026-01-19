'use client';

import { useEffect, useState, use } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload';

export default function EditPrestation({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); 
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    title: '', rank: '', event_name: '', student_name: '', year: '', image_url: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('prestations')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        alert('Data tidak ditemukan!');
        router.push('/dashboard/prestations');
      } else {
        setFormData(data);
        setLoading(false);
      }
    };
    if (id) fetchData();
  }, [id, router]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (url: string) => {
    setFormData({ ...formData, image_url: url });
  };

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('prestations')
      .update(formData)
      .eq('id', id);

    if (error) {
      alert("Gagal update: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/prestations');
      router.refresh();
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500 dark:text-gray-400">Mengambil data...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10">
              ←
          </button>
          <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Prestasi ✏️</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Update data kemenangan.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <form onSubmit={handleUpdate} className="space-y-6">
          
          <div className="p-6 rounded-xl border bg-gray-50 border-gray-200 dark:bg-black/20 dark:border-white/5">
            <label className="block text-sm font-bold mb-3 text-gray-700 dark:text-gray-300">Foto Dokumentasi</label>
            {formData.image_url && (
                <div className="relative w-32 h-32 mb-4 rounded-lg overflow-hidden border border-gray-300 dark:border-gray-700 group">
                    <img src={formData.image_url} alt="Current" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs text-white">
                        Ganti Foto
                    </div>
                </div>
            )}
            <ImageUpload folder="prestations" onUpload={handleImageUpload} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Judul Capaian</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Peringkat (Rank)</label>
              <input type="text" name="rank" value={formData.rank} onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Kompetisi / Event</label>
            <input type="text" name="event_name" value={formData.event_name} onChange={handleChange}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Pemenang / Tim</label>
              <input type="text" name="student_name" value={formData.student_name} onChange={handleChange}
                className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                  bg-white border-gray-200 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500
                  dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Tahun</label>
              <input type="number" name="year" value={formData.year} onChange={handleChange}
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
              {loading ? 'Menyimpan...' : 'Update Prestasi'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}