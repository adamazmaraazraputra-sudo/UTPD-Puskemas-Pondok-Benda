/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, User, ArrowDown, ChevronRight, HardHat, FileText, Activity } from 'lucide-react';
import { useState } from 'react';

export default function Structure() {
  const [activeTab, setActiveTab] = useState<'visual' | 'text'>('visual');

  // Text hierarchy data structure for detailed list
  const organizationData = {
    head: {
      title: "Kepala UPTD Puskesmas",
      name: "drg. Hj. Sri Rahayu, M.Si",
      role: "Pimpinan Tertinggi & Penanggung Jawab Operasional serta Kebijakan Teknis Pelayanan Kesehatan Dasar."
    },
    sub_bag_tu: {
      title: "Kepala Sub Bagian Tata Usaha (Kasubag TU)",
      name: "H. Mamat Slamet, S.KM, M.Kep",
      role: "Mengoordinasikan administrasi umum, perencanaan program, keuangan, kepegawaian, kehumasan, dan evaluasi berkala.",
      sub_roles: [
        { unit: "Sistem Informasi Puskesmas (SIP)", officer: "Andi Saputra, A.Md.Keb" },
        { unit: "Kepegawaian & Ketenagaan", officer: "Rina Marlina, S.AB" },
        { unit: "Keuangan & Perbendaharaan", officer: "Hj. Endah Lestari, S.E" },
        { unit: "Rumah Tangga & Perlengkapan l", officer: "Jaka Tarub, A.Md" }
      ]
    },
    divisions: [
      {
        title: "PJ UKM Esensial & Keperawatan Kesehatan Masyarakat (Perkesmas)",
        officer: "Siti Masitoh, S.Kep, Ners",
        role: "Mengawasi program wajib pilar pelayanan primer masyarakat (promosi kesehatan, sanitasi lingkungan, KIA-KB komunitas, gizi, penanggulangan penyakit).",
        units: [
          { name: "Promosi Kesehatan (Promkes)", officer: "Dewi Lestari, S.KM" },
          { name: "Kesehatan Lingkungan (Kesling)", officer: "Rahmat Hidayat, S.ST" },
          { name: "Kesehatan Ibu, Anak & Keluarga Berencana Bernada Komunitas", officer: "Bidan Nurhayati, A.Md.Keb" },
          { name: "Pelayanan Gizi Komunitas", officer: "Diana Fitri, S.Gz" },
          { name: "Keperawatan Kesehatan Masyarakat (Perkesmas)", officer: "Iman Santoso, A.Md.Kep" }
        ]
      },
      {
        title: "PJ UKM Pengembangan",
        officer: "dr. Hendra Setiawan",
        role: "Mengoordinasikan upaya kesehatan masyarakat non-esensial yang disesuaikan dengan kebutuhan lokal warga Pondok Benda (kesehatan gigi sekolah, kesehatan jiwa, kesehatan kerja, kesehatan olahraga).",
        units: [
          { name: "Usaha Kesehatan Gigi Sekolah (UKGS)", officer: "drg. Amelia Rian" },
          { name: "Kesehatan Jiwa (Keswa)", officer: "Nuryani, S.Kep" },
          { name: "Kesehatan Lansia & Lansia Rentan", officer: "Siti Rahmawati, A.Md.Kep" },
          { name: "Usaha Kesehatan Sekolah (UKS)", officer: "Budi Wijaya, S.Pd" }
        ]
      },
      {
        title: "PJ Pelayanan Kesehatan Perseorangan, Kefarmasian, dan Laboratorium (UKP)",
        officer: "dr. Rian Pramudya, Sp.KK",
        role: "Membawahi seluruh kegiatan kuratif medis individual: pemeriksaan sediaan klinis, tindakan dokter umum, bidan/perawat di poliklinik, rekam medis, apotek obat, dan spesimen sediaan laboratorium.",
        units: [
          { name: "Poli Umum & Poli Lansia/PTM", officer: "dr. Rian Pramudya" },
          { name: "Poli Gigi & Mulut", officer: "drg. Denny Siregar" },
          { name: "Poli KIA, KB, & Imunisasi", officer: "Bidan Sulastri, S.ST" },
          { name: "Poli MTBS (Pencegahan & Pengobatan Anak/Balita)", officer: "dr. Maya Herlina" },
          { name: "Apotek / Pelayanan Kefarmasian", officer: "Apt. Linda Wahyuni, S.Farm" },
          { name: "Laboratorium Puskesmas", officer: "Yudi Aris, A.Md.AK" },
          { name: "UGD 24 Jam & PONED", officer: "dr. Fajar Subekti" }
        ]
      },
      {
        title: "PJ Jaringan Pelayanan & Jejaring Puskesmas",
        officer: "Bidan Tri Untari, A.Md.Keb",
        role: "Menghubungkan Puskesmas dengan Puskesmas Pembantu (Pustu), Poskesdes, Poskeskel, klinik swasta, dokter praktik mandiri, apotek jejaring, serta praktisi bidan luar.",
        units: [
          { name: "Puskesmas Pembantu (Pustu)", officer: "Bidan Nurlaila, A.Md.Keb" },
          { name: "Pos Kesehatan Kelurahan (Poskeskel)", officer: "Bidan Fitria, A.Md.Keb" },
          { name: "Jejaring Fasilitas Kesehatan (Klinik Swasta, Apotek Mandiri)", officer: "Ismail Marzuki, S.KM" }
        ]
      }
    ]
  };

  return (
    <section id="struktur-organisasi" className="py-16 bg-slate-50 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase">
            Sesuai Permenkes No. 43/2019
          </span>
          <h2 className="mt-3 text-3xl font-bold font-display text-slate-800 tracking-tight sm:text-4xl">
            Struktur Organisasi UPTD
          </h2>
          <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
            Format hierarki resmi yang trasparan, memetakan tanggung jawab pejabat puskesmas demi koordinasi prima yang responsif.
          </p>
          
          {/* Mode Switcher */}
          <div className="mt-6 inline-flex rounded-lg p-1 bg-slate-200">
            <button
              onClick={() => setActiveTab('visual')}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-md transition-all ${
                activeTab === 'visual'
                  ? 'bg-white text-teal-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Diagram Organisasi
            </button>
            <button
              onClick={() => setActiveTab('text')}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-md transition-all ${
                activeTab === 'text'
                  ? 'bg-white text-teal-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Teks Hierarki (Ramah Screen-Reader)
            </button>
          </div>
        </div>

        {/* 1. VISUAL ORGANIZATIONAL CHART */}
        {activeTab === 'visual' && (
          <div className="space-y-12">
            
            {/* Level 1: Kepala Puskesmas */}
            <div className="flex justify-center">
              <div 
                id="node-kepala"
                className="w-full max-w-md bg-white border-2 border-teal-600 p-6 rounded-2xl shadow-md text-center transform hover:scale-101 transition-all"
              >
                <span className="bg-teal-600 text-white text-[10px] font-bold tracking-widest px-3 py-1 rounded-full uppercase">
                  Kepala UPTD Puskesmas
                </span>
                <h3 className="text-lg font-bold font-display text-slate-800 mt-3">{organizationData.head.name}</h3>
                <p className="text-xs text-slate-500 mt-1">NIP. 19741005 200604 2 008</p>
                <p className="text-xs text-slate-600 italic mt-3 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  &ldquo;{organizationData.head.role}&rdquo;
                </p>
              </div>
            </div>

            {/* Vertical connector to Sub Bag TU */}
            <div className="flex flex-col items-center -my-8">
              <div className="w-0.5 h-10 bg-teal-600/30"></div>
              <ArrowDown className="w-5 h-5 text-teal-600" />
            </div>

            {/* Level 2: Sub-Bagian Tata Usaha */}
            <div className="flex justify-center">
              <div 
                id="node-tu"
                className="w-full max-w-xl bg-teal-50/70 border border-teal-300 p-6 rounded-2xl shadow-xs"
              >
                <div className="text-center mb-4">
                  <span className="bg-teal-700 text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-full uppercase">
                    Kepala Sub Bagian Tata Usaha (Kasubag TU)
                  </span>
                  <h4 className="text-base font-bold text-slate-800 mt-3">{organizationData.sub_bag_tu.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">NIP. 19721215 199803 1 004</p>
                </div>
                
                <div className="border-t border-teal-200/50 pt-4 mt-4">
                  <span className="text-[10px] font-semibold text-teal-800 uppercase block mb-2 text-center tracking-wider">
                    Unit Pelaksana Administrasi TU
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {organizationData.sub_bag_tu.sub_roles.map((sub, i) => (
                      <div key={i} className="bg-white p-2.5 rounded-lg border border-slate-200/50 flex flex-col justify-center">
                        <span className="font-bold text-slate-800 text-[11px] leading-tight block">{sub.unit}</span>
                        <span className="text-[10px] text-slate-500 mt-0.5">{sub.officer}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Path Splitters */}
            <div className="flex flex-col items-center -my-8">
              <div className="w-0.5 h-10 bg-teal-500/30"></div>
              <div className="w-3/4 h-0.5 bg-slate-300"></div>
            </div>

            {/* Level 3: 4 Penanggung Jawab Divisi */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {organizationData.divisions.map((div, dIdx) => (
                <div 
                  key={dIdx} 
                  className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="p-5 border-b border-slate-100 flex-1">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                      <User className="w-4 h-4" />
                    </div>
                    <h5 className="font-bold font-display text-xs md:text-sm text-slate-800 leading-snug">
                      {div.title}
                    </h5>
                    <p className="text-xs text-teal-600 font-semibold mt-1">
                      {div.officer}
                    </p>
                    <p className="text-slate-500 text-[10px] mt-2 leading-relaxed">
                      {div.role}
                    </p>
                  </div>
                  
                  <div className="p-4 bg-slate-50/50 rounded-b-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
                      Unit Koordinasi Teknis
                    </span>
                    <ul className="space-y-1.5">
                      {div.units.map((unit, uIdx) => (
                        <li key={uIdx} className="text-[11px] text-slate-600 flex items-start gap-1">
                          <ChevronRight className="w-3.5 h-3.5 text-teal-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold block text-slate-755 leading-tight">{unit.name}</span>
                            <span className="text-[9px] text-slate-400 block">{unit.officer}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* 2. TEXT-ONLY HIERARCHY FOR ACCESSIBILITY SCREEN READERS */}
        {activeTab === 'text' && (
          <div 
            id="text-hierarchy-container"
            className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 max-w-4xl mx-auto focus:outline-hidden"
            tabIndex={0}
            aria-label="Teks Struktur Organisasi Resmi UPTD Puskesmas Pondok Benda"
          >
            <div className="prose prose-slate max-w-none">
              <h3 className="text-xl font-bold text-teal-800 border-b pb-3 mb-4">
                1. Kepala UPTD Puskesmas Pondok Benda
              </h3>
              <p className="text-sm text-slate-700 mb-2">
                <strong>Jabatan Resmi:</strong> Kepala Unit Pelaksana Teknis Daerah (UPTD) Puskesmas Pondok Benda Tangsel.
              </p>
              <p className="text-sm text-slate-700 mb-4">
                <strong>Pejabat Penting:</strong> drg. Hj. Sri Rahayu, M.Si (NIP. 19741005 200604 2 008)
              </p>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed mb-8">
                <strong>Uraian Tugas Pokok:</strong> Memimpin, merencanakan, menggerakkan, mengevaluasi, serta mengendalikan seluruh penyelenggaraan program, standar mutu klinis pelayanan publik, dan urusan kedinasan struktural di lingkungan kerja Puskesmas sesuai arahan Kepala Dinas Kesehatan Kota Tangerang Selatan.
              </p>

              <h3 className="text-xl font-bold text-teal-800 border-b pb-3 mb-4">
                2. Kepala Sub Bagian Tata Usaha (Kasubag TU)
              </h3>
              <p className="text-sm text-slate-700 mb-2">
                <strong>Pejabat Penting:</strong> H. Mamat Slamet, S.KM, M.Kep (NIP. 19721215 199803 1 004)
              </p>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed mb-4">
                <strong>Uraian Tugas Pokok:</strong> Melaksanakan perencanaan program kerja tata usaha, pengelolaan kearsipan dokumen dinas, sistem kepegawaian, pengelolaan keuangan transparan puskesmas, urusan rumah tangga fisik, kehumasan publik kota, dan pelaporan evaluasi program.
              </p>
              
              <h5 className="font-bold text-sm text-slate-800 mb-2">Sub Koordinasi Unit Tata Usaha:</h5>
              <ul className="list-disc pl-6 space-y-1 mb-8 text-sm text-slate-600">
                <li><strong>Sistem Informasi Puskesmas (SIP)</strong>: Diampu oleh <i>Andi Saputra, A.Md.Keb</i>. Berfokus pada integrasi data pelayanan, rekam medis digital, komunikasi server data Kemenkes, dan registrasi pendaftaran online.</li>
                <li><strong>Bagian Kepegawaian & Ketenagaan</strong>: Diampu oleh <i>Rina Marlina, S.AB</i>. Mengelola kepatuhan admin tenaga medis, log kehadiran, dan jaminan surat izin praktik dokter.</li>
                <li><strong>Bagian Keuangan & Perbendaharaan</strong>: Diampu oleh <i>Hj. Endah Lestari, S.E</i>. Penanggung jawab alokasi dana operasional JKN, BOK, retribusi, dan APBD Kota Tangsel.</li>
                <li><strong>Bagian Rumah Tangga & Perlengkapan</strong>: Diampu oleh <i>Jaka Tarub, A.Md</i>. Menangani kebersihan koridor, pemeliharaan listrik, ketersediaan generator darurat, dan fasilitas kursi roda.</li>
              </ul>

              <h3 className="text-xl font-bold text-teal-800 border-b pb-3 mb-4">
                3. Unsur Pelaksana Teknis Unit Divisi Penanggung Jawab (PJ)
              </h3>
              <div className="space-y-6">
                
                {organizationData.divisions.map((div, index) => (
                  <div key={index} className="p-4 bg-teal-50/30 rounded-xl border border-teal-150">
                    <h5 className="font-bold text-base text-teal-900 mb-1">{div.title}</h5>
                    <p className="text-sm text-slate-700 mb-2"><strong>Penanggung Jawab Utama:</strong> {div.officer}</p>
                    <p className="text-xs text-slate-500 leading-relaxed mb-3"><strong>Fungsi Pokok:</strong> {div.role}</p>
                    <h6 className="font-semibold text-xs text-slate-800 mb-1.5">Daftar Sub Unit & Staf:</h6>
                    <ul className="list-decimal pl-6 space-y-1 text-xs text-slate-655">
                      {div.units.map((unit, uIdx) => (
                        <li key={uIdx} className="leading-relaxed">
                          <strong>{unit.name}</strong> - Diampu resmi oleh: <i>{unit.officer}</i>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
