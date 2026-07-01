import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getFoodById, formatRupiah, getImageUrl } from "../api/foodApi";
import { LoadingSpinner, ErrorState } from "../components/StatusStates";
import { useCart } from "../context/CartContext";

export default function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [food, setFood] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMsg, setErrorMsg] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setStatus("loading");
    setJustAdded(false);
    getFoodById(id)
      .then((data) => {
        setFood(data);
        setQuantity(1);
        setStatus("success");
      })
      .catch((err) => {
        setErrorMsg(err.message);
        setStatus("error");
      });
  }, [id]);

  if (status === "loading") return <LoadingSpinner label="Mengambil detail menu..." />;
  if (status === "error")
    return (
      <ErrorState message={errorMsg} onRetry={() => navigate(0)} />
    );

  function handleAddToCart() {
    addToCart(food, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 animate-fade-in pb-24 md:pb-12">
      <Link
        to="/"
        className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 hover:text-brand-chili inline-flex items-center gap-1.5 mb-6 group transition-colors"
      >
        <span className="transition-transform group-hover:-translate-x-1 duration-200">←</span> Kembali ke Menu
      </Link>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 bg-white rounded-3xl border border-brand-dark/5 shadow-premium p-5 sm:p-8 md:p-10 relative overflow-hidden">
        {/* Top color ribbon */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-chili/80" />

        {/* Left Column: Image wrapper */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-square bg-brand-paper/30 shadow-card">
          <img src={getImageUrl(food.image)} alt={food.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-102" />
          {!food.isAvailable && (
            <div className="absolute inset-0 bg-brand-dark/70 backdrop-blur-xs flex items-center justify-center">
              <span className="text-white font-display font-bold text-base tracking-wide bg-brand-chili/95 px-4 py-2 rounded-xl shadow-lg border border-brand-paper/20">
                Stok Habis
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Info details */}
        <div className="flex flex-col justify-center">
          <p className="text-[10px] tracking-widest font-bold text-brand-herb bg-brand-herbSoft px-2.5 py-1 rounded-lg w-fit uppercase mb-3.5">
            {food.category}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-brand-dark mb-2.5 tracking-tight leading-tight">
            {food.name}
          </h1>
          <div className="flex items-center gap-1 text-xs text-brand-dark/50 font-medium mb-5 bg-brand-paper/50 px-2.5 py-1 rounded-xl w-fit">
            <span className="text-brand-turmeric">★</span>
            <span className="font-bold text-brand-dark">{food.rating || "4.5"}</span>
            <span className="mx-1">•</span>
            <span>Ulasan Dapur</span>
          </div>

          <p className="font-mono text-2xl sm:text-3xl text-brand-chili font-bold mb-6 pb-6 border-b border-brand-dark/5">
            {formatRupiah(food.price)}
          </p>

          <p className="text-sm text-brand-dark/70 mb-6 leading-relaxed">{food.description}</p>

          {/* Ingredients list as tags grid */}
          <div className="bg-brand-paper/40 rounded-2xl p-5 mb-8 border border-brand-dark/5 text-left">
            <h2 className="font-display font-bold text-sm text-brand-dark mb-3 flex items-center gap-1.5">
              🌿 Bahan Dasar Racikan
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {food.ingredients.map((ing, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-brand-dark/5 text-xs font-medium text-brand-dark/80">
                  <span className="text-brand-chili text-lg leading-none">•</span>
                  <span>{ing}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          {food.isAvailable ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-brand-paper/70 border border-brand-dark/5 rounded-xl p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-brand-dark/60 hover:text-brand-chili hover:bg-white rounded-lg transition-colors font-bold"
                >
                  −
                </button>
                <span className="w-9 text-center font-display font-bold text-brand-dark text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-brand-dark/60 hover:text-brand-chili hover:bg-white rounded-lg transition-colors font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 btn-premium-primary py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
              >
                <span>{justAdded ? "✓" : "🛒"}</span>
                <span>{justAdded ? "Ditambahkan!" : "Tambah ke Keranjang"}</span>
              </button>
            </div>
          ) : (
            <div className="p-4 bg-brand-paper/60 rounded-xl border border-brand-dark/5 text-xs text-brand-dark/55 italic text-center font-medium">
              Menu ini sedang istirahat sejenak di dapur kami. Silakan cek menu lezat lainnya ya!
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
