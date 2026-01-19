'use client';

import { useEffect, useState, use } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/app/components/ImageUpload';

export default function EditMember({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); 
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({ 
    name: '', role: '', division: '', image_url: '' 
  });

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('organization')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        alert('Data tidak ditemukan!');
        router.push('/dashboard/organization');
      } else {
        setFormData(data);
        setLoading(false);
      }
    };
    if (id) fetchData();
  }, [id, router]);

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('organization')
      .update(formData)
      .eq('id', id);

    if (error) {
      alert("Gagal update: " + error.message);
      setLoading(false);
    } else {
      router.push('/dashboard/organization');
      router.refresh();
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500 dark:text-gray-400">Loading data...</div>;

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10">
              ←
          </button>
          <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Pengurus ✏️</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Update data anggota.</p>
          </div>
      </div>

      <div className="rounded-2xl shadow-sm border p-8
        bg-white border-gray-200 
        dark:bg-[#121212] dark:border-white/10 dark:shadow-xl">
        
        <form onSubmit={handleUpdate} className="space-y-6">
          
          {/* Foto Preview & Upload */}
          <div className="p-6 rounded-xl border flex flex-col items-center text-center
            bg-gray-50 border-gray-200 
            dark:bg-black/20 dark:border-white/5">
            {formData.image_url && (
              <img src={formData.image_url} alt="Current" className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-purple-500/50" />
            )}
            <ImageUpload folder="members" onUpload={(url) => setFormData({...formData, image_url: url})} />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Nama Lengkap</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-purple-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Jabatan</label>
            <input type="text" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1
                bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-purple-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white" />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">Divisi</label>
            <select value={formData.division} onChange={(e) => setFormData({...formData, division: e.target.value})}
              className="w-full p-3 rounded-xl outline-none transition border focus:ring-1 appearance-none
                bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-purple-500
                dark:bg-[#1a1a1a] dark:border-gray-800 dark:text-white">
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
               {loading ? 'Menyimpan...' : 'Update Perubahan'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}