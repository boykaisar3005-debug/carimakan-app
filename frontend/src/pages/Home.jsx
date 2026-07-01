import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import FoodCard from "../components/FoodCard";
import { LoadingSpinner, ErrorState, EmptyState } from "../components/StatusStates";
import { getFoods, getCategories } from "../api/foodApi";

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  // Ambil daftar kategori sekali saat halaman pertama dibuka
  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  // Debounce pencarian: tunggu user berhenti mengetik 350ms sebelum
  // memanggil API, supaya tidak request setiap huruf yang diketik.
  useEffect(() => {
    setStatus("loading");
    const timer = setTimeout(() => {
      getFoods({ search: query, category: activeCategory })
        .then((data) => {
          setFoods(data);
          setStatus("success");
        })
        .catch((err) => {
          setErrorMsg(err.message);
          setStatus("error");
        });
    }, 350);

    return () => clearTimeout(timer);
  }, [query, activeCategory]);

  function handleRetry() {
    setStatus("loading");
    getFoods({ search: query, category: activeCategory })
      .then((data) => {
        setFoods(data);
        setStatus("success");
      })
      .catch((err) => {
        setErrorMsg(err.message);
        setStatus("error");
      });
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in pb-24 md:pb-12">
      {/* Hero Section */}
      <section className="mb-10 text-left">
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-brand-dark mb-3 tracking-tight">
          Menemukan Cita Rasa Hari Ini<span className="text-brand-chili font-sans font-bold">.</span>
        </h1>
        <p className="text-brand-dark/55 text-sm sm:text-base mb-8 max-w-xl leading-relaxed">
          Resep rumahan Nusantara otentik dikurasi dengan cinta, diolah segar menggunakan bahan pilihan terbaik langsung ke meja saji Anda.
        </p>

        {/* Search and Filters container */}
        <div className="space-y-5 max-w-2xl">
          <div>
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <div>
            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onSelect={setActiveCategory}
            />
          </div>
        </div>
      </section>

      {/* Divider line */}
      <div className="border-t border-brand-dark/5 mb-8" />

      {/* Foods Grid */}
      {status === "loading" && <LoadingSpinner />}
      {status === "error" && (
        <ErrorState message={errorMsg} onRetry={handleRetry} />
      )}
      {status === "success" && foods.length === 0 && (
        <EmptyState message={`Tidak ada menu masakan yang cocok dengan pencarian "${query}".`} />
      )}
      {status === "success" && foods.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      )}
    </main>
  );
}
