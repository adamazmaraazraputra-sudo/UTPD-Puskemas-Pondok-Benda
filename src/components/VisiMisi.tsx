/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, HeartPulse, Award, Users, AppWindow } from 'lucide-react';

export default function VisiMisi() {
  const misiPoints = [
    {
      icon: HeartPulse,
      title: "Mutu & Keselamatan Pasien",
      desc: "Menyelenggarakan pelayanan kesehatan dasar bermutu tinggi yang berorientasi pada keselamatan pasien, standar klinis, dan kepuasan masyarakat."
    },
    {
      icon: ShieldCheck,
      title: "Akses Adil & Terjangkau",
      desc: "Mewujudkan pelayanan kesehatan yang adil, merata, dan terjangkau tanpa diskriminasi bagi seluruh komponen masyarakat Pondok Benda dan sekitarnya."
    },
    {
      icon: Users,
      title: "Kemandirian Hidup Sehat",
      desc: "Mendorong dan meningkatkan kemandirian derajat kesehatan masyarakat melalui edukasi promotif dan preventif secara berkelanjutan."
    },
    {
      icon: Award,
      title: "Profesionalisme Medis",
      desc: "Meningkatkan profesionalisme, keahlian berkala, rasa tanggung jawab, serta integritas spiritual seluruh staf medis dan penunjang puskesmas."
    },
    {
      icon: AppWindow,
      title: "Tata Kelola Berbasis Teknologi",
      desc: "Menyelenggarakan tata kelola administrasi puskesmas yang transparan, berintegritas tinggi, akuntabel, dan berbasis integrasi teknologi informasi modern."
    }
  ];

  const budayaKerja = [
    { letter: 'B', title: 'Bermutu', desc: 'Pelayanan berlandaskan standar baku keselamatan' },
    { letter: 'E', title: 'Empati', desc: 'Melayani dengan ketulusan hati dan senyuman' },
    { letter: 'R', title: 'Responsif', desc: 'Tanggap dan cepat menangani kebutuhan pasien' },
    { letter: 'T', title: 'Transparan', desc: 'Keterbukaan dalam pelayanan dan manajemen publik' },
    { letter: 'I', title: 'Inovatif', desc: 'Mengutamakan pembaruan digital yang efisien' },
    { letter: 'M', title: 'Mandiri', desc: 'Mewujudkan kemandirian kesehatan warga binaan' },
    { letter: 'G', title: 'Giat', desc: 'Bekerja keras demi kesehatan bersama Tangerang Selatan' }
  ];

  return (
    <section id="visi-misi-profil" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Visi Header Card */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase">
            Profil Resmi & Haluan Kerja
          </span>
          <h2 className="mt-3 text-3xl font-bold font-display text-slate-800 tracking-tight sm:text-4xl">
            Visi dan Misi Puskesmas
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Menyelaraskan pelayanan primer dengan program kerja Dinas Kesehatan Pemerintah Kota Tangerang Selatan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Visi Block */}
          <div className="lg:col-span-5 bg-gradient-to-br from-teal-700 to-emerald-800 text-white p-8 rounded-2xl shadow-md flex flex-col justify-between relative overflow-hidden">
            {/* Visual background shapes */}
            <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-teal-600/20 rounded-full blur-2xl"></div>
            <div className="absolute -left-10 -top-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-teal-200" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider text-teal-200 uppercase mb-2">Visi Utama</h3>
              <p className="text-2xl font-bold font-display leading-snug tracking-tight text-white">
                &ldquo;Menjadi Pusat Pelayanan Kesehatan Dasar yang Bermutu, Adil, Terjangkau, dan Mandiri Menuju Masyarakat Tangerang Selatan yang Sehat dan Religius&rdquo;
              </p>
            </div>
            
            <div className="mt-12 pt-6 border-t border-white/10 text-xs text-teal-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Selaras dengan RPJMD Kota Tangerang Selatan
            </div>
          </div>

          {/* Misi Block */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <h4 className="text-lg font-bold text-slate-850 font-display flex items-center gap-2">
              <span className="w-1.5 h-6 bg-teal-600 rounded"></span>
              Misi Kerja Operasional
            </h4>
            <div className="space-y-4">
              {misiPoints.map((misi, index) => {
                const IconComponent = misi.icon;
                return (
                  <div key={index} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200 group border border-transparent hover:border-slate-100">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors duration-250">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-800 text-sm md:text-base">
                        {index + 1}. {misi.title}
                      </h5>
                      <p className="text-slate-500 text-xs md:text-sm mt-1 leading-relaxed">
                        {misi.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Budaya Kerja BERTIMBANG */}
        <div className="py-8 px-6 bg-teal-50/50 rounded-2xl border border-teal-100/30">
          <h4 className="text-center font-bold font-display text-teal-800 tracking-tight text-lg mb-6 flex items-center justify-center gap-2">
            Budaya Kerja Pelayanan &ldquo;BERTIMBANG&rdquo;
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {budayaKerja.map((budaya, idx) => (
              <div 
                key={idx} 
                className="bg-white px-4 py-5 rounded-xl border border-slate-200/50 text-center flex flex-col items-center justify-center shadow-xs hover:shadow-md hover:border-teal-400 transition-all duration-200"
              >
                <span className="w-9 h-9 rounded-full bg-teal-600 text-white font-bold font-display text-lg flex items-center justify-center shadow-sm mb-2">
                  {budaya.letter}
                </span>
                <span className="font-bold text-slate-800 text-xs tracking-tight">{budaya.title}</span>
                <span className="text-[10px] text-slate-400 mt-1 block leading-tight">{budaya.desc}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
