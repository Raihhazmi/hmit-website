import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import ClientFooter from "@/app/components/ClientFooter";
import { Providers } from "./providers"; // Pastikan file providers.tsx ada di folder app

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "HMIT - Website Resmi",
  description: "Portofolio Himpunan Mahasiswa IT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body 
        // PENTING: Class 'bg-theme-gradient' ini yang akan berubah warna
        className={`${poppins.variable} font-sans antialiased flex flex-col min-h-screen bg-theme-gradient transition-colors duration-300`}
      >
        <Providers>
          <Navbar />
          <div className="flex-grow">
            {children}
          </div>
          <ClientFooter />
        </Providers>
      </body>
    </html>
  );
}