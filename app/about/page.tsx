import { supabase } from "@/lib/supabaseClient";

export default async function AboutPage() {
  
  // 1. Ambil data pengurus
  const { data: team } = await supabase
    .from('organization')
    .select('*')
    .order('id', { ascending: true });

  // 2. Daftar Divisi
  const divisions = [
    { code: "BPH", label: "Badan Pengurus Harian" },
    { code: "RISTEK", label: "Riset dan Teknologi" },
    { code: "HUKES", label: "Hubungan Kerjasama" },
    { code: "KEWISHAN", label: "Kewirausahaan" },
    { code: "BDK", label: "Branding Digital Kreatif" },
    { code: "KEMHAS", label: "Kemahasiswaan" }
  ]; 

  return (
    <main className="min-h-screen bg-theme-gradient transition-colors duration-300">
      
      {/* --- SECTION 1: HERO SECTION --- */}
      <section className="relative py-24 md:py-32 px-6 overflow-hidden">
        
        {/* Pattern Dot */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        ></div>
        
        {/* Efek Blur Background (Dark Mode Only) */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 dark:opacity-20 transition-opacity duration-500"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-0 dark:opacity-20 transition-opacity duration-500"></div>

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Kolom Kiri: Teks */}
          <div className="md:w-1/2 text-center md:text-left">
            <span className="text-[#FF6B00] font-bold tracking-[0.2em] uppercase text-sm mb-4 block w-max px-3 py-1 rounded-full backdrop-blur-sm mx-auto md:mx-0 border bg-orange-50 border-orange-200 dark:bg-white/5 dark:border-orange-500/20">
              Tentang Kami
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-sm text-gray-900 dark:text-white">
              Mewadahi Aspirasi, <br/> Menciptakan <span className="text-[#FF6B00]">Inovasi.</span>
            </h1>
            <p className="text-lg leading-relaxed max-w-lg mx-auto md:mx-0 font-light text-gray-600 dark:text-gray-300">
              Himpunan Mahasiswa Information Technology (HMIT) adalah rumah bagi para inovator muda. 
              Kami berkomitmen membangun ekosistem teknologi yang kolaboratif dan berprestasi.
            </p>
          </div>

          {/* Kolom Kanan: Animasi Logo */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] group">
              <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-3xl transition-colors duration-500 opacity-0 dark:opacity-100 group-hover:dark:bg-orange-500/30"></div>
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-transparent backdrop-blur-sm">
                <img src="/LOGO_ANIMATION.gif" alt="HMIT Mascot" className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700" />
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* --- SECTION 2: VISI & MISI --- */}
      <section className="relative py-20 px-6 backdrop-blur-sm border-y bg-white/50 border-gray-200 dark:bg-black/20 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Kartu Visi */}
            <div className="p-10 rounded-3xl border transition duration-300 group bg-white border-gray-200 hover:shadow-lg dark:bg-white/5 dark:border-white/10 dark:hover:border-blue-500/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition border bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/50 dark:text-white dark:border-blue-500/30">🚀</div>
              <h3 className="font-bold text-2xl mb-4 text-gray-900 dark:text-white">Visi Kami</h3>
              <p className="leading-relaxed text-lg font-light text-gray-600 dark:text-gray-300">
                Menjadi himpunan mahasiswa terdepan dalam pengembangan teknologi dan karakter mahasiswa yang unggul di era digital.
              </p>
            </div>
            {/* Kartu Misi */}
            <div className="p-10 rounded-3xl border transition duration-300 group bg-white border-gray-200 hover:shadow-lg dark:bg-white/5 dark:border-white/10 dark:hover:border-orange-500/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition border bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-900/50 dark:text-white dark:border-orange-500/30">🎯</div>
              <h3 className="font-bold text-2xl mb-4 text-gray-900 dark:text-white">Misi Kami</h3>
              <ul className="space-y-4 font-light text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs mt-1 shrink-0 bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">✓</div>
                  <span>Menyelenggarakan pelatihan teknologi rutin.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs mt-1 shrink-0 bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">✓</div>
                  <span>Membangun relasi dengan industri & alumni.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs mt-1 shrink-0 bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">✓</div>
                  <span>Mewadahi minat dan bakat mahasiswa IT.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* --- SECTION 3: STRUKTUR ORGANISASI --- */}
      <section className="py-24 px-6 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Meet Our Team</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">Orang-orang hebat di balik HMIT Periode 2024/2025</p>
          </div>

          {divisions.map((div) => {
            const divMembers = team?.filter((m) => m.division === div.code) || [];
            if (divMembers.length === 0) return null;

            return (
              <div key={div.code} className="mb-24 last:mb-0">
                
                {/* Separator Divisi (PERBAIKAN DI SINI) */}
                <div className="flex flex-col items-center gap-4 mb-10">
                  {/* Judul: Hitam di Light, Orange di Dark */}
                  <h3 className="text-2xl font-bold uppercase tracking-widest text-center transition-colors text-gray-900 dark:text-[#FF6B00]">
                    {div.label} 
                    {/* Kode (BPH): Abu Gelap di Light, Putih Redup di Dark */}
                    <span className="text-lg ml-2 text-gray-500 dark:text-white/30">
                      ({div.code})
                    </span>
                  </h3>
                  <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent"></div>
                </div>

                {/* Grid Anggota */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
                  {divMembers.map((member) => (
                    
                    // CARD BARU: Light (Bg Putih, Border Abu) | Dark (Bg Hitam, Border Putih Tipis)
                    <div key={member.id} className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border bg-white border-gray-200 hover:-translate-y-2 dark:bg-[#121212] dark:border-white/10 dark:hover:border-[#FF6B00]/50">
                      
                      {/* Bagian Foto */}
                      <div className="h-64 w-full relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                        {member.image_url ? (
                          <img 
                            src={member.image_url} 
                            alt={member.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700 dark:grayscale dark:group-hover:grayscale-0"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-600">
                            <span className="text-5xl mb-3 opacity-50">👤</span>
                            <span className="text-sm font-medium">No Photo</span>
                          </div>
                        )}
                      </div>

                      {/* Bagian Teks */}
                      <div className="p-6 border-t border-gray-100 dark:border-white/5">
                         <div className="w-8 h-1 bg-[#FF6B00] mb-3 rounded-full"></div>
                         
                         {/* Nama: Hitam di Light, Putih di Dark */}
                         <h4 className="font-bold text-lg leading-tight mb-1 text-gray-900 group-hover:text-[#FF6B00] transition-colors dark:text-white">
                            {member.name}
                         </h4>
                         
                         {/* Role: Abu di Light, Abu terang di Dark */}
                         <p className="text-xs uppercase tracking-wide font-medium text-gray-500 dark:text-gray-400">
                            {member.role}
                         </p>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </main>
  );
}