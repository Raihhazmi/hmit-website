import { supabase } from "@/lib/supabaseClient";
import ProjectShowcase from "@/app/components/ProjectShowcase"; 

export default async function ProjectsPage() {
  
  // Ambil data projects dari Supabase
  const { data: projects } = await supabase.from('projects').select('*').order('id', { ascending: false });

  return (
    // PERBAIKAN: Gunakan 'bg-theme-gradient' agar background berubah sesuai tema
    <main className="min-h-screen bg-theme-gradient transition-colors duration-300">
      
      {/* Header Section */}
      <section className="relative py-20 px-6 overflow-hidden">
         
         {/* Background Ornamen (Hanya Dark Mode) */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 dark:opacity-10 transition-opacity"></div>
         <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl opacity-0 dark:opacity-10 transition-opacity"></div>

         <div className="max-w-6xl mx-auto relative z-10 text-center">
            <span className="text-[#FF6B00] font-bold tracking-[0.2em] uppercase text-sm mb-4 block w-max px-3 py-1 rounded-full backdrop-blur-sm mx-auto border bg-orange-50 border-orange-200 dark:bg-white/5 dark:border-orange-500/20">
              Showcase
            </span>
            
            {/* Judul: Hitam di Light, Putih di Dark */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-sm text-gray-900 dark:text-white">
              Karya Mahasiswa <span className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-sm text-white dark:text-[#FF6B00]">HMIT.</span>
            </h1>
            
            {/* Deskripsi: Abu Gelap di Light, Abu Terang di Dark */}
            <p className="max-w-2xl mx-auto text-lg font-light leading-relaxed text-gray-600 dark:text-gray-300">
              Jelajahi inovasi dan kreativitas mahasiswa IT melalui berbagai proyek aplikasi, web, dan teknologi yang telah dikembangkan.
            </p>
         </div>
      </section>

      {/* Content Section */}
      <section className="px-6 pb-24 relative z-10">
        <div className="max-w-6xl mx-auto">
           {/* Panggil Component Client */}
           <ProjectShowcase projects={projects || []} />
        </div>
      </section>

    </main>
  );
}