/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Heart, HeartPulse, Award, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  category: 'kegiatan' | 'edukasi' | 'pengumuman';
  date: string;
  author: string;
  excerpt: string;
  content: string;
  icon: React.ReactNode;
  tags: string[];
  imageUrl: string;
  sourceName?: string;
  sourceUrl?: string;
}

export default function NewsSection() {
  const [activeTab, setActiveTab] = useState<'semua' | 'kegiatan' | 'edukasi' | 'pengumuman'>('semua');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const newsData: NewsItem[] = [
    {
      id: 'news-1',
      title: 'Pemberantasan Sarang Nyamuk (PSN) Serentak Wilayah Pondok Benda',
      category: 'kegiatan',
      date: '08 Juni 2026',
      author: 'Siti Masitoh, S.Kep (PJ UKM)',
      excerpt: 'Staf kelurahan beserta tim juru pemantau jentik (Jumantik) kembali menggalakkan gerakan aksi kebersihan lingkungan guna mencegah timbulnya Demam Berdarah Dengue...',
      content: 'Sebagai respon preventif menyusul peningkatan curah hujan ringan di wilayah Pamulang, Tim UKM Esensial Kesehatan Lingkungan bersama 24 Kader Jumantik RW menggelar sidak mendadak dan penyuluhan edukatif 3M Plus (Menguras, Menutup, Mendaur ulang barang bekas, plus abatisasi). Masyarakat diajak proaktif memantau wadah penampung air kulkas, dispenser, dan talang air rumah masing-masing.',
      icon: <ShieldAlert className="w-6 h-6 text-orange-500" />,
      tags: ['PSN 3M', 'Kesehatan Lingkungan', 'Pamulang'],
      imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
      sourceName: 'Dinas Kesehatan Kota Tangerang Selatan',
      sourceUrl: 'https://dinkes.tangerangselatankota.go.id'
    },
    {
      id: 'news-2',
      title: 'Edukasi Diabetes Gula Darah Stabil pada Komunitas Lansia Prolanis',
      category: 'edukasi',
      date: '05 Juni 2026',
      author: 'dr. Hendra Setiawan (PJ Lansia)',
      excerpt: 'Puluhan warga lanjut usia mengikuti sesi pemeriksaan tekanan darah gratis, senam pernapasan ringan, serta bimbingan gizi terkontrol penanganan diabetes melitus...',
      content: 'Agenda rutin Program Pengelolaan Penyakit Kronis (Prolanis) yang berlangsung di lapangan utama Puskesmas dihadiri oleh lebih dari 55 peserta lanjut usia pondok benda. Acara dikemas hangat dimulai dengan senam bersama, dilanjutkan dengan pemeriksaan Gula Darah Sewaktu (GDS) dan konsultasi interaktif mengenai asupan karbohidrat sehat bebas pengawet.',
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      tags: ['Lansia', 'Prolanis', 'Diabetes'],
      imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80',
      sourceName: 'Portal Berita PPID Kota Tangerang Selatan',
      sourceUrl: 'https://ppid.tangerangselatankota.go.id'
    },
    {
      id: 'news-3',
      title: 'Vaksinasi BCG Kembali Normal Pasca Distribusi Batch Baru',
      category: 'pengumuman',
      date: '03 Juni 2026',
      author: 'Apoteker/Logistik Puskesmas',
      excerpt: 'Kabar gembira bagi para ibu, stok vaksin BCG yang sempat mengalami keterlambatan kiriman pusat kini sudah tersedia kembali secara aman di ruangan imunisasi KIA...',
      content: 'Kami menginformasikan secara publik kepada warga bahwa rantai pasokan logistik dingin (cold chain) untuk vaksin BCG telah diterima sebanyak 150 vial baru dari Dinas Kesehatan Kota Tangerang Selatan. Bagi keluarga dengan bayi usia di bawah 3 bulan yang tertunda pemberian imunisasinya, kini dipersilakan mendaftar kembali sesuai jadwal loket KIA.',
      icon: <Award className="w-6 h-6 text-emerald-500" />,
      tags: ['Imunisasi', 'BCG', 'Balita'],
      imageUrl: '/src/assets/images/bcg_vaccination_real_1782716510598.jpg',
      sourceName: 'Seksi Survailans & Imunisasi Dinkes Tangsel',
      sourceUrl: 'https://dinkes.tangerangselatankota.go.id'
    },
    {
      id: 'news-4',
      title: 'Sosialisasi Pencegahan Stunting Melalui Inovasi Makanan Bergizi',
      category: 'kegiatan',
      date: '28 Mei 2026',
      author: 'Noverita S.Gz (Nutrisionis)',
      excerpt: 'Ibu balita diajak mempraktikkan pengolahan lauk pauk lokal tinggi protein sebagai pemenuhan gizi utama anak masa pertumbuhan emas...',
      content: 'Guna mempercepat penurunan kejadian stunting di kecamatan Pamulang khususnya kelurahan Pondok Benda, Puskesmas memprakarsai demo masak sehat memanfaatkan bahan lokal murah meriah bernutrisi padat seperti ikan lele, telur puyuh, rajangan daun kelor, serta labu kuning. Kegiatan diwarnai dengan tanya jawab seputar pemberian ASI Eksklusif 6 bulan.',
      icon: <HeartPulse className="w-6 h-6 text-teal-500" />,
      tags: ['Gizi Sehat', 'Stunting', 'Posyandu'],
      imageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
      sourceName: 'Website Resmi Pemerintah Kota Tangerang Selatan',
      sourceUrl: 'https://tangerangselatankota.go.id'
    }
  ];

  const filteredNews = activeTab === 'semua' 
    ? newsData 
    : newsData.filter(news => news.category === activeTab);

  return (
    <section id="informasi-publik" className="py-16 bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* News Header Details */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Media & Kesehatan Masyarakat
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Berita & Edukasi Terkini
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            Sumber informasi resmi, perkembangan layanan, pengumuman stok obat/vaksin, dan artikel bimbingan hidup sehat di Pondok Benda.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {(['semua', 'kegiatan', 'edukasi', 'pengumuman'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setSelectedNews(null); }}
              id={`tab-news-${tab}`}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm duration-150 capitalize ${
                activeTab === tab
                  ? 'bg-teal-600 text-white shadow-teal-100'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab === 'semua' ? 'Semua Artikel' : tab}
            </button>
          ))}
        </div>

        {/* News Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main List Column */}
          <div className={`${selectedNews ? 'lg:col-span-6' : 'lg:col-span-12'} grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-300`}>
            {filteredNews.map((news) => (
              <div 
                key={news.id} 
                id={news.id}
                className={`group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden cursor-pointer ${
                  selectedNews?.id === news.id ? 'ring-2 ring-teal-500 bg-teal-50/10' : ''
                }`}
                onClick={() => setSelectedNews(news)}
              >
                <div>
                  {/* Article Photo at the front page */}
                  <div className="aspect-[16/10] w-full bg-slate-100 relative overflow-hidden">
                    <img 
                      src={news.imageUrl} 
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded text-[10px] font-extrabold uppercase tracking-wider bg-teal-600 text-white shadow-sm">
                      {news.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-teal-50 text-teal-700 rounded-lg shrink-0">
                        {news.icon}
                      </div>
                      <p className="text-[11px] text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-teal-600" /> {news.date}
                      </p>
                    </div>

                    <h3 className="font-bold text-gray-950 text-sm md:text-base leading-snug line-clamp-2 hover:text-teal-600 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-xs md:text-sm mt-2 line-clamp-3 leading-relaxed">
                      {news.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-gray-50 flex items-center justify-between text-teal-600 font-bold text-xs bg-gray-50/30">
                  <span className="flex items-center gap-1 text-[11px]">
                    <User className="w-3.5 h-3.5 text-gray-400" /> By: {news.author.split('(')[0]}
                  </span>
                  <span className="inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Expanded Article Display Column */}
          {selectedNews && (
            <div className="lg:col-span-6 bg-white rounded-xl border-2 border-teal-100 shadow-lg p-6 lg:p-8 animate-fade-in flex flex-col justify-between sticky top-4">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase bg-teal-100 text-teal-800">
                    {selectedNews.category}
                  </span>
                  <button 
                    onClick={() => setSelectedNews(null)}
                    id="btn-close-article"
                    className="text-gray-400 hover:text-gray-600 text-xs font-bold bg-gray-100 px-3 py-1.5 rounded-lg"
                  >
                    Tutup Artikel ✕
                  </button>
                </div>

                {/* Big detailed Article Cover Photo */}
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden mb-6 bg-slate-100 shadow-sm border border-slate-100">
                  <img 
                    src={selectedNews.imageUrl} 
                    alt={selectedNews.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 leading-tight mb-4">
                  {selectedNews.title}
                </h3>

                <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-6 border-b border-gray-100 pb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-teal-500" /> Tanggal Rilis: {selectedNews.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-teal-500" /> Penanggung Jawab: {selectedNews.author}
                  </span>
                </div>

                <div className="text-gray-700 leading-relaxed text-sm space-y-4">
                  <p className="font-semibold block text-teal-900 text-base">
                    {selectedNews.excerpt}
                  </p>
                  <p>
                    {selectedNews.content}
                  </p>
                  <p className="text-gray-600 bg-gray-50 p-3.5 rounded-lg border-l-4 border-teal-550 italic">
                    "Mari bersama-sama wujudkan Pondok Benda Sehat, Mandiri, dan Tangguh secara religius demi masa depan ketahanan pangan dan fisik keluarga kita."
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-100 space-y-4">
                {selectedNews.sourceName && selectedNews.sourceUrl && (
                  <div>
                    <span className="text-xs font-bold text-gray-400 block mb-1.5 uppercase">Sumber Berita Resmi:</span>
                    <a 
                      href={selectedNews.sourceUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-200 hover:bg-emerald-100 hover:text-emerald-900 transition-all shadow-xs"
                    >
                      <span>{selectedNews.sourceName}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                    </a>
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold text-gray-400 block mb-2 uppercase">Tags Wilayah:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNews.tags.map((tag) => (
                      <span key={tag} className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-[11px] font-medium border border-slate-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
