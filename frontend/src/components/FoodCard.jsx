import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { formatRupiah, getImageUrl } from "../api/foodApi";
import { useCart } from "../context/CartContext";

export default function FoodCard({ food }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [showQuickOrder, setShowQuickOrder] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  function handleAddToCart() {
    setShowQuickOrder(true);
  }

  function handleQuickOrder() {
    addToCart(food, quantity);
    setShowSuccess(true);
    setShowQuickOrder(false);
    setTimeout(() => setShowSuccess(false), 2000);
  }

  return (
    <div className="cozy-card flex flex-col h-full group overflow-hidden bg-white">
      {/* Image */}
      <Link to={`/detail/${food.id}`} className="block relative overflow-hidden bg-brand-paper/30 aspect-[4/3]">
        <img
          src={getImageUrl(food.image)}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {!food.isAvailable && (
          <div className="absolute inset-0 bg-brand-dark/65 backdrop-blur-xs flex items-center justify-center">
            <span className="text-white font-display font-bold text-sm tracking-wide bg-brand-chili/90 px-3 py-1.5 rounded-xl shadow-md">
              Stok Habis
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category */}
        <p className="text-[10px] text-brand-dark/40 font-bold mb-1 uppercase tracking-wider">
          {food.category}
        </p>

        {/* Name */}
        <Link to={`/detail/${food.id}`}>
          <h3 className="font-display font-bold text-base text-brand-dark line-clamp-2 hover:text-brand-chili transition-colors mb-1.5 leading-snug">
            {food.name}
          </h3>
        </Link>

        {/* Rating & Badge */}
        <div className="flex items-center gap-1.5 text-xs text-brand-dark/70 mb-3">
          <span className="text-brand-turmeric">★</span>
          <span className="font-bold text-brand-dark">{food.rating || "4.5"}</span>
          <span className="text-brand-dark/30">•</span>
          <span className="text-[10px] bg-brand-herbSoft text-brand-herb font-bold px-2 py-0.5 rounded-md">
            Resep Dapur
          </span>
        </div>

        {/* Price */}
        <div className="text-xl font-bold text-brand-chili font-mono mb-4">
          {formatRupiah(food.price)}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={!food.isAvailable}
            className="flex-1 btn-premium-secondary hover:shadow-card font-semibold py-2.5 rounded-xl transition-all text-xs flex items-center justify-center gap-1 disabled:opacity-50 disabled:pointer-events-none"
            title="Tambah ke keranjang"
          >
            {showSuccess ? '✓ Ditambah' : '🛒 Keranjang'}
          </button>
          <button
            onClick={() => setShowQuickOrder(!showQuickOrder)}
            disabled={!food.isAvailable}
            className="flex-1 btn-premium-primary py-2.5 rounded-xl transition-all text-xs font-semibold disabled:opacity-50 disabled:pointer-events-none"
          >
            Pesan
          </button>
        </div>

        {/* Quick Order Modal */}
        {showQuickOrder && (
          <div className="fixed inset-0 bg-brand-dark/50 backdrop-blur-sm flex items-end z-50 md:items-center md:justify-center p-4 animate-fade-in">
            <div className="bg-white w-full md:w-96 rounded-2xl p-6 shadow-premium border border-brand-dark/5 animate-scale-up text-left">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-xl text-brand-dark">Jumlah Pesanan</h3>
                <span className="text-[10px] bg-brand-chili/10 text-brand-chili font-bold px-2 py-0.5 rounded-md">
                  Pesan Cepat
                </span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between bg-brand-paper/50 rounded-xl p-2 mb-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-xl text-brand-dark/60 hover:text-brand-chili hover:bg-white w-10 h-10 flex items-center justify-center rounded-lg transition-colors font-bold"
                >
                  −
                </button>
                <span className="text-2xl font-display font-bold text-brand-dark w-16 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-xl text-brand-dark/60 hover:text-brand-chili hover:bg-white w-10 h-10 flex items-center justify-center rounded-lg transition-colors font-bold"
                >
                  +
                </button>
              </div>

              {/* Price Details */}
              <div className="bg-brand-paper/30 border border-brand-dark/5 rounded-xl p-4 mb-5">
                <p className="text-brand-dark/50 text-xs mb-1 font-medium">Subtotal Pembelian</p>
                <p className="text-3xl font-bold text-brand-chili font-mono">
                  {formatRupiah(food.price * quantity)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowQuickOrder(false)}
                  className="flex-1 bg-brand-paper border border-brand-dark/5 hover:bg-brand-dark/5 text-brand-dark font-semibold py-3 rounded-xl transition-colors text-sm"
                >
                  Batal
                </button>
                <button
                  onClick={handleQuickOrder}
                  className="flex-1 btn-premium-primary py-3 rounded-xl transition-all text-sm font-semibold"
                >
                  Tambahkan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
