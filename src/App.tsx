/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Heart, Phone, MapPin, ShieldAlert, Award, FileText, CheckCircle, 
  HelpCircle, Sparkles, AlertCircle, RefreshCw, Layers, ShieldCheck, ChevronRight, Lock
} from 'lucide-react';
import { ServiceLimitation } from './types.js';

// Import sub-components
import VisiMisi from './components/VisiMisi.tsx';
import Structure from './components/Structure.tsx';
import ScheduleTable from './components/ScheduleTable.tsx';
import LocationMap from './components/LocationMap.tsx';
import PublicComplaint from './components/PublicComplaint.tsx';
import AdminPortal from './components/AdminPortal.tsx';
import RunningTicker from './components/RunningTicker.tsx';
import NewsSection from './components/NewsSection.tsx';
import IkmFaq from './components/IkmFaq.tsx';
import OnlineRegistration from './components/OnlineRegistration.tsx';

export default function App() {
  const [activeBanners, setActiveBanners] = useState<ServiceLimitation[]>([]);
  const [loadingBanners, setLoadingBanners] = useState(true);
  const [showAdminTab, setShowAdminTab] = useState(false);

  const fetchActiveBanners = async () => {
    try {
      const res = await fetch('/api/limitations');
      if (res.ok) {
        const data = await res.json();
        setActiveBanners(data);
      }
    } catch (error) {
      console.error('Gagal mengambil banner keterbatasan layanan:', error);
    } finally {
      setLoadingBanners(false);
    }
  };

  useEffect(() => {
    fetchActiveBanners();
  }, []);

  // Helper color map for limitation banners
  const getBannerBadgeStyles = (type: string) => {
    switch (type) {
      case 'STAFF_ABSENCE':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'VACCINE_SHORTAGE':
        return 'bg-amber-100 text-amber-805 border-amber-200';
      case 'RENOVATION':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      
      {/* RUNNING TICKER ANNOUNCEMENTS */}
      <RunningTicker />

      {/* 2. MAIN HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Official Logo Group representing Dinkes Kota Tangerang Selatan & Puskesmas */}
            <a href="#" className="flex items-center gap-3.5 hover:opacity-95 transition">
              <div className="relative flex items-center shrink-0">
                {/* Official Puskesmas Logo (As requested from custom uploaded image) */}
                <div className="w-11 h-11 flex items-center justify-center bg-white rounded-xl shadow-xs border border-slate-100 p-0.5" id="puskesmas-logo">
                  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Outer Hexagon with round corners and professional border */}
                    <polygon 
                      points="50,6 92,30 92,78 50,102 8,78 8,30" 
                      stroke="#005A2B" 
                      strokeWidth="9" 
                      strokeLinejoin="round" 
                      fill="white"
                    />
                    {/* The Green Medical Cross */}
                    <path 
                      d="M41,22 H59 V41 H81 V59 H59 V78 H41 V59 H19 V41 H41 Z" 
                      fill="#005A2B" 
                    />
                    {/* White cutout polygon to slice the top-right horizontal arm diagonally */}
                    <polygon 
                      points="60.5,41 81.5,41 81.5,52.8" 
                      fill="white" 
                    />
                    {/* White roof line slanting down */}
                    <polyline 
                      points="34,59 61,41 82,53" 
                      stroke="white" 
                      strokeWidth="3.2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                    {/* Intersecting White Rings */}
                    <circle cx="59.5" cy="52.2" r="5" stroke="white" strokeWidth="1.6" fill="none" />
                    <circle cx="65.5" cy="52.2" r="5" stroke="#005A2B" strokeWidth="3.2" fill="none" />
                    <circle cx="65.5" cy="52.2" r="5" stroke="white" strokeWidth="1.6" fill="none" />
                  </svg>
                </div>
                {/* Mini yellow/green round badge overlay for Kota Tangerang Selatan representation */}
                <div className="absolute -bottom-1 -right-1.5 w-4.5 h-4.5 bg-yellow-405 rounded-full border-2 border-white flex items-center justify-center text-[7.5px] font-black text-teal-950 shadow-xs select-none" title="Kota Tangerang Selatan">
                  TS
                </div>
              </div>
              <div>
                <span className="font-extrabold text-slate-900 text-sm md:text-base tracking-tight block leading-snug">
                  UPTD PUSKESMAS PONDOK BENDA
                </span>
                <span className="text-[10px] font-bold text-teal-700 block tracking-wider uppercase">
                  Dinas Kesehatan Kota Tangerang Selatan
                </span>
              </div>
            </a>

            {/* Navigation Anchor list */}
            <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold text-slate-600">
              <a href="#visi-misi-profil" className="hover:text-teal-600 transition-colors">Visi Misi</a>
              <a href="#struktur-organisasi" className="hover:text-teal-600 transition-colors">Struktur Organisasi</a>
              <a href="#jadwal-poliklinik" className="hover:text-teal-600 transition-colors">Jadwal Poliklinik</a>
              <a href="#pendaftaran-online-antrean" className="hover:text-teal-600 transition-colors text-teal-700 font-bold">Pendaftaran Online</a>
              <a href="#informasi-publik" className="hover:text-teal-600 transition-colors">Berita & Edukasi</a>
              <a href="#kepuasan-faq" className="hover:text-teal-600 transition-colors">IKM & FAQ</a>
              <a href="#kontak-lokasi" className="hover:text-teal-600 transition-colors">Lokasi & Kontak</a>
              <a href="#pengaduan-publik" className="hover:text-teal-600 transition-colors">Kotak Pengaduan</a>
              
              <button
                onClick={() => {
                  setShowAdminTab(!showAdminTab);
                  setTimeout(() => {
                    document.getElementById('admin-gateway')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className={`py-1.5 px-3 rounded-lg flex items-center gap-1.5 border transition-all ${
                  showAdminTab 
                    ? 'bg-rose-50 text-rose-800 border-rose-300' 
                    : 'bg-teal-50 text-teal-850 border-teal-200 hover:bg-teal-100'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                {showAdminTab ? 'Tutup Panel Admin' : 'Panel Otoritas Admin'}
              </button>
            </nav>

            {/* Mobile Admin toggle */}
            <button
              onClick={() => {
                setShowAdminTab(!showAdminTab);
                setTimeout(() => {
                  document.getElementById('admin-gateway')?.scrollIntoView({ behavior: 'smooth' });
                }, 105);
              }}
              className="lg:hidden p-2 rounded-lg bg-teal-50 text-teal-800 border border-teal-200"
              title="Panel Otoritas"
            >
              <Lock className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO & METRIC STATS */}
      <section className="bg-gradient-to-b from-teal-500/5 via-teal-500/10 to-transparent py-14 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Split Grid: Text left & Beautiful photograph right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Tagline Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-teal-800 bg-teal-100 rounded-full uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  Sertifikasi Akreditasi Paripurna Kemenkes RI
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-emerald-800 bg-emerald-100 rounded-full uppercase">
                  Pemerintah Kota Tangerang Selatan
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl font-black font-display text-slate-850 leading-tight tracking-tight">
                Pelayanan Medis Bermutu, <span className="text-teal-600">Adil, Terjangkau</span>, dan Mandiri.
              </h1>
              
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Selamat datang di portal informasi resmi UPTD Puskesmas Pondok Benda. Sebagai garda terdepan sistem kesehatan Kota Tangerang Selatan, kami berkomitmen menghadirkan akses klinis inklusif yang andal, peduli, dan terintegrasi digital bagi seluruh komponen warga.
              </p>
              
              <div className="flex flex-wrap gap-3 pt-2">
                <a 
                  href="#pendaftaran-online-antrean"
                  className="px-6 py-3.5 bg-teal-650 hover:bg-teal-700 text-white text-xs md:text-sm font-extrabold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 hover:scale-101 active:scale-99"
                >
                  Ambil Antrean Online (Digital)
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a 
                  href="#jadwal-poliklinik"
                  className="px-5 py-3.5 bg-white border border-slate-250 text-slate-700 text-xs md:text-sm font-bold rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-all flex items-center gap-1.5 hover:scale-101 active:scale-99"
                >
                  Jadwal Poliklinik
                </a>
                <a 
                  href="#pengaduan-publik"
                  className="px-5 py-3.5 bg-slate-100 text-slate-700 text-xs md:text-sm font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center gap-1.5 hover:scale-101 active:scale-99"
                >
                  Kritik & Saran
                </a>
              </div>
            </div>

            {/* Photo Column - Paling Depan/Visual Utama */}
            <div className="lg:col-span-6">
              <div className="relative bg-white p-2 rounded-3xl border border-slate-205 shadow-xl overflow-hidden group">
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden relative">
                  <img 
                    src="/src/assets/images/regenerated_image_1781009731123.webp"
                    alt="Gedung Utama UPTD Puskesmas Pondok Benda"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  {/* Photo Overlay Banner */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pb-5 flex flex-col justify-end">
                    <span className="text-yellow-350 font-black text-[10px] tracking-widest uppercase mb-1">
                      Dokumentasi Resmi Faskes
                    </span>
                    <h3 className="text-white text-sm md:text-base font-bold leading-normal">
                      Fasilitas Gedung UPTD Puskesmas Pondok Benda
                    </h3>
                    <p className="text-slate-300 text-[10px] mt-0.5">
                      Kel. Pondok Benda, Kec. Pamulang, Kota Tangerang Selatan, Banten.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Core Metrics Row below the split layout */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            
            <div className="bg-white p-5 rounded-2xl border border-slate-150/80 shadow-xs hover:border-teal-300 transition-colors">
              <span className="text-slate-400 text-xs block mb-1">Poliklinik Aktif</span>
              <span className="font-extrabold text-2xl sm:text-3xl font-display text-teal-850 block">6 Poli Utama</span>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">Poli Umum, Gigi, KIA/KB, Lansia, MTBS dan Laboratorium.</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-150/80 shadow-xs hover:border-teal-300 transition-colors">
              <span className="text-slate-400 text-xs block mb-1">Instalasi Darurat</span>
              <span className="font-extrabold text-2xl sm:text-3xl font-display text-teal-850 block">24 Jam Nonstop</span>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">Unit Gawat Darurat (UGD) & Kelahiran PONED siaga tanpa libur.</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-150/80 shadow-xs hover:border-teal-300 transition-colors">
              <span className="text-slate-400 text-xs block mb-1">Populasi Binaan</span>
              <span className="font-extrabold text-2xl sm:text-3xl font-display text-teal-850 block">~45.000+ Jiwa</span>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">Melayani seluruh penduduk di Kelurahan Pondok Benda.</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-150/80 shadow-xs hover:border-teal-300 transition-colors">
              <span className="text-slate-400 text-xs block mb-1">Dukungan Medis</span>
              <span className="font-extrabold text-2xl sm:text-3xl font-display text-teal-850 block">32 Staf Ahli</span>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">Dokter spesialis, dokter umum, perawat, bidan & farmasis pilihan.</p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. VISI & MISI PROFIL */}
      <VisiMisi />

      {/* 5. STRUKTUR ORGANISASI PERMENKES */}
      <Structure />

      {/* 6. JADWAL DETAIL POLIKLINIK */}
      <ScheduleTable />

      {/* ONLINE REGISTRATION & SUITABILITY SCREENING */}
      <OnlineRegistration />

      {/* NEWS & HEALTH EDUCATION */}
      <NewsSection />

      {/* SERVICE SATISFACTION SURVEY & FAQS */}
      <IkmFaq />

      {/* 7. GEOGRAFIS MAPS INTEGRASI */}
      <LocationMap />

      {/* 8. KOTAK PENGADUAN PUBLIK */}
      <PublicComplaint />

      {/* 9. ADMIN PANEL (TABBED WITH CUSTOM JWT AUTH) */}
      {showAdminTab && (
        <div id="admin-gateway" className="scroll-mt-6 border-b border-slate-200">
          <AdminPortal onBannerUpdate={fetchActiveBanners} />
        </div>
      )}

      {/* 10. COMPLIANCE COMPREHENSIVE FOOTER */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t-4 border-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold text-sm">
                  <Heart className="w-4.5 h-4.5 fill-white" />
                </div>
                <span className="font-black text-sm tracking-tight font-display text-slate-100 uppercase">
                  UPTD Puskesmas Pondok Benda
                </span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Unit Pelaksana Teknis Daerah resmi di bawah pengawasan serta ketetapan Dinas Kesehatan Pemerintah Kota Tangerang Selatan, Banten. Sinergi mewujudkan masyarakat sehat dan religius.
              </p>
            </div>

            {/* Quick Link anchors */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-teal-400 mb-4 font-display">Hubungan Cepat</h4>
              <ul className="space-y-2 text-xs text-slate-350">
                <li><a href="#visi-misi-profil" className="hover:text-white transition">Visi Misi Dinas</a></li>
                <li><a href="#struktur-organisasi" className="hover:text-white transition">Struktur Organisasi</a></li>
                <li><a href="#jadwal-poliklinik" className="hover:text-white transition">Jadwal Poliklinik Fisik</a></li>
                <li><a href="#kontak-lokasi" className="hover:text-white transition">Kontak & Patokan Arah</a></li>
              </ul>
            </div>

            {/* National App links */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-teal-400 mb-4 font-display">Portal Layanan Nasional</h4>
              <ul className="space-y-2 text-xs text-slate-350">
                <li>
                  <a href="https://kemkes.go.id" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                    Kementerian Kesehatan RI
                    <ChevronRight className="w-3 h-3 text-slate-500 shrink-0" />
                  </a>
                </li>
                <li>
                  <a href="https://www.lapor.go.id" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                    Kanal Pengaduan SP4N-LAPOR!
                    <ChevronRight className="w-3 h-3 text-slate-500 shrink-0" />
                  </a>
                </li>
                <li>
                  <a href="https://satusehat.kemkes.go.id" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                    SatuSehat Health Platform
                    <ChevronRight className="w-3 h-3 text-slate-500 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Compliance markers */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-teal-400 mb-4 font-display">Kepatuhan Regulasi RI</h4>
              
              <div className="space-y-2.5">
                <div className="flex gap-2 items-start text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <p className="leading-tight text-[11px]">
                    Keamanan website terstandarisasi pedoman siber keamanan Badan Siber dan Sandi Negara (BSSN).
                  </p>
                </div>
                <div className="flex gap-2 items-start text-xs text-slate-400">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <p className="leading-tight text-[11px]">
                    Kebijakan privasi rekam medis digital sesuai UU No. 17 Tahun 2023 tentang Kesehatan.
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} UPTD Puskesmas Pondok Benda. Hak Cipta Dilindungi Undang-Undang. Pemerintah Kota Tangerang Selatan, Banten.
            </p>
            <div className="flex gap-3 text-[10px]">
              <span>Kemenkes Standard compliant</span>
              <span>•</span>
              <span>Domain resmi .go.id</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
