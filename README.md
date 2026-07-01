# 🍴 CariMakan — Aplikasi Food Discovery & Ordering

Aplikasi web "CariMakan" berbasis React (frontend) + Node.js/Express (backend),
dibuat sesuai studi kasus *"Membangun CariMakan: Dari Konsep hingga Deployment"*.

Konsepnya: **Anda adalah owner restoran/dapur sendiri**. Backend ini sudah
menggunakan API buatan sendiri (bukan TheMealDB), berisi 8 menu + foto asli
milik Anda sendiri — bukan data atau foto orang lain dari internet.

```
carimakan-app/
├── backend/          ← REST API (Express) - data menu, kategori, pesanan
│   ├── data/foods.json        (database menu — edit di sini)
│   ├── public/images/         (foto menu — ganti dengan foto asli Anda)
│   ├── routes/foods.js
│   ├── routes/orders.js
│   └── server.js
└── frontend/         ← React (Vite + Tailwind + React Router)
    └── src/
        ├── api/foodApi.js         (komunikasi ke backend)
        ├── context/CartContext.jsx (state keranjang global)
        ├── components/             (Header, SearchBar, FoodCard, Footer, dll)
        └── pages/                  (Home, FoodDetail, Cart)
```

---

## 1. Cara Menjalankan di Komputer Lokal

Butuh **Node.js versi 18+** terpasang ([nodejs.org](https://nodejs.org)).

### A. Jalankan Backend (port 5000)
```bash
cd backend
npm install
npm run dev      # pakai nodemon, auto-restart saat file diubah
# atau: npm start
```
Cek di browser: `http://localhost:5000` → akan tampil daftar endpoint API.

### B. Jalankan Frontend (port 5173)
Buka terminal baru:
```bash
cd frontend
npm install
cp .env.example .env     # (Windows: copy .env.example .env)
npm run dev
```
Buka `http://localhost:5173` di browser. Pastikan backend (langkah A) sedang
berjalan, karena frontend mengambil data menu dari sana.

---

## 2. Mengganti Foto Makanan dengan Foto Asli Restoran Anda

Saat ini setiap menu **sudah memakai foto asli** yang Anda upload, tersimpan
di folder `backend/public/images/`. Untuk menggantinya lagi nanti:
1. Siapkan foto makanan Anda (format `.jpg`/`.png`), beri nama jelas, misalnya
   `nasi-goreng.jpg`.
2. Taruh file tersebut di `backend/public/images/`.
3. Buka `backend/data/foods.json`, ubah field `"image"` pada menu terkait, contoh:
   ```json
   "image": "/images/nasi-goreng.jpg"
   ```
4. Restart backend. Foto baru otomatis muncul di seluruh aplikasi (kartu menu,
   halaman detail, keranjang) — tidak perlu ubah kode React sama sekali.

> Backend menyajikan folder `public/images` lewat `express.static`, jadi semua
> file di dalamnya otomatis bisa diakses lewat URL `http://localhost:5000/images/nama-file`.

---

## 3. Menambah / Mengedit Menu (Anda sebagai Owner)

Buka `backend/data/foods.json` — ini adalah "buku menu" digital Anda. Setiap
menu adalah satu object:

```json
{
  "id": 13,
  "name": "Nama Menu Baru",
  "category": "Makanan Utama",
  "price": 25000,
  "rating": 4.5,
  "image": "/images/nama-file-foto.jpg",
  "description": "Deskripsi menu...",
  "ingredients": ["Bahan 1", "Bahan 2"],
  "isAvailable": true,
  "isRecommended": false
}
```
Simpan file, restart backend (`npm run dev` akan auto-restart sendiri) — menu
baru langsung muncul di aplikasi, tanpa perlu mengubah kode frontend.

---

## 4. Mengganti Branding (Nama Restoran, Warna, dll)

- **Nama "CariMakan"** → ganti di `frontend/src/components/Header.jsx` dan
  `Footer.jsx` (cari teks `CariMakan`), serta `frontend/index.html` (tag `<title>`).
- **Warna tema** (saat ini terinspirasi warna sambal/kunyit/daun) → edit
  `frontend/tailwind.config.js`, bagian `theme.extend.colors.brand`.
- **Info kontak & jam buka** → edit langsung di `Footer.jsx`.

---

## 5. Fitur yang Sudah Tersedia

✅ Arsitektur komponen modular (Header, SearchBar, FoodCard, Footer)
✅ Pencarian menu real-time (debounced) + filter kategori
✅ Global state keranjang belanja (Context API)
✅ Navigasi multi-halaman (Home → Detail → Cart) dengan React Router
✅ Integrasi API sendiri (bukan API pihak ketiga) dengan loading & error state
✅ Checkout/"pembayaran" tersimulasi (fake payment) — sesuai tantangan di
   studi kasus, mengirim pesanan ke backend dan mendapat nomor pesanan
✅ Responsive (mobile & desktop) dengan Tailwind CSS

### Pengembangan Selanjutnya (sesuai "Tantangan Berikutnya" di studi kasus)
- 🔲 Login & autentikasi pengguna
- 🔲 Simpan keranjang ke `localStorage` agar tidak hilang saat refresh
- 🔲 Payment gateway sungguhan (Midtrans, Xendit, dll)
- 🔲 Dashboard khusus owner untuk kelola pesanan masuk (data pesanan sudah
  tersimpan di backend lewat `GET /api/orders`, tinggal dibuatkan halaman UI-nya)

---

## 6. Endpoint API Backend

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/foods` | Semua menu |
| GET | `/api/foods?search=nasi` | Cari menu by nama |
| GET | `/api/foods?category=Minuman` | Filter by kategori |
| GET | `/api/foods/categories` | Daftar kategori unik |
| GET | `/api/foods/:id` | Detail satu menu |
| POST | `/api/orders` | Buat pesanan baru (checkout) |
| GET | `/api/orders` | Lihat semua pesanan masuk |

---

## 7. Deploy ke Internet (Opsional)

**Backend** → deploy ke [Render](https://render.com) atau
[Railway](https://railway.app) (gratis untuk skala kecil). Catat URL hasil
deploy, misal `https://carimakan-api.onrender.com`.

**Frontend** → deploy ke [Vercel](https://vercel.com) atau
[Netlify](https://netlify.com):
1. Di pengaturan environment variable, set `VITE_API_URL` ke URL backend
   yang sudah online (langkah di atas).
2. File `frontend/vercel.json` sudah disiapkan agar refresh halaman
   `/detail/123` tidak error 404 di Vercel (rewrite ke `index.html`), sesuai
   catatan troubleshooting di studi kasus.

---

## 8. Troubleshooting Umum

- **CORS error di console browser** → pastikan backend berjalan dan
  `cors()` sudah aktif di `server.js` (sudah diatur secara default).
- **Gambar tidak muncul** → cek lagi path di `foods.json` harus diawali `/images/...`
  dan nama filenya sama persis (huruf besar/kecil ikut diperhitungkan).
- **`console.log` setelah ubah state menampilkan nilai lama** → ini normal,
  karena state di React bersifat asynchronous (lihat catatan di studi kasus
  Sesi 2 & Developer Insights).
- **Halaman detail 404 setelah di-deploy & di-refresh** → pastikan file
  `vercel.json`/konfigurasi rewrite SPA sudah diaktifkan di platform hosting.
