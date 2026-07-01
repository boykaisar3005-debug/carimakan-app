import { useState } from "react";
import { useUser } from "../context/UserContext";
import { useOrder } from "../context/OrderContext";
import { formatRupiah, getImageUrl } from "../api/foodApi";
import { EmptyState } from "../components/StatusStates";

export default function OrderHistory() {
  const { user } = useUser();
  const { getUserOrders, updateOrderRating } = useOrder();
  const [ratingOrderId, setRatingOrderId] = useState(null);
  const [stars, setStars] = useState(0);
  const [review, setReview] = useState("");
  const [hoverStars, setHoverStars] = useState(0);

  const userOrders = getUserOrders(user.id);

  function handleSubmitRating() {
    if (ratingOrderId && stars > 0) {
      updateOrderRating(ratingOrderId, stars, review);
      setRatingOrderId(null);
      setStars(0);
      setReview("");
    }
  }

  if (userOrders.length === 0) {
    return (
      <main className="max-w-md mx-auto px-6 py-20 text-center animate-fade-in pb-24 md:pb-12">
        <EmptyState message="Anda belum pernah melakukan pemesanan hidangan." />
        <div className="text-center">
          <p className="text-brand-dark/50 text-xs mt-2 leading-relaxed">
            Dapur kami siap menyajikan makanan lezat. Mulailah memesan sekarang untuk melihat riwayat belanja Anda di sini!
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 animate-fade-in pb-24 md:pb-12">
      <h1 className="font-display font-bold text-3xl text-brand-dark mb-8 tracking-tight flex items-center gap-2">
        <span>📜</span> Riwayat Pesanan
      </h1>

      <div className="space-y-6">
        {userOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-6 relative overflow-hidden transition-all duration-300 hover:shadow-lg text-left"
          >
            {/* Left accent terracotta bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-chili" />
            
            {/* Header Order */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-3 border-b border-brand-dark/5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-dark/40">Nomor Pesanan:</span>
                  <span className="font-mono text-xs font-bold text-brand-chili bg-brand-chili/5 px-2 py-0.5 rounded">{order.id}</span>
                </div>
                <p className="text-[10px] text-brand-dark/45 font-semibold mt-1">
                  {new Date(order.timestamp).toLocaleDateString("id-ID", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })} WIB
                </p>
              </div>
              <div className="sm:text-right flex items-center sm:flex-col justify-between sm:justify-center gap-2 sm:gap-0.5">
                <p className="text-base font-bold text-brand-dark font-mono">
                  {formatRupiah(order.totalPrice)}
                </p>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/55 bg-brand-paper px-2.5 py-0.5 rounded-lg border border-brand-dark/5">
                  {order.paymentMethod === "transfer_bank" ? "🏦 Transfer" : order.paymentMethod === "cash" ? "💵 Tunai" : "📱 E-Payment"}
                </span>
              </div>
            </div>

            {/* Items List */}
            <div className="mb-5">
              <p className="text-xs uppercase tracking-wider font-bold text-brand-dark/50 mb-3.5">Daftar Menu Hidangan:</p>
              <div className="space-y-2.5">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3.5 py-0.5">
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.name}
                      className="w-11 h-11 rounded-xl object-cover border border-brand-dark/5 bg-brand-paper/20 shadow-sm"
                    />
                    <div className="flex-1">
                      <p className="text-xs font-display font-bold text-brand-dark">{item.name}</p>
                      <p className="text-[10px] text-brand-dark/45 font-semibold mt-0.5">Porsi: {item.quantity}</p>
                    </div>
                    <p className="text-xs font-mono font-bold text-brand-chili">
                      {formatRupiah(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating Section */}
            <div className="border-t border-brand-dark/5 pt-4">
              {order.rating ? (
                <div className="bg-brand-herbSoft/60 border border-brand-herb/10 rounded-xl p-4 flex gap-3 text-left">
                  <div className="text-2xl mt-0.5">✨</div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-brand-herb mb-1.5 flex items-center gap-1.5">
                      <span>Ulasan Dapur Anda</span>
                      <span className="text-brand-dark/25 font-normal">|</span>
                      <span className="flex items-center text-brand-turmeric">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < order.rating.stars ? "text-yellow-400" : "text-gray-200"}>
                            ★
                          </span>
                        ))}
                      </span>
                    </p>
                    {order.rating.review && (
                      <p className="text-xs text-brand-dark/70 italic bg-white/70 border border-brand-dark/5 p-3 rounded-xl mt-1.5 leading-relaxed">
                        "{order.rating.review}"
                      </p>
                    )}
                  </div>
                </div>
              ) : ratingOrderId === order.id ? (
                <div className="bg-brand-paper/55 border border-brand-dark/5 rounded-xl p-4 space-y-4 animate-scale-up text-left">
                  <div>
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider text-brand-dark/65 mb-1">Berikan Ulasan Anda</h3>
                    <p className="text-[10px] text-brand-dark/45">Bagikan pengalaman rasa hidangan dari dapur kami</p>
                  </div>

                  {/* Star Rating */}
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setStars(i + 1)}
                        onMouseEnter={() => setHoverStars(i + 1)}
                        onMouseLeave={() => setHoverStars(0)}
                        className="text-2xl transition-transform hover:scale-125 duration-150 focus:outline-none"
                      >
                        <span
                          className={
                            i < (hoverStars || stars) ? "text-yellow-400 drop-shadow-sm" : "text-gray-200"
                          }
                        >
                          ★
                        </span>
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-brand-dark bg-white border border-brand-dark/5 px-2.5 py-1 rounded-lg">
                      {stars > 0 ? `${stars} / 5 Bintang` : "Pilih Rating"}
                    </span>
                  </div>

                  {/* Review Text */}
                  <div className="space-y-1.5">
                    <textarea
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      placeholder="Bagaimana cita rasa makanan dan pelayanan kasir kami? Tulis ulasan hangat Anda di sini..."
                      maxLength="200"
                      className="w-full px-4 py-3 border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-chili/40 focus:ring-4 focus:ring-brand-chili/5 text-xs text-brand-dark placeholder:text-brand-dark/30 resize-none leading-relaxed"
                      rows="2.5"
                    />
                    <div className="flex justify-between items-center px-1">
                      <span className="text-[10px] text-brand-dark/40 font-medium">{review.length} / 200 karakter maksimal</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleSubmitRating}
                      disabled={stars === 0}
                      className="flex-1 btn-premium-primary py-2.5 rounded-xl text-xs font-semibold disabled:opacity-60 disabled:pointer-events-none"
                    >
                      Kirim Ulasan Hangat
                    </button>
                    <button
                      onClick={() => {
                        setRatingOrderId(null);
                        setStars(0);
                        setReview("");
                      }}
                      className="flex-1 bg-white border border-brand-dark/5 hover:bg-brand-dark/5 text-brand-dark font-semibold py-2.5 rounded-xl transition-colors text-xs"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setRatingOrderId(order.id)}
                  className="w-full bg-brand-paper border border-brand-dark/5 hover:bg-brand-chili hover:text-white text-brand-dark font-semibold py-2.5 rounded-xl transition-all duration-200 text-xs flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>⭐</span> Berikan Penilaian Menu
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
