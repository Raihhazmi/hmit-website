'use client';

import { useState } from 'react';

interface Props {
  title: string;
  subtitle: string;
  data: any[];
  type: 'activity' | 'prestation';
}

export default function InteractiveSlider({ title, subtitle, data, type }: Props) {
  const [selectedItem, setSelectedItem] = useState<any>(null);

  return (
    <section className="py-8 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER SECTION (ADAPTIF) --- */}
        <div className="flex justify-between items-end mb-8 px-2">
          <div>
            {/* Judul: Hitam di Light, Putih di Dark */}
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
            {/* Subtitle: Abu gelap di Light, Abu terang di Dark */}
            <p className="text-gray-600 dark:text-gray-400 mt-2">{subtitle}</p>
          </div>
          <span className="text-xs text-gray-500 font-medium animate-pulse hidden md:block">
            Arahkan kursor ke kartu untuk melihat detail →
          </span>
        </div>

        {/* --- HORIZONTAL SCROLL CONTAINER --- */}
        <div className="flex overflow-x-auto gap-8 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
          
          {data.length === 0 ? (
            <div className="w-full text-center py-10 text-gray-500 border border-dashed border-gray-300 dark:border-gray-800 rounded-xl">
              Belum ada data.
            </div>
          ) : (
            data.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedItem(item)}
                // === CARD CONTAINER UTAMA (ADAPTIF) ===
                // Light: Putih, Border Abu | Dark: Hitam, Border Putih Tipis
                className="
                  group relative 
                  min-w-[300px] w-[300px] h-[400px] 
                  snap-center cursor-pointer
                  bg-white dark:bg-[#121212]
                  rounded-2xl 
                  overflow-hidden
                  [perspective:1000px]
                  shadow-lg border border-gray-200 dark:border-white/10
                  transition-all duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
                  hover:scale-105 hover:shadow-[0_8px_16px_rgba(255,107,0,0.2)]
                  z-0 hover:z-20
                "
              >
                
                {/* === LAYER 1: TAMPILAN AWAL (COVER/IMAGE) === */}
                <div className="
                  w-full h-full 
                  transition-all duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
                  group-hover:scale-0 group-hover:opacity-0
                ">
                  <div className="h-full relative">
                      {/* Overlay Gradasi Hitam (Agar teks cover tetap terbaca di atas gambar) */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 pointer-events-none"/>
                      
                      {item.image_url ? (
                        <img src={item.image_url} alt="Cover" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100 dark:bg-gray-900 flex-col">
                           <span className="text-4xl mb-2 opacity-30">{type === 'activity' ? '📷' : '🏆'}</span>
                           <span className="text-xs">No Image</span>
                        </div>
                      )}
                      
                      {/* Text Cover (Judul di Bawah) */}
                      <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                        {type === 'activity' ? (
                           <span className="bg-[#FF6B00] text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold mb-2 inline-block shadow-md">
                              {item.category}
                           </span>
                        ) : (
                           <span className="bg-blue-600 text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold mb-2 inline-block shadow-md">
                              {item.rank}
                           </span>
                        )}

                        {/* Judul di Cover selalu Putih karena ada overlay hitam */}
                        <h3 className="text-white font-bold text-2xl leading-tight drop-shadow-md line-clamp-2">
                           {item.title}
                        </h3>

                        {type === 'activity' ? (
                           <p className="text-gray-300 text-xs mt-2 font-medium">📅 {item.date}</p>
                        ) : (
                           <div className="flex items-center justify-between mt-2">
                              <p className="text-gray-300 text-xs font-medium truncate pr-2">{item.event_name}</p>
                              <p className="text-[#FF6B00] text-xs font-bold whitespace-nowrap">{item.year}</p>
                           </div>
                        )}
                      </div>
                  </div>
                </div>

                {/* === LAYER 2: KONTEN DETAIL (MUNCUL DARI BAWAH) === */}
                <div className="
                  absolute inset-0 
                  w-full h-full 
                  bg-white dark:bg-[#1a1a1a]
                  p-6 
                  flex flex-col items-center justify-center text-center
                  box-border
                  origin-bottom 
                  [transform:rotateX(-90deg)] 
                  group-hover:[transform:rotateX(0deg)]
                  transition-all duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
                ">
                  <h4 className="text-orange-500 font-bold text-sm uppercase mb-2 tracking-widest">
                    {type === 'activity' ? 'Detail Kegiatan' : 'Detail Prestasi'}
                  </h4>
                  
                  {/* Judul Detail: Hitam di Light, Putih di Dark */}
                  <p className="text-gray-900 dark:text-white font-bold text-xl mb-4 line-clamp-2 leading-snug">
                    {item.title}
                  </p>
                  
                  <div className="w-10 h-1 bg-gray-200 dark:bg-gray-700 mb-4 rounded-full"></div>

                  {/* Deskripsi: Abu di Light, Abu terang di Dark */}
                  <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-4 leading-relaxed">
                    {item.description || "Klik kartu ini untuk melihat informasi lebih lengkap mengenai dokumentasi dan detail lainnya."}
                  </p>
                  
                  <button className="mt-6 text-xs text-white font-bold bg-black dark:bg-white dark:text-black px-6 py-2 rounded-full hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500 dark:hover:text-white transition shadow-lg">
                    Lihat Selengkapnya
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
      </div>

      {/* --- MODAL / POPUP DETAIL --- */}
      {selectedItem && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#1a1a1a] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedItem(null); }}
              className="absolute top-4 right-4 bg-gray-200 dark:bg-black/50 text-gray-800 dark:text-white p-2 rounded-full hover:bg-red-500 hover:text-white transition z-10"
            >
              ✕
            </button>
            
            <div className="max-h-[85vh] overflow-y-auto">
              {selectedItem.image_url && (
                <div className="w-full h-64 md:h-80 bg-gray-100 dark:bg-gray-800 relative">
                  <img src={selectedItem.image_url} className="w-full h-full object-cover" />
                </div>
              )}
              
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {type === 'activity' ? (
                      <span className="bg-[#FF6B00] text-white text-xs font-bold px-3 py-1 rounded-full">{selectedItem.category}</span>
                  ) : (
                      <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{selectedItem.rank}</span>
                  )}
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{selectedItem.title}</h2>
                
                {type === 'prestation' && (
                  <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4 border-b border-gray-100 dark:border-white/10 pb-4">
                      <span>🏆 {selectedItem.event_name}</span>
                      <span>👤 {selectedItem.student_name}</span>
                      <span>📅 {selectedItem.year}</span>
                  </div>
                )}

                <div className="prose text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {selectedItem.description || "Tidak ada deskripsi tambahan."}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10" onClick={() => setSelectedItem(null)}></div>
        </div>
      )}
    </section>
  );
}