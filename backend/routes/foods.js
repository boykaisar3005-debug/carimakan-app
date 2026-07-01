import { Router } from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "..", "data", "foods.json");

const router = Router();

// Helper: ambil semua data makanan dari "database" JSON kita
async function getAllFoods() {
  const raw = await readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

// GET /api/foods?search=nasi&category=Makanan+Utama
// Mendukung pencarian nama dan filter kategori, persis seperti
// "Logika Filter" pada Sesi 2 studi kasus (SearchBar -> State -> Mapping)
router.get("/", async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;
    let foods = await getAllFoods();

    if (search.trim() !== "") {
      const keyword = search.toLowerCase();
      foods = foods.filter((f) => f.name.toLowerCase().includes(keyword));
    }

    if (category.trim() !== "" && category.toLowerCase() !== "semua") {
      foods = foods.filter(
        (f) => f.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.json({ success: true, count: foods.length, data: foods });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Gagal memuat data menu" });
  }
});

// GET /api/foods/categories -> daftar kategori unik (untuk filter di frontend)
router.get("/categories", async (req, res) => {
  try {
    const foods = await getAllFoods();
    const categories = [...new Set(foods.map((f) => f.category))];
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: "Gagal memuat kategori" });
  }
});

// GET /api/foods/:id -> detail satu menu (dipakai di halaman FoodDetail, Sesi 5)
router.get("/:id", async (req, res) => {
  try {
    const foods = await getAllFoods();
    const food = foods.find((f) => f.id === Number(req.params.id));

    if (!food) {
      return res
        .status(404)
        .json({ success: false, message: "Menu tidak ditemukan" });
    }

    res.json({ success: true, data: food });
  } catch (err) {
    res.status(500).json({ success: false, message: "Gagal memuat detail menu" });
  }
});

export default router;
