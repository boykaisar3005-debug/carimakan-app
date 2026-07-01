import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useOrder } from "../context/OrderContext";
import { formatRupiah, getImageUrl } from "../api/foodApi";
import { processSimplePayment } from "../api/midtransApi";

export default function Payment() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useUser();
  const { addOrder } = useOrder();

  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("transfer_bank");

  // Auto redirect ke home setelah 3 detik
  useEffect(() => {
    if (completed && orderData) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [completed, orderData, navigate]);

  // Handle jika keranjang kosong
  if (items.length === 0 && !completed) {
    return (
      <main className="max-w-md mx-auto px-6 py-20 text-center animate-fade-in">
        <p className="text-5xl mb-4">🛒</p>
        <h1 className="font-display font-bold text-2xl text-brand-dark mb-2">Keranjang Belanja Kosong</h1>
        <p className="text-xs text-brand-dark/50 mb-6 leading-relaxed">
          Silakan tambahkan beberapa hidangan lezat terlebih dahulu sebelum Anda melakukan pembayaran.
        </p>
        <button
          onClick={() => navigate("/")}
          className="btn-premium-primary px-6 py-3.5 rounded-xl text-xs font-semibold"
        >
          Lihat Menu Masakan
        </button>
      </main>
    );
  }

  // Success page dengan auto redirect
  if (completed && orderData) {
    return (
      <main className="max-w-md mx-auto px-6 py-16 text-center animate-fade-in">
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-brand-herbSoft border border-brand-herb/15 flex items-center justify-center text-3xl animate-scale-up">
            ✓
          </div>
        </div>

        <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mb-2 tracking-tight">Pembayaran Berhasil!</h1>
        <p className="text-xs text-brand-dark/50 mb-6">Pesanan Anda telah dikonfirmasi dan segera diproses di dapur kami.</p>

        <div className="bg-white border border-brand-dark/5 rounded-2xl shadow-premium p-6 mb-6 text-left relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-brand-herb" />
          
          <h2 className="font-display font-bold text-sm text-brand-dark mb-4 pb-2 border-b border-brand-dark/5 flex items-center gap-1.5">
            <span>📋</span> Rincian Tagihan Pesanan
          </h2>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between items-center py-0.5">
              <span className="text-brand-dark/50 font-medium">Nomor Pesanan:</span>
              <span className="font-mono font-bold text-brand-chili bg-brand-chili/5 px-2 py-0.5 rounded">{orderData.id}</span>
            </div>

            <div className="flex justify-between items-center py-0.5">
              <span className="text-brand-dark/50 font-medium">Atas Nama:</span>
              <span className="font-semibold text-brand-dark">{orderData.userName}</span>
            </div>

            <div className="flex justify-between items-center py-0.5">
              <span className="text-brand-dark/50 font-medium">Total Pembayaran:</span>
              <span className="font-bold text-brand-chili font-mono text-sm">{formatRupiah(orderData.totalPrice)}</span>
            </div>

            <div className="flex justify-between items-center py-0.5">
              <span className="text-brand-dark/50 font-medium">Metode Pembayaran:</span>
              <span className="capitalize font-semibold text-brand-dark/80">{orderData.paymentMethod}</span>
            </div>

            <div className="flex justify-between items-center py-0.5 border-t border-brand-dark/5 pt-3">
              <span className="text-brand-dark/40 font-medium">ID Transaksi:</span>
              <span className="font-mono text-[10px] text-brand-dark/50">{orderData.transactionId}</span>
            </div>
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-wider font-bold text-brand-dark/40 mb-6 animate-pulse">
          ⏳ Mengalihkan ke menu dalam 3 detik...
        </p>

        <div className="space-y-3">
          <button
            onClick={() => navigate("/orders")}
            className="w-full btn-premium-primary py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          >
            📜 Riwayat Pesanan
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full text-center bg-brand-paper border border-brand-dark/5 hover:bg-brand-dark/5 text-brand-dark font-semibold py-3 rounded-xl transition-colors text-sm"
          >
            Pesan Menu Lain
          </button>
        </div>
      </main>
    );
  }

  // Form pembayaran
  async function handlePaymentSubmit(e) {
    e.preventDefault();
    setError("");
    setProcessing(true);

    try {
      // Process payment
      const paymentResult = await processSimplePayment({
        items: items,
        customerName: user.name,
        customerEmail: user.email,
        tableNumber: "-",
        paymentMethod: paymentMethod,
        totalPrice: totalPrice,
      });

      if (!paymentResult.success) {
        throw new Error(paymentResult.message || "Pembayaran gagal");
      }

      // Create order data
      const order = {
        id: "ORDER-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        items: items,
        totalPrice: totalPrice,
        paymentMethod: paymentMethod,
        transactionId: paymentResult.transactionId,
        status: "confirmed",
        timestamp: new Date().toISOString(),
      };

      // Simpan order
      addOrder(order);
      setOrderData(order);
      setCompleted(true);
      clearCart();
    } catch (err) {
      console.error("Payment error:", err);
      setError(err.message || "Pembayaran gagal. Silakan coba lagi.");
      setProcessing(false);
    }
  }

  // Payment form
  return (
    <main className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-24 md:pb-12">
      <h1 className="font-display font-bold text-3xl text-brand-dark mb-8 tracking-tight flex items-center gap-2">
        <span>💳</span> Halaman Pembayaran
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Order Summary Column */}
        <div className="md:col-span-1 order-2 md:order-1">
          <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-5 sticky top-24 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-chili/50" />
            
            <h2 className="font-display font-bold text-sm text-brand-dark mb-4 pb-2 border-b border-brand-dark/5 flex items-center gap-1.5">
              <span>📦</span> Ringkasan Pesanan
            </h2>

            <div className="space-y-3 mb-6 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 text-xs items-center py-0.5">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-brand-dark/5 bg-brand-paper/20"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-brand-dark truncate">{item.name}</p>
                    <p className="text-[10px] text-brand-dark/45 font-medium">Jumlah: {item.quantity}</p>
                  </div>
                  <p className="font-mono font-bold text-brand-chili whitespace-nowrap">
                    {formatRupiah(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-brand-dark/5 pt-4">
              <div className="flex justify-between mb-2 text-xs text-brand-dark/60">
                <span>Subtotal Menu:</span>
                <span className="font-mono">{formatRupiah(totalPrice)}</span>
              </div>
              <div className="flex justify-between mb-2 text-xs text-brand-dark/60">
                <span>Biaya Layanan:</span>
                <span className="font-mono">Rp 0</span>
              </div>
              <div className="flex justify-between text-base font-bold text-brand-chili border-t border-brand-dark/5 pt-3 mt-1.5">
                <span className="font-display">Total:</span>
                <span className="font-mono text-lg">{formatRupiah(totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Form Column */}
        <div className="md:col-span-2 order-1 md:order-2">
          <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-chili" />
            
            <h2 className="font-display font-bold text-lg text-brand-dark mb-6">Pilih Metode Pembayaran</h2>

            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              {/* Payment Method Selection */}
              <div className="space-y-3.5">
                {/* Bank Transfer */}
                <div
                  className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 flex items-start gap-3 relative overflow-hidden ${
                    paymentMethod === "transfer_bank"
                      ? "border-brand-chili bg-brand-chili/5 shadow-sm"
                      : "border-brand-dark/10 hover:border-brand-chili/25 hover:bg-brand-paper/20"
                  }`}
                  onClick={() => setPaymentMethod("transfer_bank")}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="transfer_bank"
                    checked={paymentMethod === "transfer_bank"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-brand-chili"
                  />
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">🏦</span>
                      <h3 className="font-display font-bold text-sm text-brand-dark">Transfer Bank (BCA, Mandiri, BRI)</h3>
                    </div>
                    <p className="text-xs text-brand-dark/55 leading-relaxed">
                      Transfer manual via e-banking atau mesin ATM. Konfirmasi akan divalidasi langsung oleh pihak kasir kami.
                    </p>
                    <p className="text-[10px] text-brand-herb font-bold mt-1">
                      ✓ Bebas Biaya Layanan • Instan Konfirmasi
                    </p>
                  </div>
                </div>

                {/* Cash/Bayar Ditempat */}
                <div
                  className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 flex items-start gap-3 relative overflow-hidden ${
                    paymentMethod === "cash"
                      ? "border-brand-chili bg-brand-chili/5 shadow-sm"
                      : "border-brand-dark/10 hover:border-brand-chili/25 hover:bg-brand-paper/20"
                  }`}
                  onClick={() => setPaymentMethod("cash")}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-brand-chili"
                  />
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">💵</span>
                      <h3 className="font-display font-bold text-sm text-brand-dark">Bayar Tunai di Kasir</h3>
                    </div>
                    <p className="text-xs text-brand-dark/55 leading-relaxed">
                      Bayar langsung dengan uang pas saat pesanan Anda selesai disiapkan atau disajikan.
                    </p>
                    <p className="text-[10px] text-brand-herb font-bold mt-1">
                      ✓ Aman • Langsung Tanpa Validasi
                    </p>
                  </div>
                </div>

                {/* E-Payment */}
                <div
                  className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 flex items-start gap-3 relative overflow-hidden ${
                    paymentMethod === "epayment"
                      ? "border-brand-chili bg-brand-chili/5 shadow-sm"
                      : "border-brand-dark/10 hover:border-brand-chili/25 hover:bg-brand-paper/20"
                  }`}
                  onClick={() => setPaymentMethod("epayment")}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="epayment"
                    checked={paymentMethod === "epayment"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-brand-chili"
                  />
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">📱</span>
                      <h3 className="font-display font-bold text-sm text-brand-dark">Dompet Digital (GoPay, OVO, Dana)</h3>
                    </div>
                    <p className="text-xs text-brand-dark/55 leading-relaxed">
                      Lakukan transaksi instan menggunakan salah satu e-wallet terpopuler pilihan Anda.
                    </p>
                    <p className="text-[10px] text-brand-herb font-bold mt-1">
                      ✓ Cashback Dompet Digital (Jika Tersedia)
                    </p>
                  </div>
                </div>
              </div>

              {/* Payer Info */}
              <div className="bg-brand-paper/40 border border-brand-dark/5 rounded-xl p-4 text-left">
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-brand-dark/60 mb-2.5 flex items-center gap-1.5">
                  <span>👤</span> Detail Pemesan
                </h3>
                <div className="space-y-1.5 text-xs text-brand-dark/80">
                  <div>
                    <span className="text-brand-dark/45 font-medium">Nama Pelanggan: </span>
                    <span className="font-bold">{user.name}</span>
                  </div>
                  <div>
                    <span className="text-brand-dark/45 font-medium">Email Pelanggan: </span>
                    <span className="font-bold">{user.email}</span>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-2.5 text-left">
                  <span className="text-red-500 text-sm mt-0.5">⚠️</span>
                  <p className="text-xs font-semibold text-red-800 leading-normal">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={processing}
                className="w-full btn-premium-primary py-4 rounded-xl text-base font-semibold shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
              >
                {processing ? (
                  <>
                    <span>⏳</span>
                    <span>Memproses Transaksi...</span>
                  </>
                ) : (
                  <>
                    <span>💳</span>
                    <span>Konfirmasi Pembayaran ({formatRupiah(totalPrice)})</span>
                  </>
                )}
              </button>

              {/* Info Note */}
              <div className="bg-brand-herbSoft border border-brand-herb/15 rounded-xl p-4 text-left">
                <p className="text-[11px] text-brand-herb leading-relaxed flex items-start gap-2">
                  <span className="text-sm mt-0.5 font-bold">✓</span>
                  <span>
                    <strong>Jaminan Pembelian:</strong> Seluruh data pesanan dijamin aman. Setelah pembayaran berhasil, Anda akan dialihkan otomatis dan pesanan mulai diracik.
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
