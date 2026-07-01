import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatRupiah, getImageUrl } from "../api/foodApi";
import { EmptyState } from "../components/StatusStates";

export default function Cart() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16">
        <EmptyState message="Keranjang belanja Anda kosong." />
        <div className="text-center">
          <Link
            to="/"
            className="inline-block mt-6 bg-brand-chili hover:bg-brand-chiliDark text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Mulai Pesan
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 animate-fade-in pb-24 md:pb-12">
      <h1 className="font-display font-bold text-3xl text-brand-dark mb-6 tracking-tight flex items-center gap-2">
        <span>🛒</span> Keranjang Belanja
      </h1>

      {/* Items List */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-brand-dark/5 shadow-card p-4 sm:p-5 flex items-center gap-4 hover:shadow-premium transition-all duration-300 relative overflow-hidden"
          >
            {/* Soft terracotta side rib */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-chili/30" />
            
            <img
              src={getImageUrl(item.image)}
              alt={item.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0 bg-brand-paper/20 shadow-sm"
            />

            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-sm sm:text-base text-brand-dark truncate">{item.name}</p>
              <p className="text-xs text-brand-dark/45 font-mono mt-0.5">{formatRupiah(item.price)}</p>

              {/* Quantity Control */}
              <div className="flex items-center bg-brand-paper/60 border border-brand-dark/5 rounded-xl p-0.5 mt-2.5 w-fit">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-7 h-7 flex items-center justify-center text-brand-dark/60 hover:text-brand-chili hover:bg-white rounded-lg transition-colors font-bold"
                >
                  −
                </button>
                <span className="w-8 text-center font-display font-semibold text-xs text-brand-dark">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-7 h-7 flex items-center justify-center text-brand-dark/60 hover:text-brand-chili hover:bg-white rounded-lg transition-colors font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm sm:text-base font-bold text-brand-chili font-mono mb-2">
                {formatRupiah(item.price * item.quantity)}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-[10px] text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100/70 px-2.5 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1.5 w-fit ml-auto"
              >
                <span>🗑️</span> Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-6 mb-8">
        <h2 className="font-display font-bold text-base text-brand-dark mb-4 pb-2 border-b border-brand-dark/5">Ringkasan Biaya</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-brand-dark/65">
            <span className="font-medium">Subtotal Menu:</span>
            <span className="font-mono">{formatRupiah(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-brand-dark/65">
            <span className="font-medium">Pajak PPN (10%):</span>
            <span className="font-mono">Rp 0</span>
          </div>
          <div className="border-t border-brand-dark/5 pt-4 mt-3 flex justify-between items-center text-brand-dark">
            <span className="font-display font-bold text-base">Total Tagihan:</span>
            <span className="text-2xl font-bold text-brand-chili font-mono">
              {formatRupiah(totalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={() => navigate("/payment")}
          className="w-full btn-premium-primary py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-2 shadow-md"
        >
          <span>💳</span> Lanjutkan ke Pembayaran
        </button>
        <Link
          to="/"
          className="block text-center bg-brand-paper border border-brand-dark/5 hover:bg-brand-dark/5 text-brand-dark font-semibold py-3 rounded-xl transition-colors text-sm"
        >
          Tambah Pesanan Menu Lain
        </Link>
      </div>
    </main>
  );
}
