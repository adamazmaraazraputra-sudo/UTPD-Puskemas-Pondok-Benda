/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, Search, Smartphone, Info, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';
import { ClinicSchedule } from '../types.js';

export default function ScheduleTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDay, setSelectedDay] = useState<string>('ALL');

  const rawSchedules: ClinicSchedule[] = [
    {
      id: 'sch1',
      polyName: 'Poli Umum',
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
      regHours: '07:30 - 11:30 WIB',
      serveHours: '08:00 - 14:00 WIB',
      quota: '120 Pasien / Hari',
      notes: 'Melayani konsultasi umum, rujukan JKN, pembuatan KIR sehat, tindik medis.'
    },
    {
      id: 'sch2',
      polyName: 'Poli Gigi & Mulut',
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      regHours: '07:30 - 10:30 WIB',
      serveHours: '08:00 - 12:30 WIB',
      quota: '30 Pasien / Hari',
      notes: 'Tindakan konservasi gigi, pembersihan karang, pencabutan. Kuota terbatas harian.'
    },
    {
      id: 'sch3',
      polyName: 'Poli KIA/KB & Imunisasi',
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      regHours: '07:30 - 11:00 WIB',
      serveHours: '08:00 - 13:00 WIB',
      quota: '50 Pasien / Hari',
      notes: 'Pemeriksaan hamil (ANC), KB pasang/lepas, imunisasi rutin bayi (BCG/DPT/MR).'
    },
    {
      id: 'sch4',
      polyName: 'Poli Lansia & PTM',
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      regHours: '07:30 - 11:00 WIB',
      serveHours: '08:00 - 12:15 WIB',
      quota: '60 Pasien / Hari',
      notes: 'Khusus pasien ≥ 60 tahun & pemantauan Penyakit Tidak Menular (Diabetes, Hipertensi).'
    },
    {
      id: 'sch5',
      polyName: 'Poli MTBS (Balita Sakit)',
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
      regHours: '07:30 - 11:00 WIB',
      serveHours: '08:00 - 13:00 WIB',
      quota: '40 Balita / Hari',
      notes: 'Pemeriksaan terpadu balita sakit usia 0-5 tahun (infeksi, demam, diare, tumbuh kembang).'
    },
    {
      id: 'sch6',
      polyName: 'UGD & PONED 24 Jam',
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
      regHours: 'Terbuka 24 Jam Non-stop',
      serveHours: 'Meluncur Instan 24 Jam',
      quota: 'Tanpa Batas Kuota',
      notes: 'Khusus kegawatdaruratan medis, kecelakaan, persalinan normal darurat malam hari.'
    }
  ];

  const daysFilterOptions = [
    { value: 'ALL', label: 'Semua Hari' },
    { value: 'Senin', label: 'Senin' },
    { value: 'Selasa', label: 'Selasa' },
    { value: 'Rabu', label: 'Rabu' },
    { value: 'Kamis', label: 'Kamis' },
    { value: 'Jumat', label: 'Jumat' },
    { value: 'Sabtu', label: 'Sabtu' },
    { value: 'Minggu', label: 'Minggu/UGD' }
  ];

  const filteredSchedules = rawSchedules.filter(sch => {
    const matchesSearch = sch.polyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          sch.notes.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDay = selectedDay === 'ALL' || sch.days.includes(selectedDay);
    return matchesSearch && matchesDay;
  });

  return (
    <section id="jadwal-poliklinik" className="py-16 bg-white border-b border-slate-100 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase">
            Informasi Kunjungan Pasien
          </span>
          <h2 className="mt-3 text-3xl font-bold font-display text-slate-800 tracking-tight sm:text-4xl">
            Jadwal Operasional & Poliklinik
          </h2>
          <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
            Perhatikan pembagian waktu pendaftaran loket fisik dan waktu operasional dokter demi kelancaran pengantrean Anda.
          </p>
        </div>

        {/* CTA Banner For Digital App Registration */}
        <div className="mb-10 bg-gradient-to-r from-emerald-500/10 via-teal-500/15 to-teal-500/10 p-6 md:p-8 rounded-2xl border border-teal-500/20 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex gap-4 items-start max-w-2xl">
            <div className="p-3 bg-teal-600 text-white rounded-xl shadow-sm mt-1 shrink-0">
              <Smartphone className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h4 className="font-bold text-teal-900 font-display text-base md:text-lg">
                Hindari Antrean Fisik! Daftar Online Sebelum Datang Ke Lokasi
              </h4>
              <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
                Pasien BPJS/Umum disarankan mengunduh aplikasi resmi untuk pesan nomor antrean puskesmas secara praktis dari rumah guna menghemat waktu tunggu di kluster penunggu.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-teal-800 font-semibold">
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Kuota Terjamin
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Bebas Antre Loket Utama
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Terpantau Real-time
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0 justify-end">
            <a 
              href="https://play.google.com/store/apps/details?id=co.id.bpjs.user" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Unduh Mobile JKN di Google Play Store" 
              className="px-5 py-3 rounded-xl bg-teal-700 text-white font-semibold text-xs md:text-sm text-center shadow-md hover:bg-teal-800 active:scale-98 transition duration-150 flex items-center justify-center gap-2 border border-teal-800"
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              Unduh Mobile JKN
            </a>
            <a 
              href="https://sipandaikemas.tangerangselatankota.go.id" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Registrasi di Portal Si Pandai Kemas Tangsel"
              className="px-5 py-3 rounded-xl bg-white text-teal-800 font-semibold text-xs md:text-sm text-center shadow-xs hover:bg-slate-50 border border-teal-300 active:scale-98 transition duration-150 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              Portal Si Pandai Kemas Tangsel
            </a>
          </div>
        </div>

        {/* Filters and Search toolbar */}
        <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Day selection badges */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {daysFilterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSelectedDay(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold select-none border transition-all ${
                  selectedDay === opt.value
                    ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72 leading-none">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Cari Poli atau info layanan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-xs md:text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-slate-50/50"
            />
          </div>

        </div>

        {/* Schedule Table Layout container */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 text-xs font-bold font-display">
                  <th className="py-4 px-5">Nama Poliklinik</th>
                  <th className="py-4 px-4">Hari Operasional</th>
                  <th className="py-4 px-4">
                    <div className="flex items-center gap-1.5 text-teal-700">
                      <Clock className="w-3.5 h-3.5" />
                      Jam Pendaftaran Loket
                    </div>
                  </th>
                  <th className="py-4 px-4">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Calendar className="w-3.5 h-3.5" />
                      Jam Pelayanan Dokter
                    </div>
                  </th>
                  <th className="py-4 px-4">Estimasi Kuota</th>
                  <th className="py-3 px-5 max-w-xs">Uraian / Catatan Khusus Medis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 text-xs md:text-sm">
                {filteredSchedules.length > 0 ? (
                  filteredSchedules.map((sch) => {
                    const isUgd = sch.polyName.includes('UGD');
                    return (
                      <tr 
                        key={sch.id} 
                        className={`hover:bg-slate-50/70 transition-colors ${
                          isUgd ? 'bg-red-50/5 hover:bg-red-50/30' : ''
                        }`}
                      >
                        <td className="py-4 px-5 font-bold font-display text-slate-800">
                          {sch.polyName}
                          {isUgd && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-rose-100 text-rose-700 uppercase animate-pulse">
                              Darurat UTAMA
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-wrap gap-1">
                            {sch.days.map((d, id) => (
                              <span 
                                key={id} 
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                  d === 'Minggu' 
                                    ? 'bg-rose-100 text-rose-700' 
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 font-semibold text-teal-700 font-mono">
                          {sch.regHours}
                        </td>
                        <td className="py-4 px-4 font-semibold text-emerald-800 font-mono">
                          {sch.serveHours}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-sm text-[11px] font-medium ${
                            isUgd ? 'bg-rose-100 text-rose-800 font-semibold' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {sch.quota}
                          </span>
                        </td>
                        <td className="py-4 px-5 max-w-xs text-slate-500 leading-relaxed text-xs">
                          {sch.notes}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      <Info className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      Tidak ditemukan jadwal poliklinik pencarian &ldquo;{searchTerm}&rdquo; di hari terpilih.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Disclaimer Informative Note */}
        <div className="mt-4 flex gap-2 items-start text-xs text-slate-400">
          <Info className="w-4 h-4 text-slate-350 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            * Jam pendaftaran loket ditutup lebih awal guna memberi ruang bagi penyelesaian diagnostik pasien yang telah masuk piringan antrean klinis. Mohon hadir tepat waktu sesuai anjuran di atas. Hari Minggu & Hari Besar Nasional Libur Pelayanan Poliklinik Reguler, UGD tetap siaga 24 Jam.
          </p>
        </div>

      </div>
    </section>
  );
}
