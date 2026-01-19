'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Image from 'next/image';

interface Props {
  onUpload: (url: string) => void; // Fungsi untuk kirim URL ke form induk
  folder: string; // Mau simpan di folder apa? (activities/projects/dll)
}

export default function ImageUpload({ onUpload, folder }: Props) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!e.target.files || e.target.files.length === 0) {
        throw new Error('Pilih gambar dulu!');
      }

      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`; // Nama file acak biar gak bentrok
      const filePath = `${folder}/${fileName}`;

      // 1. Upload ke Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('hmit-storage')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // 2. Ambil URL Publiknya
      const { data } = supabase.storage.from('hmit-storage').getPublicUrl(filePath);
      
      const publicUrl = data.publicUrl;
      
      // 3. Simpan ke state preview & kirim ke form induk
      setPreview(publicUrl);
      onUpload(publicUrl);

    } catch (error: any) {
      alert('Gagal upload: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-bold text-gray-700 mb-2">Upload Foto</label>
      
      <div className="flex items-center gap-4">
        {/* Preview Gambar */}
        {preview ? (
          <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-300">
            <Image src={preview} alt="Preview" fill className="object-cover" />
          </div>
        ) : (
          <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs border border-dashed border-gray-300">
            No Image
          </div>
        )}

        {/* Tombol Input */}
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100
            "
          />
          {uploading && <p className="text-xs text-blue-600 mt-1">Mengupload...</p>}
        </div>
      </div>
    </div>
  );
}