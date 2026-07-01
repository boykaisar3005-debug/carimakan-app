import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// Load environment variables dari .env file
dotenv.config();

import foodsRouter from "./routes/foods.js";
import ordersRouter from "./routes/orders.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

// ===== Middleware =====
app.use(cors()); // izinkan frontend (beda port/domain) mengakses API ini
app.use(express.json()); // parsing JSON body, dipakai saat POST /api/orders

// Sajikan folder public/images sebagai static file
// Contoh akses: http://localhost:5000/images/nasi-goreng.svg
// >>> Ganti file di folder backend/public/images dengan foto makanan Anda
//     sendiri (pakai nama file yang sama, atau update data/foods.json) <<<
app.use("/images", express.static(path.join(__dirname, "public/images")));

// ===== Routes =====
app.get("/", (req, res) => {
  res.json({
    message: "Selamat datang di API CariMakan 🍽️",
    endpoints: {
      listMenu: "GET /api/foods",
      searchMenu: "GET /api/foods?search=nasi",
      filterKategori: "GET /api/foods?category=Minuman",
      daftarKategori: "GET /api/foods/categories",
      detailMenu: "GET /api/foods/:id",
      buatPesanan: "POST /api/orders",
      semuaPesanan: "GET /api/orders",
      detailPesanan: "GET /api/orders/:id",
      verifikasiPembayaran: "POST /api/orders/verify/:orderId",
    },
    payment: {
      gateway: "Midtrans Snap",
      methods: ["QRIS", "E-Wallet (GoPay, OVO, Dana, LinkAja)", "Kartu Kredit/Debit", "Transfer Bank"],
      features: ["Real-time status", "QRIS support", "Multiple payment methods"],
    },
  });
});

app.use("/api/foods", foodsRouter);
app.use("/api/orders", ordersRouter);

// 404 handler untuk endpoint API yang tidak ada
app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Endpoint API tidak ditemukan" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server CariMakan berjalan di http://localhost:${PORT}`);
});
