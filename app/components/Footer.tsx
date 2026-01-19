import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* KOLOM 1: Identitas */}
          <div>
            {/* Flex container untuk mensejajarkan Logo dan Teks */}
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              
              {/* Container Logo (Tanpa Border/Grid/Lingkaran) */}
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image 
                  src="/LOGO.jpg" 
                  alt="Logo HMIT" 
                  fill 
                  // Gunakan object-contain agar logo tampil utuh tanpa terpotong
                  className="object-contain"
                />
              </div>
              
              {/* Teks HMIT */}
              <span className="text-2xl font-bold">
                HMIT<span className="text-[#FF6B00]">.</span>
              </span>
            </Link>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Himpunan Mahasiswa Information Technology. Wadah aspirasi, kreasi, dan inovasi mahasiswa IT untuk masa depan digital.
            </p>
          </div>

          {/* KOLOM 2: Menu Cepat */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FF6B00]">Menu Cepat</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">About Us</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition">Projects</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">Contact</Link>
              </li>
            </ul>
          </div>

          {/* KOLOM 3: Kontak */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FF6B00]">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span>📍</span>
                <span>Gedung Saintek, Fakultas Dakwah Dan Ilmu Komunikasi, Lt. 2<br />Universitas Islam Negeri Antasari, Banjarmasin</span>
              </li>
              <li className="flex items-center gap-3">
                <span>📧</span>
                <a href="mailto:hmit@university.ac.id" className="hover:text-white transition">hmit@university.ac.id</a>
              </li>
              <li className="flex items-center gap-3">
                <span>📱</span>
                <span>On Going</span>
              </li>
            </ul>
          </div>

        </div>

        {/* GARIS BATAS & COPYRIGHT */}
        <div className="border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2024 HMIT Organization. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition">Instagram</span>
            <span className="hover:text-white cursor-pointer transition">LinkedIn</span>
            <span className="hover:text-white cursor-pointer transition">GitHub</span>
          </div>
        </div>

      </div>
    </footer>
  );
}