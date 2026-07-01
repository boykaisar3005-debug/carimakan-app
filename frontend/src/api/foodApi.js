// Lapisan "Manajer Toko" (lihat Sesi 3 studi kasus): semua komunikasi
// dengan supplier (backend API) terpusat di file ini, supaya komponen
// React tidak perlu tahu detail fetch/URL secara langsung.

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function handleResponse(res) {
  const json = await res.json();
  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Terjadi kesalahan pada server");
  }
  return json;
}

// Ambil daftar menu, dengan dukungan pencarian & filter kategori
export async function getFoods({ search = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);

  const res = await fetch(`${API_URL}/api/foods?${params.toString()}`);
  const json = await handleResponse(res);
  return json.data;
}

// Ambil daftar kategori unik untuk filter
export async function getCategories() {
  const res = await fetch(`${API_URL}/api/foods/categories`);
  const json = await handleResponse(res);
  return json.data;
}

// Ambil detail satu menu berdasarkan ID
export async function getFoodById(id) {
  const res = await fetch(`${API_URL}/api/foods/${id}`);
  const json = await handleResponse(res);
  return json.data;
}

// Kirim pesanan (checkout) ke backend
export async function createOrder(payload) {
  const res = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await handleResponse(res);
  return json.data;
}

// Helper format harga ke Rupiah, dipakai di banyak komponen
export function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

// Gambar di database (foods.json) disimpan sebagai path relatif,
// misal "/images/nasi-goreng.jpg". Path ini HARUS diarahkan ke alamat
// backend (tempat foto sebenarnya disimpan), bukan ke alamat frontend
// -- karena frontend & backend jalan di port yang berbeda.
export function getImageUrl(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${API_URL}${path}`;
}
