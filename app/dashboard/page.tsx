import Link from 'next/link';

export default function DashboardHome() {
  return (
    <div>
      {/* Header Dashboard */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Selamat Datang, Admin! 👋</h1>
            <p className="text-gray-600 dark:text-gray-400">Berikut adalah ringkasan performa website HMIT hari ini.</p>
        </div>
        
        {/* Status System */}
        <div className="flex items-center gap-3 bg-white dark:bg-[#121212] px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 w-fit shadow-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <div>
              <p className="text-[10px] text-gray-400 font-mono uppercase leading-none">System Status</p>
              <p className="text-green-600 dark:text-green-400 text-xs font-bold leading-none mt-0.5">Operational</p>
            </div>
        </div>
      </div>
      
      {/* Grid Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Card 1: Status (Tidak perlu link karena hanya info) */}
        <div className="p-6 rounded-2xl transition duration-300 relative overflow-hidden group
          bg-white border border-gray-200 shadow-sm hover:shadow-md
          dark:bg-[#121212] dark:border-white/10 dark:hover:border-green-500/50">
          
          <div className="absolute top-0 right-0 p-4 opacity-5 dark:opacity-10 group-hover:opacity-20 transition">
             <span className="text-6xl grayscale group-hover:grayscale-0">🌐</span>
          </div>
          <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Server Status</h3>
          <div className="flex items-end gap-3">
             <p className="text-3xl font-bold text-gray-900 dark:text-white">Online</p>
             <span className="text-green-600 dark:text-green-500 text-sm font-medium mb-1 flex items-center gap-1">
               🟢 Stable
             </span>
          </div>
        </div>
        
        {/* Card 2: Pesan (PERBAIKAN: Bungkus dengan LINK ke Contacts) */}
        <Link href="/dashboard/contacts" className="block p-6 rounded-2xl transition duration-300 relative overflow-hidden group
          bg-white border border-gray-200 shadow-sm hover:shadow-md cursor-pointer
          dark:bg-[#121212] dark:border-white/10 dark:hover:border-blue-500/50">
          
          <div className="absolute top-0 right-0 p-4 opacity-5 dark:opacity-10 group-hover:opacity-20 transition">
             <span className="text-6xl grayscale group-hover:grayscale-0">📩</span>
          </div>
          <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Inbox Masuk</h3>
          <div className="flex items-end gap-3">
             <p className="text-3xl font-bold text-gray-900 dark:text-white">Cek Inbox</p>
             <span className="text-blue-600 dark:text-blue-500 text-xs font-medium mb-1 bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-500/20">
               Lihat Pesan →
             </span>
          </div>
        </Link>

        {/* Card 3: Quick Action (PERBAIKAN: Tombol mengarah ke Activities) */}
        <div className="bg-gradient-to-br from-[#FF6B00] to-orange-700 p-6 rounded-2xl shadow-lg shadow-orange-500/20 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform">
           <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/20 rounded-full blur-2xl group-hover:bg-white/30 transition"></div>
           <h3 className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-4">Quick Action</h3>
           <p className="text-lg font-bold mb-4">Kelola Kegiatan HMIT</p>
           
           {/* Tombol Link */}
           <Link href="/dashboard/activities" className="block text-center bg-white text-orange-700 text-xs font-bold px-4 py-3 rounded-lg hover:bg-gray-100 transition shadow-sm w-full">
             + Tambah / Edit Kegiatan
           </Link>
        </div>
      </div>

      {/* Info Panel */}
      <div className="p-8 rounded-2xl flex flex-col md:flex-row items-start gap-4
        bg-white border border-gray-200 shadow-sm
        dark:bg-[#121212] dark:border-white/10 dark:shadow-none">
        
        <div className="p-3 rounded-xl text-2xl
          bg-blue-50 text-blue-600 border border-blue-100
          dark:bg-blue-500/10 dark:text-white dark:border-blue-500/20">
           💡
        </div>
        <div>
           <h3 className="font-bold mb-2 text-lg text-gray-900 dark:text-white">Tips Administrator</h3>
           <p className="text-sm leading-relaxed max-w-2xl text-gray-600 dark:text-gray-400">
             Selain lewat kartu di atas, Anda bisa menggunakan <strong>Menu Hamburger (☰)</strong> di pojok kanan atas (pada tampilan Mobile) untuk mengakses menu Kegiatan, Project, Prestasi, dan Pengurus.
           </p>
        </div>
      </div>

    </div>
  );
}