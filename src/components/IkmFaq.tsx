/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, Star, Sparkles, Smile, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function IkmFaq() {
  const [userRating, setUserRating] = useState<number>(0);
  const [voted, setVoted] = useState<boolean>(false);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [totalVotes, setTotalVotes] = useState<number>(342);
  const [averageScore, setAverageScore] = useState<number>(4.76);
  
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  const handleVote = (rating: number) => {
    // Dynamically calculate average rating simulation
    const newTotal = totalVotes + 1;
    const newAvg = parseFloat(((averageScore * totalVotes + rating) / newTotal).toFixed(2));
    setAverageScore(newAvg);
    setTotalVotes(newTotal);
    setUserRating(rating);
    setVoted(true);
  };

  const faqs = [
    {
      id: 'faq-1',
      question: 'Bagaimana cara melakukan pendaftaran antrean berobat secara online?',
      answer: 'Bagi pasien JKN/BPJS, Anda dapat mendaftar antrean faskes secara praktis melalui aplikasi Mobile JKN (pilih Faskes Tingkat Pertama Puskesmas Pondok Benda). Bagi pasien mandiri umum non-BPJS daerah Tangsel, pendaftaran berobat dapat diakses lewat Web Portal Si Pandai Kemas Tangsel paling lambat H-1 kunjungan.'
    },
    {
      id: 'faq-2',
      question: 'Apakah pelayanan UGD & persalinan PONED siaga selama 24 jam?',
      answer: 'Ya, Unit Gawat Darurat (UGD) serta Pelayanan Obstetrik Neonatal Emergensi Dasar (PONED) untuk kehamilan risiko tinggi serta persalinan normal siaga penuh 7 hari seminggu (24 jam nonstop), didukung oleh bidan dan perawat jaga terlatih.'
    },
    {
      id: 'faq-3',
      question: 'Saya tidak memiliki asuransi BPJS Kesehatan, apakah tetap bisa dilayani?',
      answer: 'Puskesmas tetap sangat terbuka bagi seluruh lapisan masyarakat yang tidak memiliki kartu BPJS Kesehatan. Anda dapat dilayani secara umum sebagai pasien mandiri sesuai dengan rincian biaya retribusi pelayanan kesehatan daerah Kota Tangerang Selatan yang sangat terjangkau.'
    },
    {
      id: 'faq-4',
      question: 'Apa saja syarat membuat Surat Keterangan Sehat (Kir Sehat) di Poli Umum?',
      answer: 'Silakan mengunjungi poli umum dengan membawa fotokopi KTP/KIA/Kartu Keluarga yang sah. Layanan Kir Sehat umumnya ditujukan untuk syarat masuk sekolah, lamaran pekerjaan non-CPNS, dan pendaftaran pernikahan (surat keterangan bebas narkoba / syarat nikah).'
    }
  ];

  return (
    <section id="kepuasan-faq" className="py-16 bg-slate-50 border-t border-b border-gray-250/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* IKM Gauge & Interactive Polling */}
          <div className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-sm">
            
            <div className="flex items-center gap-1.5 text-xs text-teal-600 font-bold bg-teal-50 px-3 py-1 rounded-full w-fit mb-4">
              <Smile className="w-3.5 h-3.5" />
              Sesuai Permenpan RB No. 14 / 2017
            </div>

            <h3 className="text-xl font-bold text-gray-950 mb-1">
              Survei Kepuasan Masyarakat (IKM)
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Nilai akuntabilitas mutu pelayanan UPTD Puskesmas Pondok Benda dihitung berkala secara transparan.
            </p>

            {/* Score Big Display */}
            <div className="flex items-baseline gap-3 bg-teal-900 border-b-4 border-yellow-350 p-5 rounded-xl text-white mb-6">
              <span className="text-5xl font-black font-mono">89.65</span>
              <div>
                <span className="text-yellow-350 font-bold text-xs uppercase tracking-widest block">Mutu Layanan: A</span>
                <span className="text-teal-200 font-medium text-xs block">Sangat Baik (Triwulan I 2026)</span>
              </div>
            </div>

            {/* Interactive Rating Area */}
            <div className="border border-slate-100 bg-slate-50/50 rounded-xl p-5 text-center">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-3 block">
                Bantu Kami Terus Meningkatkan Diri
              </h4>
              <p className="text-sm text-slate-700 font-medium mb-3">
                Bagaimana tingkat kepuasan Anda terhadap fasilitas & pelayanan kami hari ini?
              </p>

              {!voted ? (
                <div>
                  <div className="flex justify-center items-center gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        id={`btn-star-ikm-${star}`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => handleVote(star)}
                        className="p-1 focus:outline-none transition-transform hover:scale-110 active:scale-95"
                      >
                        <Star 
                          className={`w-8 h-8 ${
                            star <= (hoverRating || userRating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          } transition-colors duration-100`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 block">
                    Total kontribusi: {totalVotes} Ulasan (Rata-rata: {averageScore} ★)
                  </span>
                </div>
              ) : (
                <div className="animate-fade-in text-teal-900 font-semibold text-sm py-2">
                  <div className="inline-flex justify-center items-center gap-1 text-emerald-600 mb-1">
                    <HeartHandshake className="w-5 h-5" /> Terima Kasih Atas Penilaian Anda!
                  </div>
                  <p className="text-xs text-gray-500 font-normal">
                    Ulasan Anda telah tersimpan secara anonim sebagai data pendukung evaluasi internal faskes.
                    <br />
                    Ulasan rata-rata saat ini: <strong className="text-slate-800">{averageScore} ★</strong> berdasarkan {totalVotes} suara keseluruhan.
                  </p>
                </div>
              )}
            </div>

          </div>

          {/* FAQs Accordeon Column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-1.5 text-xs text-gray-600 font-bold bg-white border border-gray-200 px-3 py-1 rounded-full w-fit mb-4">
              <HelpCircle className="w-3.5 h-3.5 text-teal-600" />
              Pusat Panduan Pasien
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Mengenal Alur & Prosedur Puskesmas
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              Berikut jawaban atas hal-hal krusial yang paling sering ditanyakan oleh pasien baru terkait kunjungan fisik maupun regulasi administrasi.
            </p>

            {/* Accordion Container */}
            <div className="space-y-3.5">
              {faqs.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div 
                    key={faq.id} 
                    id={faq.id}
                    className="bg-white rounded-lg border border-gray-200 shadow-xs hover:border-gray-200 transition-colors overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      id={`btn-faq-trigger-${faq.id}`}
                      className="w-full text-left px-5 py-4 focus:outline-none flex items-center justify-between gap-4 select-none"
                    >
                      <span className="font-bold text-gray-900 text-sm sm:text-base hover:text-teal-600 transition-colors">
                        {faq.question}
                      </span>
                      <span className="text-teal-600 text-lg font-bold shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-gray-600 border-t border-gray-50 bg-slate-50/20 leading-relaxed animate-fade-in">
                        {faq.answer}
                      </div>
                    )}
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
