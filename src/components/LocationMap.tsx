/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Navigation, HelpCircle, Car, Flame, Check } from 'lucide-react';

export default function LocationMap() {
  const contacts = [
    {
      icon: Phone,
      title: "Telepon & Call Center",
      value: "(021) 7495512",
      sub: "Senin - Sabtu: 07:30 - 14:00 WIB"
    },
    {
      icon: Phone,
      title: "Tali Darurat UGD & PONED",
      value: "0811-1255-900 (Hotline 24 Jam)",
      sub: "Hanya untuk panggilan darurat persalinan/kecelakaan"
    },
    {
      icon: Mail,
      title: "Email Pelayanan Dinas",
      value: "pkmpbenda@tangerangselatankota.go.id",
      sub: "Bukan untuk mendaftar antrean pasien"
    }
  ];

  return (
    <section id="kontak-lokasi" className="py-16 bg-slate-50 border-b border-slate-200 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase">
            Hubungi Kami & Peta Lokasi
          </span>
          <h2 className="mt-3 text-3xl font-bold font-display text-slate-800 tracking-tight sm:text-4xl">
            Integrasi Geografis & Alamat Resmi
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            Dapatkan petunjuk arah langsung, kontak dinas tanggap darurat, serta rincian aksesibilitas ramah lansia dan difabel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Coordinates & Administrative Address */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-800 font-display flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-teal-600 shrink-0" />
                Alamat Struktural Dinas
              </h3>
              
              <div className="space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed font-semibold">
                  UPTD Puskesmas Pondok Benda
                </p>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                  Jalan Raya Siliwangi/Maruga No. 42, RT 003 / RW 004, Kelurahan Pondok Benda, Kecamatan Pamulang, Kota Tangerang Selatan, Provinsi Banten, Indonesia.
                </p>
                <div className="inline-flex items-center px-2.5 py-1 rounded-sm bg-slate-100 text-slate-700 font-mono text-xs font-bold">
                  Kode Pos: 15416
                </div>
              </div>
            </div>

            {/* Local Reference / Patokan Utama Area */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-800 font-display flex items-center gap-2 mb-3">
                <HelpCircle className="w-5 h-5 text-teal-600 shrink-0" />
                Petunjuk Patokan Lokal
              </h3>
              
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed mb-4">
                Memudahkan pencarian lokasi warga Tangerang Selatan terdekat:
              </p>
              
              <ul className="space-y-3">
                <li className="text-xs md:text-sm text-slate-600 flex items-start gap-2">
                  <Navigation className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    Berjarak sekitar <strong>850 meter</strong> dari pusat Kantor Walikota Tangerang Selatan (sekitar 5 menit berkendara menyusuri Jalan Raya Maruga).
                  </span>
                </li>
                <li className="text-xs md:text-sm text-slate-600 flex items-start gap-2">
                  <Navigation className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    Terletak tepat di persimpangan strategis Jalan Raya Pondok Benda, berdampingan dekat dengan <strong>Kantor Kelurahan Pondok Benda</strong> Pamulang.
                  </span>
                </li>
              </ul>
            </div>

            {/* Accessibility & Parking Spaces details */}
            <div className="bg-teal-50/40 p-6 rounded-2xl border border-teal-200/40 shadow-xs">
              <h3 className="text-base font-bold text-teal-900 font-display flex items-center gap-2 mb-3">
                <Car className="w-5 h-5 text-teal-700 shrink-0" />
                Aksesibilitas & Sarana Parkir
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm">
                <div className="p-3 bg-white/70 rounded-xl border border-teal-100">
                  <span className="font-bold text-teal-900 block mb-1">Akses Disabilitas</span>
                  <div className="flex items-center gap-1.5 text-slate-600 mt-1">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Ramp / Jalur Kursi Roda</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 mt-1">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Pegangan Rambatan Lansia</span>
                  </div>
                </div>
                
                <div className="p-3 bg-white/70 rounded-xl border border-teal-100">
                  <span className="font-bold text-teal-900 block mb-1">Lahan Parkir</span>
                  <div className="flex items-center gap-1.5 text-slate-600 mt-1">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Parkir Motor Mandiri</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 mt-1">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Drop-off Ambulans Lepas</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Google Maps styled element & Contact block */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Interactive MAP container with professional fallback */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex-1 flex flex-col">
              <div className="bg-slate-100 relative h-72 md:h-96 flex-1">
                {/* Embedded OSM / Google Maps Embed for realism */}
                <iframe 
                  title="Peta Navigasi Google Maps UPTD Puskesmas Pondok Benda"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.5786411993466!2d106.71184857503831!3d-6.31891969367035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69e59d4fc9bb5f%3A0xe54df6a836da4cfb!2sPuskesmas%20Pondok%20Benda!5e0!3m2!1sid!2sid!4v1717904000000!5m2!1sid!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-20 contrast-110 hover:grayscale-0 transition-all duration-300"
                ></iframe>
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-150 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  Koordinat: <code className="bg-slate-200 px-1 py-0.5 rounded font-bold">-6.318919, 106.711848</code>
                </div>
                <a 
                  href="https://maps.app.goo.gl/35mNbeD9A1T4bE5b7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-lg bg-teal-600 text-white font-semibold text-xs hover:bg-teal-700 flex items-center gap-1 transition"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Buka di Google Maps
                </a>
              </div>
            </div>

            {/* Quick Contact cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {contacts.map((contact, index) => {
                const IconComp = contact.icon;
                return (
                  <div key={index} className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 text-[11px] block leading-tight">
                        {contact.title}
                      </span>
                      <span className="text-teal-800 font-bold text-xs mt-1 block select-all">
                        {contact.value}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5 leading-tight">
                        {contact.sub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
