/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Volume2, AlertCircle, Sparkles } from 'lucide-react';

export default function RunningTicker() {
  const currentYear = new Date().getFullYear();
  const notices = [
    `Selamat Datang di Website Resmi UPTD Puskesmas Pondok Benda, Kota Tangerang Selatan faskes berakreditasi PARIPURNA tahun ${currentYear}.`,
    "Gunakan aplikasi Mobile JKN untuk pendaftaran antrean pelayanan bagi pemegang kartu BPJS Kesehatan.",
    "Pelayanan UGD & persalinan PONED siaga 24 Jam penuh setiap hari termasuk hari besar nasional.",
    "Dukung program Kota Tangerang Selatan bebas Stunting dengan rutin membawa Balita Anda ke Posyandu terdekat.",
    "Gunakan saluran pengaduan resmi atau langsung sampaikan saran penyempurnaan fasilitas ke kotak saran digital kami."
  ];

  return (
    <div id="running-ticker" className="bg-teal-900 border-b border-teal-800 text-teal-100 py-2.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs overflow-hidden h-6">
        
        {/* Ticker Title/Label */}
        <div className="flex items-center gap-1.5 shrink-0 bg-teal-850 px-2.5 py-1 rounded-sm text-yellow-350 font-bold tracking-wider z-10 mr-4 shadow-sm select-none">
          <Volume2 className="w-3.5 h-3.5 animate-pulse" />
          <span className="uppercase text-[10px]">Info Terkini:</span>
        </div>

        {/* Scrolling text zone */}
        <div className="relative flex-1 overflow-hidden select-none">
          <div className="flex whitespace-nowrap animate-marquee gap-12 font-medium">
            {notices.map((notice, index) => (
              <span key={index} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                {notice}
              </span>
            ))}
            {/* Same list repeated once to ensure smooth looping layout */}
            {notices.map((notice, index) => (
              <span key={`dup-${index}`} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                {notice}
              </span>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
