import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useOrder } from "../context/OrderContext";
import { formatRupiah } from "../api/foodApi";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useUser();
  const { orders } = useOrder();
  const [activeTab, setActiveTab] = useState("overview");

  function handleLogout() {
    logout();
    navigate("/admin-login");
  }

  // Calculate statistics
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Get unique customers
  const uniqueCustomers = new Set(orders.map((order) => order.userId)).size;

  // Get ratings summary
  const ratedOrders = orders.filter((order) => order.rating);
  const avgRating =
    ratedOrders.length > 0
      ? (
          ratedOrders.reduce((sum, order) => sum + order.rating.stars, 0) /
          ratedOrders.length
        ).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-brand-paper selection:bg-brand-chili/10 selection:text-brand-chiliDark">
      {/* Header Admin */}
      <header className="bg-brand-dark text-brand-paper sticky top-0 z-30 shadow-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
              <span>🔐</span> Panel Pengelola
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-paper/50 mt-0.5">
              Administrator: {user.name}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-premium-primary text-xs py-2 px-4.5 rounded-xl transition-all"
          >
            Keluar Panel
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 animate-fade-in pb-24 md:pb-12">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 bg-white border border-brand-dark/5 rounded-2xl p-1.5 shadow-premium">
          {[
            { id: "overview", label: "📊 Ringkasan", icon: "📊" },
            { id: "orders", label: "📦 Daftar Pesanan", icon: "📦" },
            { id: "ratings", label: "⭐ Rating & Review", icon: "⭐" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-brand-chili text-white shadow-sm"
                  : "text-brand-dark/65 hover:bg-brand-paper/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <h2 className="font-display font-bold text-2xl text-brand-dark">Dashboard Overview</h2>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Total Pesanan",
                  value: totalOrders,
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-blue-400",
                  icon: "📦",
                },
                {
                  label: "Total Pendapatan",
                  value: formatRupiah(totalRevenue),
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-brand-herb",
                  icon: "💰",
                },
                {
                  label: "Rata-rata Pesanan",
                  value: formatRupiah(avgOrderValue),
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-purple-400",
                  icon: "📈",
                },
                {
                  label: "Pelanggan Unik",
                  value: uniqueCustomers,
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-brand-turmeric",
                  icon: "👥",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`${stat.color} ${stat.border} border rounded-2xl p-5 text-center flex flex-col items-center justify-center`}
                >
                  <p className="text-2xl mb-1.5">{stat.icon}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/45">{stat.label}</p>
                  <p className="text-xl font-bold font-mono text-brand-dark mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-6">
              <h3 className="font-display font-bold text-lg text-brand-dark mb-4">Sepuluh Pesanan Terkini</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-brand-paper/50 text-brand-dark/60 border-b border-brand-dark/5">
                      <th className="text-left py-3 px-4 font-semibold uppercase tracking-wider">No. Pesanan</th>
                      <th className="text-left py-3 px-4 font-semibold uppercase tracking-wider">Nama Pelanggan</th>
                      <th className="text-left py-3 px-4 font-semibold uppercase tracking-wider">Total Tagihan</th>
                      <th className="text-left py-3 px-4 font-semibold uppercase tracking-wider">Metode</th>
                      <th className="text-left py-3 px-4 font-semibold uppercase tracking-wider">Tanggal Transaksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 10).map((order) => (
                      <tr key={order.id} className="border-b border-brand-dark/5 hover:bg-brand-paper/10 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-brand-chili">{order.id}</td>
                        <td className="py-3 px-4 font-semibold text-brand-dark">{order.userName}</td>
                        <td className="py-3 px-4 font-mono font-bold text-brand-dark">{formatRupiah(order.totalPrice)}</td>
                        <td className="py-3 px-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/60 bg-brand-paper border border-brand-dark/5 px-2 py-0.5 rounded">
                            {order.paymentMethod === "transfer_bank" ? "Transfer" : order.paymentMethod === "cash" ? "Cash" : "E-Payment"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-brand-dark/50">
                          {new Date(order.timestamp).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <h2 className="font-display font-bold text-2xl text-brand-dark">Semua Daftar Pesanan ({totalOrders})</h2>

            <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-brand-paper/50 text-brand-dark/60 border-b border-brand-dark/5">
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">No. Pesanan</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Nama Pelanggan</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Alamat Email</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Jumlah Item</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Total Tagihan</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Metode</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Tanggal</th>
                      <th className="text-left py-3.5 px-4 font-semibold uppercase tracking-wider">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-brand-dark/5 hover:bg-brand-paper/10 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-brand-chili">
                          {order.id}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-brand-dark">{order.userName}</td>
                        <td className="py-3.5 px-4 text-brand-dark/50">{order.userEmail}</td>
                        <td className="py-3.5 px-4">
                          <span className="bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">
                            {order.items.length} item
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-brand-dark">{formatRupiah(order.totalPrice)}</td>
                        <td className="py-3.5 px-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/60 bg-brand-paper border border-brand-dark/5 px-2 py-0.5 rounded">
                            {order.paymentMethod === "transfer_bank" ? "Transfer" : order.paymentMethod === "cash" ? "Cash" : "E-Payment"}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-brand-dark/50">
                          {new Date(order.timestamp).toLocaleDateString("id-ID")}
                        </td>
                        <td className="py-3.5 px-4">
                          {order.rating ? (
                            <div className="flex items-center gap-1 bg-brand-turmeric/10 border border-brand-turmeric/20 text-brand-turmeric font-bold px-2 py-0.5 rounded w-fit text-[10px]">
                              <span>⭐</span>
                              <span>{order.rating.stars}/5</span>
                            </div>
                          ) : (
                            <span className="text-brand-dark/25">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Ratings Tab */}
        {activeTab === "ratings" && (
          <div className="space-y-6">
            <h2 className="font-display font-bold text-2xl text-brand-dark">
              Ulasan & Penilaian ({ratedOrders.length})
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              {[
                {
                  label: "Total Rating Diberikan",
                  value: ratedOrders.length,
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-brand-turmeric",
                  icon: "⭐",
                },
                {
                  label: "Rata-rata Penilaian",
                  value: avgRating + " / 5.0",
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-brand-herb",
                  icon: "📈",
                },
                {
                  label: "Persentase Rating",
                  value:
                    totalOrders > 0
                      ? Math.round((ratedOrders.length / totalOrders) * 100) + "%"
                      : "0%",
                  color: "bg-white border-brand-dark/5 shadow-card",
                  border: "border-l-4 border-l-blue-400",
                  icon: "📊",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`${stat.color} ${stat.border} border rounded-2xl p-5 text-center flex flex-col items-center justify-center`}
                >
                  <p className="text-2xl mb-1.5">{stat.icon}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/45">{stat.label}</p>
                  <p className="text-xl font-bold font-mono text-brand-dark mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {ratedOrders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-8 text-center text-brand-dark/40 text-xs">
                  Belum ada ulasan yang diberikan oleh pelanggan saat ini.
                </div>
              ) : (
                ratedOrders.map((order) => (
                  <div key={order.id} className="bg-white rounded-2xl border border-brand-dark/5 shadow-premium p-6 relative overflow-hidden text-left">
                    {/* Left yellow ochre rib */}
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-turmeric" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-display font-bold text-sm text-brand-dark">{order.userName}</p>
                          <span className="text-[10px] font-mono text-brand-chili bg-brand-chili/5 px-2 py-0.5 rounded">{order.id}</span>
                        </div>
                        <p className="text-[10px] text-brand-dark/45 font-medium">{order.userEmail}</p>
                        
                        <div className="mt-3 bg-brand-paper/30 border border-brand-dark/5 p-3 rounded-xl">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/45 mb-1.5">Menu Terbeli:</p>
                          <div className="text-xs text-brand-dark/70 space-y-1">
                            {order.items.map((item, idx) => (
                              <p key={idx} className="flex items-center gap-1.5">
                                <span className="text-brand-chili">•</span>
                                <span>{item.name}</span>
                                <span className="text-brand-dark/40 font-semibold">(x{item.quantity})</span>
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="sm:text-right flex items-center sm:flex-col justify-between sm:justify-center gap-2 sm:gap-1 mt-1">
                        <div className="flex items-center gap-1 text-sm text-brand-turmeric">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={
                                i < order.rating.stars ? "text-yellow-400" : "text-gray-200"
                              }
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <p className="text-[10px] text-brand-dark/40 font-bold uppercase">
                          {new Date(order.rating.ratedAt).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" })}
                        </p>
                      </div>
                    </div>

                    {order.rating.review && (
                      <div className="mt-4 pt-3 border-t border-brand-dark/5 text-xs text-brand-dark/70 italic leading-relaxed">
                        "{order.rating.review}"
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
