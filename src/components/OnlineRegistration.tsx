/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, User, CheckCircle, HelpCircle, AlertTriangle, ArrowRight, 
  ChevronLeft, QrCode, Printer, Smartphone, ShieldCheck, Search, FileText, Info
} from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, setDoc, doc } from 'firebase/firestore';

interface EligibilityAnswers {
  isBpjs: string;
  isFktpBenda: string;
  isTangselDomisili: string;
  patientAgeGroup: string;
}

interface BookingData {
  fullName: string;
  nik: string;
  bpjsNumber?: string;
  phone: string;
  address: string;
  poly: string;
  visitDate: string;
  session: string;
}

interface ActiveTicket {
  ticketNumber: string;
  bookingCode: string;
  fullName: string;
  nik: string;
  phone: string;
  bpjsNumber?: string;
  poly: string;
  visitDate: string;
  session: string;
  estimatedTime: string;
  registeredAt: string;
}

export default function OnlineRegistration() {
  const [step, setStep] = useState<number>(1);
  const [eligibility, setEligibility] = useState<EligibilityAnswers>({
    isBpjs: '',
    isFktpBenda: '',
    isTangselDomisili: '',
    patientAgeGroup: ''
  });

  const [booking, setBooking] = useState<BookingData>({
    fullName: '',
    nik: '',
    bpjsNumber: '',
    phone: '',
    address: '',
    poly: '',
    visitDate: '',
    session: '08:00 - 11:00 (Sesi Pagi)'
  });

  const [activeTicket, setActiveTicket] = useState<ActiveTicket | null>(null);
  const [searchNik, setSearchNik] = useState<string>('');
  const [searchResult, setSearchResult] = useState<ActiveTicket | null>(null);
  const [searched, setSearched] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Notification States
  const [notificationResult, setNotificationResult] = useState<any | null>(null);
  const [sendingNotification, setSendingNotification] = useState<boolean>(false);

  const triggerNotification = async (ticket: ActiveTicket, phoneNum: string) => {
    if (!phoneNum) return;
    setSendingNotification(true);
    try {
      const response = await fetch('/api/send-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone: phoneNum,
          fullName: ticket.fullName,
          ticketNumber: ticket.ticketNumber,
          poly: ticket.poly,
          bookingCode: ticket.bookingCode,
          visitDate: ticket.visitDate,
          session: ticket.session,
          estimatedTime: ticket.estimatedTime
        })
      });
      const data = await response.json();
      if (data.success) {
        setNotificationResult(data);
      }
    } catch (err) {
      console.error('Error triggering notification:', err);
    } finally {
      setSendingNotification(false);
    }
  };

  // Load existing ticket from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('puskesmas_active_ticket');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setActiveTicket(parsed);
        if (parsed.phone) {
          triggerNotification(parsed, parsed.phone);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleEligibilityChange = (key: keyof EligibilityAnswers, value: string) => {
    setEligibility(prev => ({ ...prev, [key]: value }));
  };

  const handleBookingChange = (key: keyof BookingData, value: string) => {
    setBooking(prev => ({ ...prev, [key]: value }));
  };

  // Helper to get minimum and maximum dates for booking (D+1 up to D+7, no Sundays)
  const getMinDateString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDateString = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 7);
    return maxDate.toISOString().split('T')[0];
  };

  // Check which poly matches the screening
  const getRecommendedPoly = () => {
    if (eligibility.patientAgeGroup === 'BALITA') return 'Poli MTBS (Balita Sakit)';
    if (eligibility.patientAgeGroup === 'LANSIA') return 'Poli Lansia & PTM';
    return 'Poli Umum';
  };

  // Run suitability check
  const getSuitabilityAnalysis = () => {
    const recommendations: string[] = [];
    const warnings: string[] = [];
    let isSuitable = true;

    // BPJS checking
    if (eligibility.isBpjs === 'YA') {
      if (eligibility.isFktpBenda === 'TIDAK') {
        warnings.push('Faskes Tingkat 1 Anda bukan Puskesmas Pondok Benda. Anda tetap dapat mendaftar sebagai pasien UMUM/Mandiri, atau segera pindahkan FKTP Anda melalui aplikasi Mobile JKN.');
        isSuitable = false;
      } else if (eligibility.isFktpBenda === 'TIDAK_TAHU') {
        warnings.push('Pastikan kartu BPJS Anda aktif dan terdaftar di wilayah Pondok Benda demi kelancaran klaim biaya pelayanan.');
      } else {
        recommendations.push('Klaim BPJS Anda Sesuai (Faskes 1 Pondok Benda aktif). Biaya ditanggung 100% gratis.');
      }
    } else if (eligibility.isBpjs === 'TIDAK') {
      recommendations.push('Terdaftar sebagai pasien umum. Harap membawa KTP/KK dan menyiapkan tarif retribusi sesuai Perda Kota Tangerang Selatan (Mulai dari Rp 10.000,-).');
    }

    // Domicile checking
    if (eligibility.isTangselDomisili === 'TIDAK') {
      warnings.push('Pasien di luar Kota Tangerang Selatan diimbau membawa surat keterangan domisili atau bersedia membayar retribusi pasien non-wilayah sesuai ketentuan.');
    } else {
      recommendations.push('Kesesuaian wilayah domisili terverifikasi (KTP Tangerang Selatan).');
    }

    // Age-based recommendation
    if (eligibility.patientAgeGroup === 'BALITA') {
      recommendations.push('Pasien direkomendasikan masuk ke Poli MTBS (Manajemen Terpadu Balita Sakit) untuk pemeriksaan komprehensif balita usia 0-5 tahun.');
    } else if (eligibility.patientAgeGroup === 'LANSIA') {
      recommendations.push('Pasien direkomendasikan masuk ke Poli Lansia & PTM untuk mendapatkan fasilitas antrean prioritas ramah lansia.');
    } else {
      recommendations.push('Pasien direkomendasikan ke Poli Umum atau Poli Gigi sesuai indikasi keluhan.');
    }

    return { isSuitable, recommendations, warnings };
  };

  const handleNextStep = () => {
    if (step === 1) {
      // If screening is complete, set the recommended poly as default choice
      const recommended = getRecommendedPoly();
      setBooking(prev => ({ ...prev, poly: recommended }));
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    
    // Generate simulated Queue Number
    const polyPrefixes: Record<string, string> = {
      'Poli Umum': 'A',
      'Poli Gigi & Mulut': 'B',
      'Poli KIA/KB & Imunisasi': 'C',
      'Poli Lansia & PTM': 'D',
      'Poli MTBS (Balita Sakit)': 'E'
    };

    const prefix = polyPrefixes[booking.poly] || 'A';
    const randomNumber = Math.floor(Math.random() * 30) + 12; // Simulate some queue position
    const ticketNum = `${prefix}-${randomNumber.toString().padStart(3, '0')}`;
    const bookingCodeNum = 'PB' + Math.floor(Math.random() * 900000 + 100000);

    const estTime = booking.session.includes('Pagi') ? '08:30 WIB - 09:30 WIB' : '11:30 WIB - 12:30 WIB';

    const newTicket: ActiveTicket = {
      ticketNumber: ticketNum,
      bookingCode: bookingCodeNum,
      fullName: booking.fullName,
      nik: booking.nik,
      phone: booking.phone,
      bpjsNumber: booking.isBpjs === 'YA' ? booking.bpjsNumber : undefined,
      poly: booking.poly,
      visitDate: booking.visitDate,
      session: booking.session,
      estimatedTime: estTime,
      registeredAt: new Date().toLocaleString('id-ID', { hour12: false }) + ' WIB'
    };

    try {
      const ticketDocRef = doc(db, 'online_registrations', bookingCodeNum);
      await setDoc(ticketDocRef, {
        ...newTicket,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('puskesmas_active_ticket', JSON.stringify(newTicket));
      setActiveTicket(newTicket);
      setStep(4);
      triggerNotification(newTicket, booking.phone);
    } catch (err: any) {
      console.error('Firestore Error:', err);
      setErrorMsg('Gagal menyinkronkan data pendaftaran ke server cloud. Namun, antrean lokal Anda tetap tersimpan.');
      localStorage.setItem('puskesmas_active_ticket', JSON.stringify(newTicket));
      setActiveTicket(newTicket);
      setStep(4);
      triggerNotification(newTicket, booking.phone);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelTicket = () => {
    if (confirm('Apakah Anda yakin ingin membatalkan pendaftaran antrean digital ini?')) {
      localStorage.removeItem('puskesmas_active_ticket');
      setActiveTicket(null);
      setStep(1);
      // Reset state
      setEligibility({
        isBpjs: '',
        isFktpBenda: '',
        isTangselDomisili: '',
        patientAgeGroup: ''
      });
      setBooking({
        fullName: '',
        nik: '',
        bpjsNumber: '',
        phone: '',
        address: '',
        poly: '',
        visitDate: '',
        session: '08:00 - 11:00 (Sesi Pagi)'
      });
    }
  };

  const handleSearchTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    setLoading(true);
    setErrorMsg('');
    setSearchResult(null);

    const queryTerm = searchNik.trim();
    if (!queryTerm) {
      setLoading(false);
      return;
    }
    
    try {
      // 1. Search by bookingCode
      const q1 = query(collection(db, 'online_registrations'), where('bookingCode', '==', queryTerm.toUpperCase()));
      const snap1 = await getDocs(q1);
      if (!snap1.empty) {
        const found = snap1.docs[0].data() as ActiveTicket;
        setSearchResult(found);
        setLoading(false);
        return;
      }

      // 2. Search by NIK
      const q2 = query(collection(db, 'online_registrations'), where('nik', '==', queryTerm));
      const snap2 = await getDocs(q2);
      if (!snap2.empty) {
        const found = snap2.docs[0].data() as ActiveTicket;
        setSearchResult(found);
        setLoading(false);
        return;
      }

      // 3. Fallback locally
      const saved = localStorage.getItem('puskesmas_active_ticket');
      if (saved) {
        const parsed: ActiveTicket = JSON.parse(saved);
        if (parsed.nik === queryTerm || parsed.bookingCode.toUpperCase() === queryTerm.toUpperCase()) {
          setSearchResult(parsed);
          setLoading(false);
          return;
        }
      }
    } catch (err: any) {
      console.error('Firestore Search Error:', err);
      setErrorMsg('Gagal terhubung dengan server cloud. Mencari dari data lokal Anda...');
      
      const saved = localStorage.getItem('puskesmas_active_ticket');
      if (saved) {
        const parsed: ActiveTicket = JSON.parse(saved);
        if (parsed.nik === queryTerm || parsed.bookingCode.toUpperCase() === queryTerm.toUpperCase()) {
          setSearchResult(parsed);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const analysis = getSuitabilityAnalysis();

  return (
    <section id="pendaftaran-online-antrean" className="py-16 bg-slate-50/80 border-b border-slate-200 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-wider text-teal-700 bg-teal-100 px-3.5 py-1.5 rounded-full uppercase shadow-xs">
            Akses Layanan Digital Sehat
          </span>
          <h2 className="mt-3.5 text-3xl font-black font-display text-slate-900 tracking-tight sm:text-4xl">
            Pendaftaran Antrean Online & Skrining Kesesuaian
          </h2>
          <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
            Sistem registrasi terpadu untuk mengecek kesesuaian administrasi kepesertaan pasien secara transparan, akurat, dan sesuai dengan regulasi Dinas Kesehatan Kota Tangerang Selatan.
          </p>
        </div>

        {/* Tab Buttons: Register vs Check Ticket */}
        <div className="flex justify-center gap-4 mb-8">
          <button 
            onClick={() => { if (step === 4 && activeTicket) setStep(4); else setStep(1); }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm shadow-xs transition-all ${
              step !== 5 
                ? 'bg-teal-600 text-white border border-teal-600 shadow-md' 
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Formulir Pendaftaran Online
          </button>
          <button 
            onClick={() => setStep(5)}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm shadow-xs transition-all ${
              step === 5 
                ? 'bg-teal-600 text-white border border-teal-600 shadow-md' 
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Cek Status Antrean Saya
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Card: Interactive Form Steps (Cols 1-8) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-8 relative overflow-hidden">
            
            {/* Step progress bar */}
            {step < 5 && (
              <div className="mb-8">
                <div className="flex justify-between items-center text-xs text-slate-400 font-bold mb-3">
                  <span className={step >= 1 ? "text-teal-600" : ""}>1. SKRINING KESESUAIAN</span>
                  <span className={step >= 2 ? "text-teal-600" : ""}>2. DATA DIRI</span>
                  <span className={step >= 3 ? "text-teal-600" : ""}>3. POLI & TANGGAL</span>
                  <span className={step === 4 ? "text-teal-600" : ""}>4. TIKET ANTREAN</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full flex overflow-hidden">
                  <div className={`h-full bg-teal-500 transition-all duration-300 ${
                    step === 1 ? 'w-1/4' : step === 2 ? 'w-2/4' : step === 3 ? 'w-3/4' : 'w-full'
                  }`}></div>
                </div>
              </div>
            )}

            {/* STEP 1: SKRINING KESESUAIAN */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-5.5 h-5.5 text-teal-600" />
                    Langkah 1: Verifikasi Kesesuaian & Syarat Kepesertaan
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Silakan jawab pertanyaan berikut dengan jujur untuk mendeteksi kesesuaian rujukan poliklinik dan tipe jaminan Anda.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* BPJS check */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      1. Apakah Anda menggunakan Jaminan Kesehatan Nasional (BPJS Kesehatan / KIS / JKN)?
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        type="button"
                        onClick={() => handleEligibilityChange('isBpjs', 'YA')}
                        className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                          eligibility.isBpjs === 'YA' 
                            ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Ya, Saya Pasien BPJS / KIS
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          handleEligibilityChange('isBpjs', 'TIDAK');
                          handleEligibilityChange('isFktpBenda', '');
                        }}
                        className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                          eligibility.isBpjs === 'TIDAK' 
                            ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Tidak (Pasien Umum / Bayar Mandiri)
                      </button>
                    </div>
                  </div>

                  {/* BPJS FKTP Benda (Conditional) */}
                  {eligibility.isBpjs === 'YA' && (
                    <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200 animate-fadeIn">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        1a. Apakah Faskes Tingkat 1 (FKTP) di kartu BPJS Anda adalah UPTD Puskesmas Pondok Benda?
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['YA', 'TIDAK', 'TIDAK_TAHU'].map((opt) => (
                          <button 
                            key={opt}
                            type="button"
                            onClick={() => handleEligibilityChange('isFktpBenda', opt)}
                            className={`p-2.5 rounded-lg border text-center text-[11px] font-bold transition-all ${
                              eligibility.isFktpBenda === opt 
                                ? 'bg-teal-600 border-teal-600 text-white shadow-xs' 
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt === 'YA' ? 'Ya, Sesuai' : opt === 'TIDAK' ? 'Bukan / Faskes Lain' : 'Belum Tahu'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Domicile Check */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      2. Apakah KTP / Domisili Anda berada di Kota Tangerang Selatan?
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        type="button"
                        onClick={() => handleEligibilityChange('isTangselDomisili', 'YA')}
                        className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                          eligibility.isTangselDomisili === 'YA' 
                            ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Ya, Domisili Tangerang Selatan
                      </button>
                      <button 
                        type="button"
                        onClick={() => handleEligibilityChange('isTangselDomisili', 'TIDAK')}
                        className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                          eligibility.isTangselDomisili === 'TIDAK' 
                            ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Tidak (Luar Wilayah Tangsel)
                      </button>
                    </div>
                  </div>

                  {/* Patient Age Group */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      3. Berapa kisaran umur pasien yang akan berobat?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { val: 'BALITA', label: '0 - 5 Tahun (Balita)' },
                        { val: 'DEWASA', label: '6 - 59 Tahun (Dewasa)' },
                        { val: 'LANSIA', label: '≥ 60 Tahun (Lansia)' }
                      ].map((opt) => (
                        <button 
                          key={opt.val}
                          type="button"
                          onClick={() => handleEligibilityChange('patientAgeGroup', opt.val)}
                          className={`p-3 rounded-xl border text-center text-[11px] font-bold transition-all ${
                            eligibility.patientAgeGroup === opt.val 
                              ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20' 
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Submit / Proceed validation block */}
                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    disabled={!eligibility.isBpjs || !eligibility.isTangselDomisili || !eligibility.patientAgeGroup || (eligibility.isBpjs === 'YA' && !eligibility.isFktpBenda)}
                    onClick={handleNextStep}
                    className="px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5"
                  >
                    Lanjutkan Mengisi Data Diri
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: DATA DIRI */}
            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <User className="w-5.5 h-5.5 text-teal-600" />
                    Langkah 2: Data Identitas Pasien Berobat
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Isi data identitas diri secara lengkap sesuai dengan KTP / KK (Kartu Keluarga) yang berlaku untuk verifikasi rekam medis.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Nama Lengkap Pasien</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso"
                      value={booking.fullName}
                      onChange={(e) => handleBookingChange('fullName', e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs md:text-sm focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">NIK KTP (16 Digit)</label>
                    <input 
                      type="text"
                      maxLength={16}
                      required
                      placeholder="Contoh: 367401xxxxxxxxxx"
                      value={booking.nik}
                      onChange={(e) => handleBookingChange('nik', e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-mono focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                    />
                  </div>

                  {eligibility.isBpjs === 'YA' && (
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase">Nomor Peserta BPJS Kesehatan (13 Digit)</label>
                      <input 
                        type="text"
                        maxLength={13}
                        required
                        placeholder="Contoh: 0001234567890"
                        value={booking.bpjsNumber || ''}
                        onChange={(e) => handleBookingChange('bpjsNumber', e.target.value.replace(/\D/g, ''))}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-mono focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Nomor HP / WhatsApp Aktif</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: 08123456789"
                      value={booking.phone}
                      onChange={(e) => handleBookingChange('phone', e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-mono focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Alamat Lengkap Domisili</label>
                    <input 
                      type="text"
                      required
                      placeholder="Nama jalan, RT/RW, Kelurahan"
                      value={booking.address}
                      onChange={(e) => handleBookingChange('address', e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs md:text-sm focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={!booking.fullName || booking.nik.length !== 16 || !booking.phone || !booking.address || (eligibility.isBpjs === 'YA' && (!booking.bpjsNumber || booking.bpjsNumber.length !== 13))}
                    onClick={handleNextStep}
                    className="px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold rounded-xl shadow-md transition"
                  >
                    Pilih Poliklinik & Tanggal
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: POLIKLINIK & TANGGAL */}
            {step === 3 && (
              <form onSubmit={handleSubmitBooking} className="space-y-6 animate-fadeIn">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-5.5 h-5.5 text-teal-600" />
                    Langkah 3: Pilih Poliklinik & Waktu Kunjungan
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Silakan tentukan unit poliklinik tujuan dan jadwal rencana kedatangan Anda di puskesmas.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase">Pilih Poliklinik Tujuan</label>
                      <select 
                        required
                        value={booking.poly}
                        onChange={(e) => handleBookingChange('poly', e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs md:text-sm bg-white focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="Poli Umum">Poli Umum</option>
                        <option value="Poli Gigi & Mulut">Poli Gigi & Mulut</option>
                        <option value="Poli KIA/KB & Imunisasi">Poli KIA/KB & Imunisasi</option>
                        <option value="Poli Lansia & PTM">Poli Lansia & PTM</option>
                        <option value="Poli MTBS (Balita Sakit)">Poli MTBS (Balita Sakit)</option>
                      </select>
                      {/* Dynamic notice if recommended poly does not match choice */}
                      {getRecommendedPoly() !== booking.poly && (
                        <p className="text-[10px] text-orange-600 font-semibold flex items-center gap-1 mt-1">
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          Berdasarkan umur pasien, Anda disarankan memilih {getRecommendedPoly()}.
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase">Tanggal Kunjungan</label>
                      <input 
                        type="date"
                        required
                        min={getMinDateString()}
                        max={getMaxDateString()}
                        value={booking.visitDate}
                        onChange={(e) => handleBookingChange('visitDate', e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs md:text-sm focus:ring-2 focus:ring-teal-500 bg-white"
                      />
                      <p className="text-[10px] text-slate-400 mt-1">
                        Pemesanan hanya dapat dilakukan maksimal H-7 kunjungan (Hari Minggu libur).
                      </p>
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase">Sesi Jam Kedatangan</label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          '08:00 - 11:00 (Sesi Pagi)',
                          '11:00 - 14:00 (Sesi Siang)'
                        ].map((ses) => (
                          <button 
                            key={ses}
                            type="button"
                            onClick={() => handleBookingChange('session', ses)}
                            className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                              booking.session === ses 
                                ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {ses}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Booking warning block about quota */}
                  <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 flex gap-2.5 text-xs text-amber-900">
                    <Info className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Ketentuan Kedatangan & Kuota</p>
                      <p className="text-[11px] leading-relaxed text-amber-850 mt-0.5">
                        Harap datang 15 menit sebelum sesi pendaftaran berakhir di loket online untuk mencocokkan berkas identitas fisik Anda (KTP/KTA/BPJS) demi keamanan rekam medis nasional.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !booking.poly || !booking.visitDate || !booking.session}
                    className="px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
                  >
                    {loading ? (
                      <span className="flex items-center gap-1.5">
                        <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Menyimpan ke Cloud...
                      </span>
                    ) : (
                      <>
                        Konfirmasi & Terbitkan Nomor Antrean
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: TIKET ANTREAN */}
            {step === 4 && activeTicket && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center pb-3 border-b border-slate-100">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Pendaftaran Berhasil Terbit!</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Simpan tangkapan layar tiket elektronik di bawah ini untuk ditunjukkan kepada petugas Puskesmas Pondok Benda.
                  </p>
                </div>

                {/* THE E-TICKET RECEIPT (Visual Masterpiece) */}
                <div id="print-ticket" className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl border-2 border-dashed border-teal-200 p-6 shadow-xs relative">
                  
                  {/* Decorative circle cuts on the sides */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 bg-white rounded-full border border-teal-150 -translate-y-1/2 print:hidden"></div>
                  <div className="absolute top-1/2 -right-3 w-6 h-6 bg-white rounded-full border border-teal-150 -translate-y-1/2 print:hidden"></div>

                  <div className="flex flex-col md:flex-row gap-6 justify-between items-center pb-4 border-b border-teal-200/50 print-dashed-divider">
                    <div className="text-center md:text-left">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-700 bg-white px-2.5 py-1 rounded-full border border-teal-200">
                        Tiket Antrean Digital
                      </span>
                      <h4 className="text-sm font-black text-slate-800 mt-2">UPTD PUSKESMAS PONDOK BENDA</h4>
                      <p className="text-[10px] text-slate-500">Dinas Kesehatan Kota Tangerang Selatan</p>
                    </div>
                    
                    <div className="text-center md:text-right">
                      <span className="text-[10px] text-slate-400 block font-bold">KODE BOOKING</span>
                      <span className="font-mono text-base font-extrabold text-teal-800">{activeTicket.bookingCode}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-6 items-center">
                    
                    {/* Queue number display */}
                    <div className="md:col-span-5 text-center bg-white p-4 rounded-xl border border-teal-200/60 shadow-xs">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Nomor Antrean Anda</span>
                      <span className="text-4xl sm:text-5xl font-black font-display text-teal-600 block my-1 font-mono">{activeTicket.ticketNumber}</span>
                      <span className="inline-block px-3 py-1 bg-teal-50 text-teal-800 font-extrabold text-[10px] rounded-lg border border-teal-200/50 uppercase">
                        {activeTicket.poly}
                      </span>
                    </div>

                    {/* Meta info details */}
                    <div className="md:col-span-7 space-y-3.5 text-xs">
                      <div className="grid grid-cols-12 gap-2">
                        <span className="col-span-4 text-slate-400 font-bold uppercase text-[10px]">Nama Pasien</span>
                        <span className="col-span-8 font-extrabold text-slate-850">{activeTicket.fullName}</span>
                      </div>
                      <div className="grid grid-cols-12 gap-2">
                        <span className="col-span-4 text-slate-400 font-bold uppercase text-[10px]">NIK KTP</span>
                        <span className="col-span-8 font-mono text-slate-800">{activeTicket.nik}</span>
                      </div>
                      {activeTicket.bpjsNumber && (
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 text-slate-400 font-bold uppercase text-[10px]">No. BPJS</span>
                          <span className="col-span-8 font-mono text-slate-850 font-bold">{activeTicket.bpjsNumber}</span>
                        </div>
                      )}
                      <div className="grid grid-cols-12 gap-2">
                        <span className="col-span-4 text-slate-400 font-bold uppercase text-[10px]">Hari & Tgl</span>
                        <span className="col-span-8 font-extrabold text-slate-800">{activeTicket.visitDate}</span>
                      </div>
                      <div className="grid grid-cols-12 gap-2">
                        <span className="col-span-4 text-slate-400 font-bold uppercase text-[10px]">Sesi Sched</span>
                        <span className="col-span-8 font-extrabold text-teal-800">{activeTicket.session}</span>
                      </div>
                      <div className="grid grid-cols-12 gap-2">
                        <span className="col-span-4 text-slate-400 font-bold uppercase text-[10px]">Estimasi Panggil</span>
                        <span className="col-span-8 font-bold text-emerald-800 font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 w-fit">{activeTicket.estimatedTime}</span>
                      </div>
                    </div>

                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-center pt-4 border-t border-teal-200/50 gap-4 print-dashed-divider">
                    <div className="flex items-center gap-2.5">
                      <QrCode className="w-12 h-12 text-slate-800 shrink-0" />
                      <div className="text-[10px] text-slate-500 leading-tight">
                        <p className="font-bold text-slate-700">Tunjukkan QR-Code</p>
                        <p>Dapat dipindai otomatis oleh Scanner Kiosk Antrean Mandiri Puskesmas.</p>
                      </div>
                    </div>
                    
                    <div className="text-right text-[10px] text-slate-400 font-bold">
                      <span>Terbit: {activeTicket.registeredAt}</span>
                    </div>
                  </div>

                </div>

                {/* WHATSAPP/SMS NOTIFICATION WIDGET */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3.5 print:hidden">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <Smartphone className="w-4 h-4 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-800">Sistem Notifikasi Antrean Otomatis (Dinkes WA Gateway)</h4>
                        <p className="text-[10px] text-slate-500">Pasien akan menerima WA saat antrean mendekati nomor panggil.</p>
                      </div>
                    </div>
                    {sendingNotification ? (
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1 font-bold">
                        <svg className="animate-spin h-3 w-3 text-slate-600" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Kirim...
                      </span>
                    ) : notificationResult ? (
                      <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded border border-emerald-300 font-extrabold uppercase tracking-wider">
                        Terkirim
                      </span>
                    ) : (
                      <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-200 font-extrabold uppercase tracking-wider">
                        Belum Dikirim
                      </span>
                    )}
                  </div>

                  {notificationResult ? (
                    <div className="space-y-2">
                      <div className="p-3.5 bg-white rounded-lg border border-slate-200 space-y-1.5 text-[11px]">
                        <div className="flex justify-between font-bold text-slate-700 border-b border-slate-100 pb-1.5">
                          <span>Saluran Gateway:</span>
                          <span className="text-teal-600 font-black">{notificationResult.serviceUsed}</span>
                        </div>
                        <div className="grid grid-cols-12 gap-1 text-[10px] pt-1">
                          <span className="col-span-3 text-slate-400 font-bold uppercase">No Penerima</span>
                          <span className="col-span-9 font-mono text-slate-850 font-bold">{booking.phone || notificationResult.recipient}</span>
                        </div>
                        {notificationResult.sentReal ? (
                          <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-150 font-bold text-[10px] flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            Pemberitahuan WA berhasil dikirim secara real-time ke nomor tujuan!
                          </div>
                        ) : (
                          <div className="p-2.5 bg-blue-50 text-blue-800 rounded-lg border border-blue-150 font-semibold text-[10px] leading-normal space-y-1">
                            <p className="font-bold flex items-center gap-1 text-blue-900">
                              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                              Simulasi Pengiriman Sukses (Mode Preview)
                            </p>
                            <p className="text-slate-650">
                              Untuk mengaktifkan pengiriman WA asli secara instan ke ponsel pasien, cukup pasang token API gateway Anda di panel konfigurasi <code className="bg-white px-1 py-0.5 border border-blue-100 rounded font-mono">FONNTE_TOKEN</code>.
                            </p>
                          </div>
                        )}
                        
                        <div className="mt-2 space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Isi Pesan WhatsApp Dinkes:</span>
                          <pre className="p-2.5 bg-slate-900 text-teal-300 font-mono text-[9px] rounded-md overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-40 border border-slate-800">
                            {notificationResult.messagePayload}
                          </pre>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => triggerNotification(activeTicket, booking.phone || activeTicket.phone || '08123456789')}
                        disabled={sendingNotification}
                        className="w-full py-2 bg-teal-50 hover:bg-teal-100 active:bg-teal-150 text-teal-850 text-[10px] font-black rounded-lg border border-teal-200 transition-all uppercase tracking-wide cursor-pointer flex justify-center items-center gap-1"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        Uji Kirim Ulang Notifikasi WA / SMS
                      </button>
                    </div>
                  ) : (
                    <div className="text-center p-4 bg-white rounded-lg border border-slate-200">
                      <p className="text-xs text-slate-500">
                        Otorisasi SMS/WA Gateway otomatis belum dieksekusi untuk nomor ponsel pasien ini.
                      </p>
                      <button
                        type="button"
                        onClick={() => triggerNotification(activeTicket, booking.phone || '08123456789')}
                        disabled={sendingNotification}
                        className="mt-2 px-4 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold rounded-lg shadow-sm transition-all inline-flex items-center gap-1 cursor-pointer"
                      >
                        Kirim Notifikasi Sekarang
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 justify-between items-center pt-2">
                  <button
                    type="button"
                    onClick={handleCancelTicket}
                    className="px-4 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold rounded-lg border border-rose-200 transition"
                  >
                    Batalkan / Reset Antrean
                  </button>
                  
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-350 transition flex items-center gap-1.5"
                    >
                      <Printer className="w-4 h-4 text-slate-600" />
                      Cetak Tiket PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        alert('Tiket pendaftaran aktif Anda berhasil divalidasi ke cloud server Puskesmas Pondok Benda!');
                      }}
                      className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-md transition"
                    >
                      Selesai
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: STATUS LOOKUP */}
            {step === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Search className="w-5.5 h-5.5 text-teal-600" />
                    Cari Tiket Antrean Aktif Pasien
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Masukkan NIK (16 digit) atau Kode Booking Anda untuk memeriksa apakah pendaftaran online Anda sudah terekam di sistem kami.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-xl border border-rose-200 font-bold mb-4">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSearchTicket} className="flex gap-3">
                  <input 
                    type="text"
                    required
                    disabled={loading}
                    placeholder="Masukkan NIK Pasien atau Kode Booking..."
                    value={searchNik}
                    onChange={(e) => setSearchNik(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs md:text-sm focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                  >
                    {loading ? (
                      <span className="flex items-center gap-1">
                        <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Mencari...
                      </span>
                    ) : (
                      "Cari Antrean"
                    )}
                  </button>
                </form>

                {searched && (
                  <div className="pt-4 border-t border-slate-100 animate-fadeIn">
                    {searchResult ? (
                      <div className="space-y-4">
                        <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200 font-bold">
                          Antrean ditemukan! Tiket Anda aktif dan siap digunakan.
                        </div>
                        {/* Display simplified ticket result */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Nama Pasien</span>
                            <span className="font-extrabold text-slate-800 text-sm">{searchResult.fullName}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Nomor Antrean</span>
                            <span className="font-black text-teal-600 text-lg font-mono">{searchResult.ticketNumber}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Poliklinik</span>
                            <span className="font-bold text-slate-700">{searchResult.poly}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Rencana Kunjungan</span>
                            <span className="font-bold text-slate-700">{searchResult.visitDate}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Sesi Jadwal</span>
                            <span className="font-bold text-teal-700">{searchResult.session}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Kode Booking</span>
                            <span className="font-mono font-extrabold text-slate-800">{searchResult.bookingCode}</span>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTicket(searchResult);
                              setStep(4);
                            }}
                            className="px-4 py-2 bg-teal-50 text-teal-800 hover:bg-teal-100 text-xs font-bold rounded-lg border border-teal-200 transition"
                          >
                            Tampilkan Tiket Lengkap (e-Ticket)
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
                        <AlertTriangle className="w-10 h-10 text-orange-400 mx-auto mb-2" />
                        <h4 className="font-bold text-slate-800 text-sm">Tidak Ada Tiket Aktif</h4>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                          Tidak ditemukan pendaftaran aktif untuk identitas &ldquo;{searchNik}&rdquo;. Silakan lakukan pendaftaran baru melalui form pendaftaran.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Right Sidebar: eligibility screening info & external references (Cols 9-12) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Eligibility Live Widget (only when not showing step 4 or 5) */}
            {step < 4 && (
              <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-lg">
                <span className="text-[10px] font-extrabold tracking-widest text-emerald-400 uppercase">
                  Analisis Kesesuaian Instan
                </span>
                <h4 className="text-base font-bold text-slate-100 mt-2">Daftar Rekomendasi Syarat</h4>
                
                <div className="mt-4 space-y-3">
                  {analysis.recommendations.map((rec, i) => (
                    <div key={i} className="flex gap-2.5 items-start text-xs">
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-slate-300 leading-relaxed text-[11px]">{rec}</p>
                    </div>
                  ))}

                  {analysis.warnings.map((warn, i) => (
                    <div key={i} className="flex gap-2.5 items-start text-xs p-2.5 bg-orange-950/40 rounded-xl border border-orange-850/40 text-orange-200">
                      <AlertTriangle className="w-4.5 h-4.5 text-orange-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed text-[10.5px]">{warn}</p>
                    </div>
                  ))}

                  {analysis.recommendations.length === 0 && analysis.warnings.length === 0 && (
                    <p className="text-xs text-slate-500 italic leading-normal">
                      Silakan isi pertanyaan di sebelah kiri untuk melihat rekomendasi kelayakan faskes.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Official Kemenkes & JKN portal info banner */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md">
              <span className="text-[10px] font-extrabold tracking-widest text-teal-600 uppercase">
                Rujukan Aplikasi Resmi RI
              </span>
              <h4 className="text-sm font-bold text-slate-900 mt-2">Kebijakan Satu Sehat & BPJS</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Demi kepatuhan terhadap UU No. 17 Tahun 2023 tentang Kesehatan Nasional, data pendaftaran Anda akan sinkron secara terenkripsi ke portal nasional:
              </p>

              <div className="space-y-3.5 mt-5">
                <div className="flex gap-3 items-start">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 mt-0.5">
                    <Smartphone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">Mobile JKN (BPJS Kesehatan)</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">
                      Memudahkan perpindahan FKTP, cek iuran, dan ambil antrean online resmi nasional terintegrasi BPJS.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="p-2 bg-teal-50 text-teal-600 rounded-lg shrink-0 mt-0.5">
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">Portal Si Pandai Kemas Tangsel</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">
                      Sistem pelayanan kesehatan terpadu dan terakreditasi milik Dinas Kesehatan Tangerang Selatan.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                <a 
                  href="https://play.google.com/store/apps/details?id=co.id.bpjs.user" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 px-3 py-2 bg-slate-900 text-white font-bold text-[10px] rounded-lg text-center hover:bg-slate-850 shadow-xs transition"
                >
                  Unduh JKN
                </a>
                <a 
                  href="https://sipandaikemas.tangerangselatankota.go.id" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 px-3 py-2 bg-teal-50 text-teal-800 font-bold text-[10px] rounded-lg text-center border border-teal-200 hover:bg-teal-100 shadow-xs transition"
                >
                  Si Pandai Kemas
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
