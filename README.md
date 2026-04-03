# 🚀 Uptime Robot Premium (Cloudflare Worker)

**Uptime Robot Premium** adalah layanan pemantau website (Uptime Monitor) mandiri berbasis **Cloudflare Workers**. Berjalan 100% pada *Serverless Edge* milik Cloudflare secara **gratis**, dengan penyimpanan berbasis KV (Key-Value) bawaan.

Dibangun dengan filosofi: **Ringan, Bebas Biaya, Ultra Cepat, dan Cerdas.**

> **Credit khusus:** [jhopanstore](https://github.com/jhopan)

---

## ✨ Fitur Unggulan

| Fitur | Deskripsi |
|---|---|
| 🧠 **Smart Sensitivity** | Monitor tidak langsung `DOWN` karena *glitch*. Perlu 3 kegagalan berturut-turut sebelum dinyatakan Down. |
| 📱 **PWA (Install ke HP/PC)** | Dashboard dapat diinstall sebagai App Native via "Add to Home Screen" di Chrome/Safari. |
| 📊 **Incident History** | Merekam kapan insiden terjadi dan berapa lama durasinya. Ultra Zero-Write: KV hanya ditulis saat status berubah. |
| 🌍 **Public Status Page** | Rute `/status` bisa diakses siapapun tanpa login untuk melihat status sistem Anda. |
| 📩 **Telegram Alerts** | Notifikasi instan ke Telegram setiap kali status `UP`/`DOWN` berubah. |
| 🛠️ **Custom HTTP Methods & Headers** | Monitor REST API dengan custom Method (GET/POST/PUT/DELETE/HEAD) dan custom Headers (Bearer Token, API Key, dll). |
| 🔐 **Login Aman (Remember Me)** | Cookie `HttpOnly` 1 tahun. Login sekali, App ingat sesantinya di perangkat Anda. |

---

## 🛠 Panduan Instalasi

Kami menyediakan script interaktif yang memandu semua langkah instalasi.

### Persyaratan Awal
- **Node.js** terinstall di komputer Anda
- Akun **Cloudflare** sudah dibuat

### Langkah Instalasi

**1. Clone repository ini:**
```bash
git clone https://github.com/jhopan/UptimeRobot.git
cd UptimeRobot
```

**2. Jalankan setup wizard:**
```bash
node setup.js
```

**3. Ikuti menu secara berurutan:**

| Menu | Aksi |
|---|---|
| `[1] Login` | Membuka browser untuk autentikasi ke akun Cloudflare Anda. |
| `[2] Buat KV` | Membuat database, **copy ID-nya** dari output terminal. |
| `[3] Setup & Deploy` | Paste KV ID, isi Username/Password admin, Telegram Token & Chat ID, lalu deploy otomatis. |
| `[4] Logout` | *(Opsional)* Keluarkan sesi Cloudflare agar aman di perangkat umum. |
| `[5] Exit` | Keluar dari script. |

Setelah Menu [3] selesai, Worker Anda **langsung aktif** dan terkonfigurasi penuh di seluruh edge server global Cloudflare. URL will be printed di terminal.

---

## ⚙️ Pengaturan & Konfigurasi

### 1. Konfigurasi Awal (via CLI)
Saat Anda menjalankan `node setup.js` dan memilih **Menu [3]**, Anda akan diminta memasukkan:
- **Admin Username & Password**: Untuk mengamankan Dashboard Anda.
- **Telegram Bot Token & Chat ID**: Untuk menerima notifikasi instan.

Semua data ini akan **langsung disimpan ke Cloudflare KV** secara aman dan otomatis oleh skrip.

### 2. Update Pengaturan (via Dashboard)
Setelah deploy, Anda dapat mengubah konfigurasi kapan saja:
1. Buka URL Worker Anda → Login
2. Masuk ke menu **Settings** (ikon gerigi)
3. Update Token Telegram, Chat ID, atau kredensial Admin, lalu klik **Save**.

---

## 📁 Struktur Project

```
UptimeRobot/
├── worker.js          # 🔥 Main Cloudflare Worker (semua logika ada di sini)
├── setup.js           # ✨ Script Setup & Deploy interaktif
├── README.md          # 📖 Dokumentasi ini
├── .gitignore         # 🛡️ Melindungi file sensitif dari commit
└── wrangler.toml      # ⚙️ Config deploy (di-generate otomatis oleh setup.js, TIDAK di-commit)
```

> **Catatan Keamanan:** File `wrangler.toml` dan `config.json` sudah masuk ke `.gitignore` dan **tidak akan ter-push ke GitHub**, sehingga KV ID dan kredensial Anda aman.

---

## 🔒 Keamanan Data

- `wrangler.toml` — diabaikan `.gitignore` (berisi KV Namespace ID)
- `config.json` — diabaikan `.gitignore` (berisi username/token Telegram)
- Semua data konfigurasi hidup di **Cloudflare KV** yang hanya bisa diakses oleh Worker Anda sendiri

---

## 📜 Lisensi

MIT License — Bebas digunakan untuk keperluan pribadi maupun komersial.

---

*Made with ❤️ by jhopanstore*
