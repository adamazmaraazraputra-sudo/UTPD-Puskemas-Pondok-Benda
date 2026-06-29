/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, Clock, Shield, AlertCircle, CheckCircle2, ArrowUpRight, HelpCircle } from 'lucide-react';

export default function PublicComplaint() {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [poly, setPoly] = useState('');
  const [complaintDetail, setComplaintDetail] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const polyOptions = [
    "Poli Umum",
    "Poli Gigi & Mulut",
    "Poli KIA/KB/Imunisasi",
    "Poli Lansia & PTM",
    "Poli MTBS (Balita Sakit)",
    "Unit Gawat Darurat (UGD 24 Jam)",
    "Loket Pendaftaran & Administrasi",
    "Layanan Farmasi / Apotek",
    "Layanan Laboratorium",
    "Urusan Umum / Parkir / Fasilitas"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');
    
    // Core validations
    if (!whatsapp || !visitDate || !poly || !complaintDetail) {
      setErrorMsg('Harap lengkapi seluruh kolom formulir yang wajib bertanda bintang (*).');
      return;
    }

    // Basic WhatsApp validation
    if (!/^\d{9,16}$/.test(whatsapp.replace(/\D/g, ''))) {
      setErrorMsg('Harap masukkan nomor WhatsApp yang valid (hanya angka, misal: 081234567890).');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name ? name.trim() : 'Anonim',
          whatsapp: whatsapp.trim(),
          visitDate,
          poly,
          complaintDetail: complaintDetail.trim()
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Terjadi gangguan saat menyimpan pengaduan Anda.');
      }

      setSuccessMsg(result.message);
      // Reset form variables
      setName('');
      setWhatsapp('');
      setVisitDate('');
      setPoly('');
      setComplaintDetail('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Mohon maaf, kegagalan jaringan saat mengirim aduan. Coba lagi dalam beberapa saat.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="pengaduan-publik" className="py-16 bg-white border-b border-slate-100 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Column */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase">
            Saluran Kritik & Aspirasi Digital
          </span>
          <h2 className="mt-3 text-3xl font-bold font-display text-slate-800 tracking-tight sm:text-4xl">
            Kotak Saran & Pengaduan
          </h2>
          <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
            Laporkan kendala pelayanan, ketimpangan antrean, atau usulan inovasi secara rahasia dan aman demi kepuasan bersama.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Workflow SLA & SP4N-LAPOR info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Alur Kerja Pengaduan */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h3 className="text-base font-bold text-slate-800 font-display flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-teal-600 shrink-0" />
                Alur & SLA Penyelesaian
              </h3>
              
              <ol className="relative border-l border-teal-200/60 ml-3 space-y-5">
                <li className="ml-6">
                  <span className="absolute -left-3.5 flex items-center justify-center w-7 h-7 bg-teal-100 text-teal-800 font-bold text-xs rounded-full">
                    1
                  </span>
                  <p className="font-semibold text-slate-800 text-xs md:text-sm">Pengaduan Masuk</p>
                  <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                    Sistem mengarsipkan aduan Anda secara aman di rekam data lokal manajemen UPTD.
                  </p>
                </li>
                <li className="ml-6">
                  <span className="absolute -left-3.5 flex items-center justify-center w-7 h-7 bg-teal-100 text-teal-800 font-bold text-xs rounded-full">
                    2
                  </span>
                  <p className="font-semibold text-slate-800 text-xs md:text-sm">Verifikasi & Penyelidikan (Maks. 2x24 Jam)</p>
                  <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                    Kepala Sub Bagian TU serta penanggung jawab kluster melakukan evaluasi operasional internal.
                  </p>
                </li>
                <li className="ml-6">
                  <span className="absolute -left-3.5 flex items-center justify-center w-7 h-7 bg-teal-100 text-teal-800 font-bold text-xs rounded-full">
                    3
                  </span>
                  <p className="font-semibold text-slate-800 text-xs md:text-sm">Tindakan Korektif & Balasan</p>
                  <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                    Balasan perbaikan akan langsung dikirim oleh Call Puskesmas ke nomor WhatsApp Anda.
                  </p>
                </li>
              </ol>
            </div>

            {/* Privasi Security Card */}
            <div className="bg-teal-50/50 p-6 rounded-2xl border border-teal-100 flex items-start gap-4">
              <div className="p-2 bg-teal-600 text-white rounded-lg shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-teal-900 text-sm font-display mb-1">
                  Jaminan Privasi & Kerahasiaan Identitas
                </h4>
                <p className="text-slate-650 text-xs leading-relaxed">
                  Pasien diperbolehkan mencantumkan nama samaran/Anonim. Informasi whatsapp Anda hanya digunakan secara eksklusif untuk notifikasi progres keluhan dan penyelesaian klinis.
                </p>
              </div>
            </div>

            {/* SP4N-LAPOR Connection */}
            <div className="bg-red-50/40 p-6 rounded-2xl border border-red-200/40">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-sm">
                  Saluran Nasional RI
                </span>
                <span className="text-[11px] text-slate-400">Instansi: Dinkes Tangsel</span>
              </div>
              <h4 className="font-bold text-slate-800 font-display text-sm mb-1.5 flex items-center gap-1">
                Layanan Aspirasi & Pengaduan Rakyat Online (SP4N LAPOR!)
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                Jika Anda merasa pengaduan lokal kurang direspons cepat, Anda berhak menyalurkan laporan resmi Anda langsung ke kanal terintegrasi Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (PANRB).
              </p>
              <a 
                href="https://www.lapor.go.id" 
                target="_blank" 
                rel="noopener noreferrer"
                role="button"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-rose-700 bg-rose-100 hover:bg-rose-200 rounded-lg transition"
              >
                Kunjungi SP4N-LAPOR!
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Dynamic Form UI */}
          <div className="lg:col-span-7 bg-slate-50/50 rounded-2xl p-6 md:p-8 border border-slate-200">
            <h3 className="text-sm font-bold font-display text-slate-700 tracking-wide uppercase mb-6 flex items-center gap-1.5">
              <span className="w-1.5 h-4 bg-teal-600 rounded"></span>
              Isi Formulir Aspirasi Elektronik
            </h3>

            {successMsg && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-800 flex items-start gap-3 text-xs md:text-sm shadow-xs animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <p className="font-bold">Laporan Berhasil Disimpan!</p>
                  <p className="mt-1">{successMsg}</p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 flex items-start gap-3 text-xs md:text-sm animate-fade-in">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed font-medium">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name - Optional */}
                <div className="flex flex-col">
                  <label htmlFor="comp-name" className="text-xs font-semibold text-slate-600 mb-1">
                    Nama Pasien <span className="text-slate-400 font-normal">(Opsional - demi privasi)</span>
                  </label>
                  <input
                    type="text"
                    id="comp-name"
                    placeholder="Contoh: Budi Santoso atau Anonim"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-4 py-2.5 border border-slate-300 bg-white rounded-xl text-xs md:text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>

                {/* WhatsApp - Required */}
                <div className="flex flex-col">
                  <label htmlFor="comp-wa" className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    Nomor WhatsApp Aktif <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <input
                    type="tel"
                    id="comp-wa"
                    required
                    placeholder="Contoh: 081234567890 (Wajib)"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="px-4 py-2.5 border border-slate-300 bg-white rounded-xl text-xs md:text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Visit Date - Required */}
                <div className="flex flex-col">
                  <label htmlFor="comp-date" className="text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Kunjungan Kejadian <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <input
                    type="date"
                    id="comp-date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="px-4 py-2.5 border border-slate-300 bg-white rounded-xl text-xs md:text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-slate-700"
                  />
                </div>

                {/* Poly Chosen - Required */}
                <div className="flex flex-col">
                  <label htmlFor="comp-poly" className="text-xs font-semibold text-slate-700 mb-1">
                    Bagian / Poliklinik Terkait <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <select
                    id="comp-poly"
                    required
                    value={poly}
                    onChange={(e) => setPoly(e.target.value)}
                    className="px-4 py-2.5 border border-slate-300 bg-white rounded-xl text-xs md:text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-slate-700"
                  >
                    <option value="" disabled>-- Pilih Poliklinik/Layanan --</option>
                    {polyOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Complaint detail - Required */}
              <div className="flex flex-col">
                <label htmlFor="comp-detail" className="text-xs font-semibold text-slate-700 mb-1">
                  Uraian Detail Masukan, Saran, atau Keluhan <span className="text-rose-500 font-bold">*</span>
                </label>
                <textarea
                  id="comp-detail"
                  required
                  rows={4}
                  placeholder="Ketik rincian keluhan Anda secara sopan, objektif, dan faktual..."
                  value={complaintDetail}
                  onChange={(e) => setComplaintDetail(e.target.value)}
                  className="px-4 py-3 border border-slate-300 bg-white rounded-xl text-xs md:text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-y"
                ></textarea>
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs md:text-sm shadow-md flex items-center justify-center gap-2 active:scale-98 transition disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Menyimpan laporan...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Kirim Laporan Pengaduan Resmi
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
