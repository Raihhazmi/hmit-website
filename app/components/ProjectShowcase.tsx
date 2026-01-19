'use client';

import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  author: string;
  image_url?: string;
  demo_url?: string;
  repo_url?: string;
}

export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      {/* --- GRID PROJECTS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects?.map((item) => (
          <div 
            key={item.id} 
            onClick={() => setSelectedProject(item)}
            // CARD ADAPTIF:
            // Light: bg-white, border-gray-200
            // Dark: bg-[#121212], border-gray-800
            className="group rounded-2xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer flex flex-col h-full bg-white border-gray-200 dark:bg-[#121212] dark:border-gray-800 dark:hover:border-[#FF6B00]/50"
          >
            
            {/* GAMBAR PROJECT */}
            <div className="h-48 w-full relative overflow-hidden bg-gray-100 dark:bg-gray-900">
              {item.image_url ? (
                <img 
                  src={item.image_url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 dark:grayscale dark:group-hover:grayscale-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-700">
                  <span className="text-4xl mb-2 opacity-50">💻</span>
                  <span className="text-xs font-medium">No Preview</span>
                </div>
              )}
              
              {/* Overlay Gradient (Agar badge author terbaca) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 dark:from-[#121212] dark:opacity-80"></div>
              
              {/* Floating Author Badge */}
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-gray-200 dark:border-white/10 text-xs font-bold flex items-center gap-2 text-gray-800 dark:text-white shadow-sm">
                <span>👤 {item.author}</span>
              </div>
            </div>

            {/* KONTEN KARTU */}
            <div className="p-6 flex flex-col flex-grow">
              {/* Judul: Hitam -> Putih */}
              <h3 className="font-bold text-xl mb-3 transition-colors line-clamp-1 text-gray-900 group-hover:text-[#FF6B00] dark:text-white">
                {item.title}
              </h3>
              
              {/* Deskripsi: Abu -> Abu Terang */}
              <p className="text-sm mb-6 line-clamp-3 leading-relaxed flex-grow text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
              
              {/* Tech Stack (Tags) */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {item.tech_stack?.slice(0, 3).map((tech, index) => (
                  <span key={index} className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-gray-100 text-gray-600 border border-gray-200 dark:bg-white/5 dark:text-gray-300 dark:border-white/10">
                    {tech}
                  </span>
                ))}
                {item.tech_stack?.length > 3 && (
                  <span className="px-2 py-1 text-[10px] font-bold text-gray-500 dark:text-gray-500">+ {item.tech_stack.length - 3}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- MODAL / POPUP DETAIL --- */}
      {selectedProject && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          
          {/* Container Modal Adaptif */}
          <div className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col bg-white dark:bg-[#1a1a1a]">
            
            {/* Header Modal (Gambar) */}
            <div className="relative h-64 md:h-80 w-full shrink-0 bg-gray-200 dark:bg-gray-900">
               {selectedProject.image_url ? (
                  <img src={selectedProject.image_url} className="w-full h-full object-cover" />
               ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl text-gray-400 dark:text-white/20">💻</div>
               )}
               
               <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#FF6B00] transition backdrop-blur-sm bg-white/50 text-black dark:bg-black/50 dark:text-white"
              >
                ✕
              </button>
              
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 md:p-8">
                 <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-md">{selectedProject.title}</h2>
                 <div className="flex items-center gap-3 text-white/90 text-sm">
                    <span>Oleh: <strong className="text-[#FF6B00]">{selectedProject.author}</strong></span>
                 </div>
              </div>
            </div>

            {/* Body Modal (Scrollable) */}
            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                 {selectedProject.tech_stack?.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                       {tech}
                    </span>
                 ))}
              </div>

              {/* Judul & Deskripsi Adaptif */}
              <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">Tentang Proyek</h3>
              <p className="leading-relaxed whitespace-pre-line mb-8 text-gray-600 dark:text-gray-300">
                 {selectedProject.description || "Tidak ada deskripsi detail."}
              </p>

              {/* Action Buttons */}
              <div className="flex gap-4 border-t pt-6 border-gray-100 dark:border-white/10">
                 {selectedProject.demo_url && (
                    <a 
                      href={selectedProject.demo_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-[#FF6B00] text-white px-6 py-3 rounded-full font-bold hover:bg-orange-700 transition flex-1 text-center shadow-lg shadow-orange-500/30"
                    >
                       🚀 Lihat Demo Live
                    </a>
                 )}
                 {selectedProject.repo_url && (
                    <a 
                      href={selectedProject.repo_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full font-bold transition flex-1 text-center border bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-200 dark:bg-white/10 dark:text-white dark:border-white/10 dark:hover:bg-white/20"
                    >
                       👾 Source Code
                    </a>
                 )}
              </div>
            </div>

          </div>
          
          {/* Close on click outside */}
          <div className="absolute inset-0 -z-10" onClick={() => setSelectedProject(null)}></div>
        </div>
      )}
    </>
  );
}