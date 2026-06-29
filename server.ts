/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { Complaint, ServiceLimitation } from './src/types.js';

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db.json');

app.use(express.json());

// JWT Secret configuration
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || 'puskesmas_pondok_benda_tangsel_secret_key';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_USERNAME = 'admin';

// Initialize local database with requested default schemas and templates
interface DbSchema {
  complaints: Complaint[];
  limitations: ServiceLimitation[];
}

function loadDatabase(): DbSchema {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading database file:', error);
  }

  // Pre-populated default dataset
  const defaultDb: DbSchema = {
    complaints: [
      {
        id: 'c1',
        name: 'Budi Santoso',
        whatsapp: '08123456789',
        visitDate: '2026-06-08',
        poly: 'Poli Umum',
        complaintDetail: 'Antrean pendaftaran offline cukup padat di pagi hari, mohon ditempatkan petunjuk visual yang lebih jelas mengenai prosedur pendaftaran online mandiri untuk pasien BPJS.',
        responseText: 'Terima kasih atas masukannya Bapak Budi. Kami telah menyusun dan menempelkan poster panduan pendaftaran online mandiri melalui Aplikasi Mobile JKN Kemenkes RI dan Portal Si Pandai Kemas Tangsel di depan lobi pendaftaran utama UPTD Puskesmas Pondok Benda.',
        status: 'SOLVED',
        createdAt: '2026-06-08T08:15:00.000Z'
      },
      {
        id: 'c2',
        name: 'Siti Aminah',
        whatsapp: '08567891234',
        visitDate: '2026-06-09',
        poly: 'Poli KIA/KB/Imunisasi',
        complaintDetail: 'Waktu tunggu pelayanan untuk pemeriksaan kandungan hari ini terasa agak lama dibandingkan biasanya, mohon dievaluasi kembali alur kedatangan pasien.',
        status: 'PENDING',
        createdAt: '2026-06-09T10:30:00.000Z'
      }
    ],
    limitations: [
      {
        id: 'l1',
        title: 'Pelayanan Gigi Hanya Tindakan Darurat',
        type: 'STAFF_ABSENCE',
        detail: 'Dokter Gigi berhalangan hadir hari ini karena harus menghadiri agenda kedinasan dari Dinas Kesehatan Kota Tangerang Selatan. Pelayanan poli gigi dialihkan khusus untuk tindakan gawat darurat (emergency) yang akan dilayani oleh perawat gigi yang bertugas.',
        active: true,
        dateAdded: '2026-06-09T08:00:00.000Z'
      },
      {
        id: 'l2',
        title: 'Kekosongan Stok Vaksin BCG Tingkat Pusat',
        type: 'VACCINE_SHORTAGE',
        detail: 'Stok Vaksin BCG saat ini sedang mengalami kekosongan distribusi dari Kementerian Kesehatan RI. Kami sedang mengupayakan koordinasi intensif dengan Dinas Kesehatan Kota Tangsel dan mengumumkan bila stok baru telah terdistribusi kembali. Pelayanan imunisasi vaksin BCG di bawah naungan poli KIA ditunda sampai pemberitahuan lebih lanjut.',
        active: true,
        dateAdded: '2026-06-09T08:00:00.000Z'
      },
      {
        id: 'l3',
        title: 'Pengalihan Sementara Ruang Tunggu Poli KIA/KB',
        type: 'RENOVATION',
        detail: 'Berhubung sedang dilaksanakan proyek renovasi pemeliharaan fisik lantai koridor di sayap kanan gedung, ruang tunggu pelayanan Poli KIA (Kesehatan Ibu dan Anak) dialihkan sementara waktu ke selasar samping Aula Pertemuan Utama Puskesmas.',
        active: true,
        dateAdded: '2026-06-09T08:00:00.000Z'
      }
    ]
  };

  saveDatabase(defaultDb);
  return defaultDb;
}

function saveDatabase(db: DbSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing database file:', error);
  }
}

// Initial DB load
let database = loadDatabase();

// Authentication middleware for administrative endpoints
function authenticateAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Akses ditolak, token otorisasi tidak ditemukan.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded && (decoded as any).username === ADMIN_USERNAME) {
      return next();
    }
    return res.status(403).json({ error: 'Token tidak valid' });
  } catch (error) {
    return res.status(403).json({ error: 'Otorisasi gagal atau token kedaluwarsa.' });
  }
}

// ==========================================
// PUBLIC API ENDPOINTS
// ==========================================

// Get active limitations/banners shown on landing page
app.get('/api/limitations', (req, res) => {
  const activeBanners = database.limitations.filter(banner => banner.active);
  res.json(activeBanners);
});

// Submit a new complaint form (Kotak Pengaduan/Saran)
app.post('/api/complaints', (req, res) => {
  const { name, whatsapp, visitDate, poly, complaintDetail } = req.body;

  if (!whatsapp || !visitDate || !poly || !complaintDetail) {
    return res.status(400).json({ error: 'Harap lengkapi semua kolom yang wajib diisi.' });
  }

  const newComplaint: Complaint = {
    id: 'c_' + Date.now().toString(36),
    name: name?.trim() || 'Anonim',
    whatsapp: whatsapp.trim(),
    visitDate,
    poly,
    complaintDetail: complaintDetail.trim(),
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };

  database.complaints.unshift(newComplaint);
  saveDatabase(database);

  return res.status(201).json({
    success: true,
    message: 'Pengaduan berhasil dikirim. Manajemen Puskesmas akan merespons dalam waktu maksimal 2x24 jam kerja.',
    data: newComplaint
  });
});

// ==========================================
// NOTIFICATION & WHATSAPP GATEWAY ENDPOINTS
// ==========================================

// Send simulated or real WhatsApp / SMS notification to patient
app.post('/api/send-notification', async (req, res) => {
  const { phone, fullName, ticketNumber, poly, bookingCode, visitDate, session, estimatedTime } = req.body;

  if (!phone || !fullName || !ticketNumber || !poly || !bookingCode) {
    return res.status(400).json({ error: 'Data pendaftaran tidak lengkap untuk mengirimkan notifikasi.' });
  }

  // Format professional Indonesian-government styled notification message (Dinkes standards)
  const whatsappMessage = `*PEMBERITAHUAN ANTREAN DIGITAL - UPTD PUSKESMAS PONDOK BENDA*
Dinas Kesehatan Kota Tangerang Selatan

Halo Kak *${fullName}*,

Pendaftaran antrean online Anda telah berhasil direkam secara digital!

*Detail Tiket Antrean:*
- *Kode Booking:* ${bookingCode}
- *Nomor Antrean:* ${ticketNumber}
- *Poliklinik:* ${poly}
- *Tanggal Kunjungan:* ${visitDate}
- *Sesi Kedatangan:* ${session}
- *Estimasi Dipanggil:* ${estimatedTime}

*Petunjuk Kunjungan:*
1. Harap datang 15 menit lebih awal sebelum estimasi pemanggilan.
2. Tunjukkan QR-Code pada tiket digital ini ke Scanner Kiosk Antrean Mandiri Puskesmas untuk konfirmasi kehadiran fisik.
3. Siapkan KTP, KK, dan Kartu BPJS aktif (jika menggunakan jaminan kesehatan).

Puskesmas Pondok Benda terus berkomitmen meningkatkan kualitas pelayanan kesehatan warga Kota Tangerang Selatan yang Prima, Peduli, dan Nyaman.

_Terima kasih atas kerja sama Anda._`;

  let sentReal = false;
  let serviceUsed = 'Simulation (No API Key)';
  let apiResponse = null;

  try {
    // 1. If Fonnte token is set in environment, make a real WA Gateway call
    if (process.env.FONNTE_TOKEN) {
      const response = await fetch('https://api.fonnte.com/send', {
        method: 'POST',
        headers: {
          'Authorization': process.env.FONNTE_TOKEN,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          target: phone,
          message: whatsappMessage,
          countryCode: '62' // Default Indonesia code
        })
      });
      
      const resData = await response.json();
      sentReal = resData.status === true;
      serviceUsed = 'Fonnte WA Gateway';
      apiResponse = resData;
    } 
    // 2. Alternatively, if Twilio is set in environment
    else if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER) {
      const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          To: phone.startsWith('+') ? phone : `+62${phone.replace(/^0/, '')}`,
          From: process.env.TWILIO_FROM_NUMBER,
          Body: whatsappMessage
        })
      });
      const resData = await response.json();
      sentReal = response.ok;
      serviceUsed = 'Twilio SMS';
      apiResponse = resData;
    }
  } catch (error: any) {
    console.error('Error sending notification via third-party:', error);
    apiResponse = { error: error.message };
  }

  return res.json({
    success: true,
    sentReal,
    serviceUsed,
    messagePayload: whatsappMessage,
    apiResponse,
    recipient: phone
  });
});

// ==========================================
// ADMIN API ENDPOINTS (AUTHENTICATED)
// ==========================================

// Admin login to get JWT Token
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ username: ADMIN_USERNAME }, JWT_SECRET, { expiresIn: '2h' });
    return res.json({ success: true, token, username: ADMIN_USERNAME });
  }

  return res.status(401).json({ error: 'Kredensial login administrator tidak cocok.' });
});

// Get all complaints
app.get('/api/admin/complaints', authenticateAdmin, (req, res) => {
  res.json(database.complaints);
});

// Response/reply to a complaint or change its state
app.post('/api/admin/complaints/:id/reply', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { responseText, status } = req.body;

  const complaintIndex = database.complaints.findIndex(c => c.id === id);
  if (complaintIndex === -1) {
    return res.status(404).json({ error: 'Pengaduan tidak ditemukan.' });
  }

  if (responseText !== undefined) {
    database.complaints[complaintIndex].responseText = responseText.trim();
  }
  if (status) {
    database.complaints[complaintIndex].status = status;
  }

  saveDatabase(database);
  return res.json({ success: true, data: database.complaints[complaintIndex] });
});

// Delete a complaint
app.delete('/api/admin/complaints/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const initialLength = database.complaints.length;
  database.complaints = database.complaints.filter(c => c.id !== id);

  if (database.complaints.length === initialLength) {
    return res.status(404).json({ error: 'Pengaduan tidak ditemukan.' });
  }

  saveDatabase(database);
  res.json({ success: true, message: 'Aduan berhasil dihapus.' });
});

// Get all limitation banners
app.get('/api/admin/limitations', authenticateAdmin, (req, res) => {
  res.json(database.limitations);
});

// Create a service limitation banner
app.post('/api/admin/limitations', authenticateAdmin, (req, res) => {
  const { title, type, detail, alternativeUrl, active } = req.body;

  if (!title || !type || !detail) {
    return res.status(400).json({ error: 'Harap lengkapi formulir keterbatasan layanan.' });
  }

  const newLimitation: ServiceLimitation = {
    id: 'l_' + Date.now().toString(36),
    title: title.trim(),
    type,
    detail: detail.trim(),
    alternativeUrl: alternativeUrl?.trim() || '',
    active: active ?? true,
    dateAdded: new Date().toISOString()
  };

  database.limitations.unshift(newLimitation);
  saveDatabase(database);

  return res.status(201).json({ success: true, data: newLimitation });
});

// Update a service limitation banner
app.put('/api/admin/limitations/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { title, type, detail, alternativeUrl, active } = req.body;

  const index = database.limitations.findIndex(l => l.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Keterbatasan layanan tidak ditemukan.' });
  }

  if (title !== undefined) database.limitations[index].title = title.trim();
  if (type !== undefined) database.limitations[index].type = type;
  if (detail !== undefined) database.limitations[index].detail = detail.trim();
  if (alternativeUrl !== undefined) database.limitations[index].alternativeUrl = alternativeUrl.trim();
  if (active !== undefined) database.limitations[index].active = active;

  saveDatabase(database);
  return res.json({ success: true, data: database.limitations[index] });
});

// Delete a service limitation banner
app.delete('/api/admin/limitations/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const initialLength = database.limitations.length;
  database.limitations = database.limitations.filter(l => l.id !== id);

  if (database.limitations.length === initialLength) {
    return res.status(404).json({ error: 'Data tidak ditemukan.' });
  }

  saveDatabase(database);
  res.json({ success: true, message: 'Keterbatasan layanan berhasil dihapus.' });
});


// ==========================================
// VITE OR STATIC FRONTEND INTEGRATION
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Puskesmas Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
