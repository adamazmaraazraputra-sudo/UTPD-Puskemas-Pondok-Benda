/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  KeyRound, ShieldCheck, Mail, LogOut, Trash2, CheckCircle2, 
  Plus, Edit, Eye, MessageSquareCode, ToggleLeft, ToggleRight,
  AlertTriangle, Hammer, Ban, HelpCircle, AlertCircle, RefreshCw
} from 'lucide-react';
import { Complaint, ServiceLimitation, LimitationType } from '../types.js';

interface AdminPortalProps {
  onBannerUpdate?: () => void;
}

export default function AdminPortal({ onBannerUpdate }: AdminPortalProps) {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboards lists
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [limitations, setLimitations] = useState<ServiceLimitation[]>([]);
  const [currentTab, setCurrentTab] = useState<'complaints' | 'banners'>('complaints');

  // Interactive reply states
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyStatus, setReplyStatus] = useState<'PENDING' | 'PROGRESS' | 'SOLVED' | 'ARCHIVED'>('PENDING');
  const [isSavingReply, setIsSavingReply] = useState(false);

  // Dynamic banner CRUD states
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerType, setBannerType] = useState<LimitationType>('STAFF_ABSENCE');
  const [bannerDetail, setBannerDetail] = useState('');
  const [bannerAltUrl, setBannerAltUrl] = useState('');
  const [bannerActive, setBannerActive] = useState(true);
  const [isSavingBanner, setIsSavingBanner] = useState(false);

  // Global action messages
  const [successToast, setSuccessToast] = useState('');
  const [errorToast, setErrorToast] = useState('');

  // Check storage on load
  useEffect(() => {
    const savedToken = localStorage.getItem('pkm_admin_token');
    const savedUser = localStorage.getItem('pkm_admin_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setIsLoggedIn(true);
    }
  }, []);

  // Fetch admin resources
  useEffect(() => {
    if (isLoggedIn && token) {
      fetchComplaints();
      fetchLimitations();
    }
  }, [isLoggedIn, token]);

  const fetchComplaints = async () => {
    try {
      const res = await fetch('/api/admin/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setComplaints(data);
      } else {
        handleLogout();
      }
    } catch {
      showToast('Gagal memuat daftar pengaduan.', true);
    }
  };

  const fetchLimitations = async () => {
    try {
      const res = await fetch('/api/admin/limitations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setLimitations(data);
      }
    } catch {
      showToast('Gagal memuat batas layanan.', true);
    }
  };

  const showToast = (msg: string, isError = false) => {
    if (isError) {
      setErrorToast(msg);
      setTimeout(() => setErrorToast(''), 4000);
    } else {
      setSuccessToast(msg);
      setTimeout(() => setSuccessToast(''), 4000);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Username atau password salah.');
      }

      localStorage.setItem('pkm_admin_token', result.token);
      localStorage.setItem('pkm_admin_user', result.username);
      setToken(result.token);
      setIsLoggedIn(true);
      setPassword('');
      showToast('Login berhasil! Selamat datang di Panel Admin Puskesmas.');
    } catch (err: any) {
      setAuthError(err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('pkm_admin_token');
    localStorage.removeItem('pkm_admin_user');
    setToken(null);
    setIsLoggedIn(false);
    setSelectedComplaint(null);
  };

  // Complaint Operations
  const handleSelectComplaint = (comp: Complaint) => {
    setSelectedComplaint(comp);
    setReplyText(comp.responseText || '');
    setReplyStatus(comp.status);
  };

  const handleSaveReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint || !token) return;

    setIsSavingReply(true);
    try {
      const response = await fetch(`/api/admin/complaints/${selectedComplaint.id}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          responseText: replyText,
          status: replyStatus
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Gagal menyimpan tindak lanjut.');
      }

      showToast('Tanggapan pengaduan berhasil diperbarui!');
      setSelectedComplaint(null);
      fetchComplaints();
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setIsSavingReply(false);
    }
  };

  const handleDeleteComplaint = async (id: string) => {
    if (!token) return;
    if (!window.confirm('Apakah Anda yakin ingin menghapus arsip pengaduan ini secara permanen?')) return;

    try {
      const response = await fetch(`/api/admin/complaints/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus pengaduan.');
      }

      showToast('Aduan berhasil dihapus.');
      fetchComplaints();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // Banner Operations
  const handleOpenNewBanner = () => {
    setEditingBannerId(null);
    setBannerTitle('');
    setBannerType('STAFF_ABSENCE');
    setBannerDetail('');
    setBannerAltUrl('');
    setBannerActive(true);
    setIsBannerModalOpen(true);
  };

  const handleEditBanner = (bn: ServiceLimitation) => {
    setEditingBannerId(bn.id);
    setBannerTitle(bn.title);
    setBannerType(bn.type);
    setBannerDetail(bn.detail);
    setBannerAltUrl(bn.alternativeUrl || '');
    setBannerActive(bn.active);
    setIsBannerModalOpen(true);
  };

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    if (!bannerTitle.trim() || !bannerDetail.trim()) {
      alert('Judul dan Detail Pengumuman wajib diisi.');
      return;
    }

    setIsSavingBanner(true);
    try {
      const method = editingBannerId ? 'PUT' : 'POST';
      const endpoint = editingBannerId ? `/api/admin/limitations/${editingBannerId}` : '/api/admin/limitations';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: bannerTitle,
          type: bannerType,
          detail: bannerDetail,
          alternativeUrl: bannerAltUrl,
          active: bannerActive
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Terjadi gangguan eksekusi database.');
      }

      showToast(`Banner pengumuman berhasil ${editingBannerId ? 'diperbarui' : 'dibuat'}!`);
      setIsBannerModalOpen(false);
      fetchLimitations();
      if (onBannerUpdate) onBannerUpdate();
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setIsSavingBanner(false);
    }
  };

  const handleToggleBannerState = async (bn: ServiceLimitation) => {
    if (!token) return;
    try {
      const response = await fetch(`/api/admin/limitations/${bn.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ active: !bn.active })
      });

      if (!response.ok) {
        throw new Error('Gagal mengganti status.');
      }

      showToast(`Status pengumuman berhasil diubah ke ${!bn.active ? 'Aktif' : 'Nonaktif'}.`);
      fetchLimitations();
      if (onBannerUpdate) onBannerUpdate();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  const handleDeleteBanner = async (id: string) => {
    if (!token) return;
    if (!window.confirm('Apakah Anda yakin ingin menghapus banner pembatasan layanan ini?')) return;

    try {
      const response = await fetch(`/api/admin/limitations/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus pengumuman.');
      }

      showToast('Banner pengumuman dihapus.');
      fetchLimitations();
      if (onBannerUpdate) onBannerUpdate();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  const getLimitationIcon = (type: LimitationType) => {
    switch (type) {
      case 'STAFF_ABSENCE': return <Ban className="w-4 h-4 text-rose-500" />;
      case 'VACCINE_SHORTAGE': return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'RENOVATION': return <Hammer className="w-4 h-4 text-sky-550" />;
      default: return <HelpCircle className="w-4 h-4 text-slate-500" />;
    }
  };

  // ==========================================
  // VIEW: 1. LOGIN SCREEN
  // ==========================================
  if (!isLoggedIn) {
    return (
      <section id="admin-login-stage" className="py-20 bg-slate-100 min-h-[50vh] flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-slate-200 p-8 rounded-2xl shadow-lg">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center mx-auto mb-3">
              <KeyRound className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold font-display text-slate-800">Sistem Autentikasi UPTD</h2>
            <p className="text-xs text-slate-500 mt-1">Portal Integrasi Admin & Pengelolaan Informasi Keterbatasan</p>
          </div>

          {authError && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-250 text-rose-800 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-650 block mb-1">Nama Pengguna (Username)</label>
              <input
                type="text"
                name="username"
                required
                placeholder="default: admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-650 block mb-1">Sandi Rahwa (Password)</label>
              <input
                type="password"
                name="password"
                required
                placeholder="default: admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-2.5 rounded-xl bg-teal-655 hover:bg-teal-750 text-white font-bold text-xs md:text-sm shadow-md flex items-center justify-center gap-1.5 transition"
            >
              {isLoggingIn ? 'Memvalidasi kredensial...' : 'Masuk Dashboard Admin'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t text-center text-[10px] text-slate-400">
            * Portal dinas dilindungi oleh standar enkripsi JWT Pemkot Tangerang Selatan.
          </div>
        </div>
      </section>
    );
  }

  // ==========================================
  // VIEW: 2. MAIN LOGGED-IN ADMINISTRATOR DASHBOARD
  // ==========================================
  return (
    <section id="admin-panel-stage" className="py-12 bg-slate-100 border-t border-slate-200 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast Notifiers */}
        {successToast && (
          <div className="fixed bottom-5 right-5 z-50 p-4 bg-emerald-600 border border-emerald-700 text-white rounded-xl shadow-lg flex items-center gap-2 text-xs md:text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successToast}</span>
          </div>
        )}

        {errorToast && (
          <div className="fixed bottom-5 right-5 z-50 p-4 bg-rose-600 border border-rose-700 text-white rounded-xl shadow-lg flex items-center gap-2 text-xs md:text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorToast}</span>
          </div>
        )}

        {/* Dashboard Header Bar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-500 text-white flex items-center justify-center shadow-xs shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-slate-800">Panel Kelola Konsol UPTD</h2>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                <span>Dinsos & Dinkes Tangsel</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Otoritas Sesi: Aktif</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={() => { fetchComplaints(); fetchLimitations(); showToast('Data konsol diperbarui!'); }}
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition"
              title="Perbarui Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar Sesi
            </button>
          </div>
        </div>

        {/* Tab Controls toolbar */}
        <div className="flex border-b border-slate-200 mb-6">
          <button
            onClick={() => setCurrentTab('complaints')}
            className={`pb-3 px-6 text-sm font-semibold border-b-2 transition-all ${
              currentTab === 'complaints'
                ? 'border-teal-600 text-teal-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Laporan Pengaduan Publik ({complaints.length})
          </button>
          <button
            onClick={() => setCurrentTab('banners')}
            className={`pb-3 px-6 text-sm font-semibold border-b-2 transition-all ${
              currentTab === 'banners'
                ? 'border-teal-600 text-teal-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Banner Keterbatasan Layanan ({limitations.length})
          </button>
        </div>

        {/* TAB CONTENT: 1. COMPLAINT LIST & DETAILS */}
        {currentTab === 'complaints' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* List block */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 bg-slate-50 border-b flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Arsip Komentar Warga Pendatang
                </span>
                <span className="text-xs text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full font-semibold">
                  Tersimpan di db.json
                </span>
              </div>

              <div className="divide-y divide-slate-150 max-h-[600px] overflow-y-auto">
                {complaints.length > 0 ? (
                  complaints.map((comp) => {
                    const isNew = comp.status === 'PENDING';
                    const hasResponse = !!comp.responseText;
                    
                    return (
                      <div 
                        key={comp.id} 
                        className={`p-5 transition hover:bg-slate-50/50 cursor-pointer ${
                          selectedComplaint?.id === comp.id ? 'bg-teal-50/40 border-l-4 border-l-teal-600' : ''
                        }`}
                        onClick={() => handleSelectComplaint(comp)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 text-xs md:text-sm">{comp.name}</span>
                            {isNew && (
                              <span className="px-2 py-0.5 rounded text-[8px] font-bold bg-amber-100 text-amber-800 uppercase animate-pulse">
                                Baru
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400">
                            {new Date(comp.createdAt).toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-600 font-medium">
                            {comp.poly}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            comp.status === 'SOLVED' ? 'bg-emerald-100 text-emerald-800' :
                            comp.status === 'PROGRESS' ? 'bg-indigo-100 text-indigo-800' :
                            comp.status === 'ARCHIVED' ? 'bg-slate-200 text-slate-700' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {comp.status}
                          </span>
                        </div>

                        <p className="text-slate-650 text-xs leading-relaxed line-clamp-2">
                          {comp.complaintDetail}
                        </p>

                        {hasResponse && (
                          <div className="mt-3 bg-slate-50 p-2.5 rounded-lg border border-slate-150 text-[11px] text-slate-500 italic flex gap-1.5">
                            <span className="font-bold shrink-0 text-teal-750">Balasan:</span>
                            <span className="line-clamp-1">{comp.responseText}</span>
                          </div>
                        )}

                        <div className="flex justify-end gap-3 mt-4 pt-3 border-t border-slate-100">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleSelectComplaint(comp); }}
                            className="text-xs text-teal-600 hover:text-teal-800 font-semibold flex items-center gap-1"
                          >
                            <MessageSquareCode className="w-3.5 h-3.5" />
                            Tindak lanjut
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDeleteComplaint(comp.id); }}
                            className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-12 text-center text-slate-400">
                    <Mail className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Belum ada pengaduan warga yang terdaftar.
                  </div>
                )}
              </div>
            </div>

            {/* Response Form Detail Editor block */}
            <div className="lg:col-span-5">
              {selectedComplaint ? (
                <div className="bg-white p-6 rounded-2xl border border-teal-200 shadow-md">
                  <h3 className="text-sm font-bold font-display text-slate-800 uppercase tracking-wide border-b pb-3 mb-4">
                    Form Tindak Lanjut Pengaduan
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="text-xs">
                      <span className="text-slate-400 block mb-0.5">Pengadu & WhatsApp</span>
                      <span className="font-bold text-slate-800">{selectedComplaint.name} ({selectedComplaint.whatsapp})</span>
                    </div>
                    <div className="text-xs">
                      <span className="text-slate-400 block mb-0.5">Tanggal Kunjungan / Poli</span>
                      <span className="font-semibold text-slate-700">{selectedComplaint.visitDate} -- {selectedComplaint.poly}</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg border text-xs leading-relaxed text-slate-600">
                      <span className="font-bold block mb-1 text-slate-700">Aduan Warga:</span>
                      {selectedComplaint.complaintDetail}
                    </div>
                  </div>

                  <form onSubmit={handleSaveReply} className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                        Update Status Penanganan
                      </label>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {['PENDING', 'PROGRESS', 'SOLVED', 'ARCHIVED'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setReplyStatus(st as any)}
                            className={`py-1.5 rounded-lg border font-semibold text-center transition ${
                              replyStatus === st 
                                ? 'bg-teal-600 text-white border-teal-600' 
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-755 block mb-1.5">
                        Tanggapan Balasan Dinas Resmi
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tulis balasan penjelasan, solusi, atau verifikasi faktual lapangan yang sopan..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full text-xs md:text-sm p-3 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                      ></textarea>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedComplaint(null)}
                        className="flex-1 py-2 border rounded-xl text-xs font-bold text-slate-500 border-slate-200 hover:bg-slate-50"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingReply}
                        className="flex-1 py-1 px-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50"
                      >
                        {isSavingReply ? 'Menyimpan...' : 'Kirim Balasan'}
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center text-slate-450 flex flex-col items-center justify-center min-h-[300px]">
                  <Eye className="w-10 h-10 text-slate-300 mb-2" />
                  <p className="text-sm font-semibold">Tindak Lanjut Laporan</p>
                  <p className="text-xs max-w-xs mt-1 text-slate-400 leading-relaxed">
                    Pilih salah satu komentar warga di daftar samping untuk memulai alur investigasi, merespons, dan merilis tindakan koreksi publik.
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB CONTENT: 2. LIMITATION BANNERS MANAGEMENT */}
        {currentTab === 'banners' && (
          <div className="space-y-6">
            
            <div className="bg-white p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">Kelola Banner Informasi Keterbatasan Layanan</p>
                <p className="text-xs text-slate-500">Mempromosikan transparansi operasional agar pasien waspada SEBELUM berkunjung ke lokasi.</p>
              </div>
              <button
                onClick={handleOpenNewBanner}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs md:text-sm shadow-xs flex items-center gap-1 shrink-0 self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                Tambah Pengumuman Baru
              </button>
            </div>

            {/* List limit banners */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {limitations.length > 0 ? (
                limitations.map((bn) => (
                  <div 
                    key={bn.id} 
                    className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col justify-between ${
                      bn.active ? 'border-teal-500/80 shadow-md ring-1 ring-teal-500/10' : 'border-slate-200 opacity-75'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${
                          bn.type === 'STAFF_ABSENCE' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                          bn.type === 'VACCINE_SHORTAGE' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                          'bg-sky-50 text-sky-700 border border-sky-100'
                        }`}>
                          {getLimitationIcon(bn.type)}
                          {bn.type === 'STAFF_ABSENCE' ? 'Abonmen Staf' :
                           bn.type === 'VACCINE_SHORTAGE' ? 'Vaksin Kosong' :
                           bn.type === 'RENOVATION' ? 'Renovasi' : 'Keterbatasan Lain'}
                        </span>
                        
                        <button
                          onClick={() => handleToggleBannerState(bn)}
                          className="text-slate-400 hover:text-teal-600 transition"
                          title={bn.active ? 'Klik untuk Nonaktifkan' : 'Klik untuk Aktifkan'}
                        >
                          {bn.active ? (
                            <ToggleRight className="w-7 h-7 text-teal-650" />
                          ) : (
                            <ToggleLeft className="w-7 h-7 text-slate-350" />
                          )}
                        </button>
                      </div>

                      <h4 className="font-bold text-slate-800 text-sm md:text-base leading-snug mb-2 font-display">
                        {bn.title}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed mb-4">
                        {bn.detail}
                      </p>
                      
                      {bn.alternativeUrl && (
                        <div className="text-[11px] text-slate-400 mb-1">
                          Pranala Info: <span className="font-bold text-teal-600 select-all">{bn.alternativeUrl}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-4 bg-slate-50 -mx-5 -mb-5 px-5 py-3 rounded-b-2xl">
                      <span className="text-[10px] text-slate-400">
                        Ditambahkan: {new Date(bn.dateAdded).toLocaleDateString('id-ID')}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditBanner(bn)}
                          className="p-1 px-2.5 rounded bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteBanner(bn.id)}
                          className="p-1 px-2.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center gap-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      </div>
                    </div>

                  </div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center bg-white border border-dashed rounded-2xl text-slate-450">
                  <AlertCircle className="w-10 h-10 text-slate-310 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Tidak ada banner pembatasan</p>
                  <p className="text-xs text-slate-400">Silakan buat pengumuman baru untuk membantu pasien Anda.</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* MODAL DIALOG FOR CRUD CREATOR/UPDATOR */}
        {isBannerModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden border border-slate-200">
              <div className="bg-teal-600 text-white px-6 py-4 flex items-center justify-between">
                <h3 className="font-bold text-base font-display">
                  {editingBannerId ? 'Edit Banner Keterbatasan' : 'Buat Banner Keterbatasan Baru'}
                </h3>
                <button 
                  onClick={() => setIsBannerModalOpen(false)}
                  className="text-white/85 hover:text-white font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveBanner} className="p-6 space-y-4 text-xs md:text-sm">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Judul Pengumuman Berbahasa Indonesia <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Kekosongan Reagen Lab Kolesterol atau Layanan Gigi Tutup"
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Kategori Kegagalan Vaksin/Layanan <span className="text-rose-500">*</span></label>
                    <select
                      value={bannerType}
                      onChange={(e) => setBannerType(e.target.value as any)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500 bg-white"
                    >
                      <option value="STAFF_ABSENCE">STAFF_ABSENCE (Absen Tenaga Medis)</option>
                      <option value="VACCINE_SHORTAGE">VACCINE_SHORTAGE (Vaksin/Obat Kosong)</option>
                      <option value="RENOVATION">RENOVATION (Renovasi Fisik Infrastruktur)</option>
                      <option value="OTHER">OTHER (Hambatan Teknis Lainnya)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Status Publikasi</label>
                    <div className="flex items-center h-10">
                      <input
                        type="checkbox"
                        id="b-act"
                        checked={bannerActive}
                        onChange={(e) => setBannerActive(e.target.checked)}
                        className="w-4 h-4 text-teal-600 border-slate-300 rounded-sm focus:ring-teal-500 cursor-pointer"
                      />
                      <label htmlFor="b-act" className="ml-2 text-slate-650 cursor-pointer select-none">Langsung Terbitkan Aktif</label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Uraian Detail Penjelasan Pasien <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Contoh: Infokan nama dokter pengganti, alternatif faskes rujukan atau petunjuk tata cara tindakan ganti rugi."
                    value={bannerDetail}
                    onChange={(e) => setBannerDetail(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  ></textarea>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Rekomendasi Link / Info Tambahan <span className="text-slate-400 font-normal">(Opsional)</span></label>
                  <input
                    type="text"
                    placeholder="Contoh: Rujukan ke Puskesmas Pamulang Barat"
                    value={bannerAltUrl}
                    onChange={(e) => setBannerAltUrl(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="flex gap-4 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setIsBannerModalOpen(false)}
                    className="flex-1 py-2.5 border rounded-xl text-xs md:text-sm font-bold text-slate-600 border-slate-300 hover:bg-slate-50"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingBanner}
                    className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs md:text-sm shadow-md transition disabled:opacity-50"
                  >
                    {isSavingBanner ? 'Menyimpan berkas...' : 'Simpan Pengumuman'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
