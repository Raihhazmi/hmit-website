import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import InteractiveSlider from "@/app/components/InteractiveSlider";

// --- DATA TECH STACK ---
const techStack = [
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg", className: "bg-white rounded-full p-1" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Kotlin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
  { name: "Appwrite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/appwrite/appwrite-original.svg" },
  { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
  
];

export default async function Home() {
  
  // FETCH DATA
  const [activities, prestations] = await Promise.all([
    supabase.from('activities').select('*').order('date', { ascending: false }).limit(10),
    supabase.from('prestations').select('*').limit(10)
  ]);

  return (
    // PERBAIKAN 1: Gunakan 'bg-theme-gradient' (class custom kita) agar ikut tema
    <main className="min-h-screen bg-theme-gradient transition-colors duration-300">
      
      {/* --- SECTION 1: HERO BANNER --- */}
      <section className="relative bg-transparent py-24 md:py-32 px-6 overflow-hidden">
        
        {/* Ornamen blur (Hanya muncul di Dark Mode agar Light Mode tetap bersih) */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 dark:opacity-20 transition-opacity duration-500"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-0 dark:opacity-20 transition-opacity duration-500"></div>

        <div className="max-w-6xl mx-auto relative z-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            {/* Teks Adaptif: Text Hitam di Light, Putih di Dark */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
              Membangun Masa Depan <span className="text-[#f05400]">Digital.</span>
            </h1>
            <p className="text-lg mb-8 leading-relaxed max-w-lg text-gray-600 dark:text-gray-300">
              Himpunan Mahasiswa IT adalah tempat kolaborasi, inovasi, dan pengembangan diri untuk mencetak talenta teknologi masa depan.
            </p>
            
            <div className="flex gap-4 justify-center md:justify-start">
              <Link href="/projects" className="bg-[#FF6B00] text-white px-8 py-3 rounded-full font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-500/30">
                Lihat Karya
              </Link>
              {/* Tombol Outline Adaptif */}
              <Link href="/about" className="px-8 py-3 rounded-full font-bold transition backdrop-blur-sm border bg-white/50 border-gray-300 text-gray-700 hover:bg-gray-100 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20">
                Tentang Kami
              </Link>
            </div>
          </div>
          
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-80 h-80 md:w-[400px] md:h-[400px] group">
              {/* Glow di belakang gambar (Hanya di Dark Mode) */}
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-colors duration-500 opacity-0 dark:opacity-100"></div>
              
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-transparent border border-gray-200 dark:border-white/10">
                <img src="/yongkinew.gif" alt="Ilustrasi Yongki" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: INFINITE TECH SCROLL --- */}
      {/* Background Section Adaptif (Putih transparan di Light, Gelap transparan di Dark) */}
      <section className="py-16 overflow-hidden relative backdrop-blur-sm border-y bg-white/50 border-gray-200 dark:bg-transparent/20 dark:border-white/5">
        <div className="text-center mb-10 relative z-10">
           <h3 className="text-orange-500 dark:text-orange-400 text-sm font-bold uppercase tracking-[0.2em]">Our Tech Stack</h3>
           <p className="text-xl font-bold mt-2 text-gray-900 dark:text-white">Tools & Teknologi yang Kami Pelajari</p>
        </div>

        <div className="flex w-max animate-scroll-smooth hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, loopIndex) => (
            <div key={loopIndex} className="flex gap-6 mx-3">
              {techStack.map((tech, index) => (
                // Card Tech Stack Adaptif
                <div key={index} className="group flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 cursor-default select-none border bg-white border-gray-200 shadow-sm dark:bg-white/5 dark:border-white/10 dark:shadow-none">
                  <div className={`w-12 h-12 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110 ${tech.className || ''}`}>
                    <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain" />
                  </div>
                  {/* Teks Adaptif */}
                  <span className="font-bold text-lg transition-colors text-gray-700 group-hover:text-orange-600 dark:text-gray-300 dark:group-hover:text-white">{tech.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION WRAPPER SLIDER --- */}
      {/* PERBAIKAN: Hapus 'text-white' di sini, ganti dengan adaptif */}
      <section className="bg-transparent py-16 space-y-16 text-gray-900 dark:text-white">
        
        {/* --- SECTION 3: PRESTASI --- */}
        <div>
          <InteractiveSlider 
            title="Prestasi Mahasiswa" 
            subtitle="Bukti nyata kualitas mahasiswa HMIT di kancah kompetisi."
            data={prestations.data || []}
            type="prestation"
          />
        </div>

        {/* --- SECTION 4: KEGIATAN --- */}
        <div>
          <InteractiveSlider 
            title="Kegiatan Terbaru" 
            subtitle="Agenda seru dan event menarik yang kami selenggarakan."
            data={activities.data || []}
            type="activity"
          />
        </div>

      </section>

      {/* --- SECTION 5: CTA FOOTER --- */}
      <section className="py-20 px-6 backdrop-blur-md text-center border-t bg-white/50 border-gray-200 dark:bg-transparent/10 dark:border-white/20">
        <h2 className="text-3xl font-bold mb-6 drop-shadow-sm text-gray-900 dark:text-white">Siap Menjadi Bagian dari Kami?</h2>
        
        <p className="mb-8 max-w-xl mx-auto font-medium drop-shadow-sm text-gray-600 dark:text-white">
          Bergabunglah dengan komunitas IT terbesar di kampus dan kembangkan potensimu.
        </p>
        
        <Link 
          href="/contact" 
          className="bg-[#FF6B00] text-white px-8 py-3 rounded-full font-bold hover:bg-orange-700 transition shadow-xl shadow-orange-500/20"
        >
          Hubungi Kami
        </Link>
      </section>
    </main>
  );
}