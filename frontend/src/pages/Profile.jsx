import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useOrder } from "../context/OrderContext";

export default function Profile() {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const { getUserOrders } = useOrder();

  const userOrders = getUserOrders(user.id);
  const totalSpent = userOrders.reduce((sum, order) => sum + order.totalPrice, 0);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 animate-fade-in pb-24 md:pb-12">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl border border-brand-dark/5 shadow-premium p-8 mb-6 text-center relative overflow-hidden">
        {/* Top brand line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-chili" />
        
        <div className="w-20 h-20 bg-brand-paper rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-sm border border-brand-dark/5">
          👤
        </div>
        <h1 className="font-display font-bold text-2xl text-brand-dark mb-1">{user.name}</h1>
        <p className="text-xs text-brand-dark/50 mb-4">{user.email}</p>
        <p className="text-[10px] text-brand-dark/40 font-bold uppercase tracking-wider">
          Member Sejak: {new Date(user.loginTime).toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-5 text-center shadow-card hover:shadow-premium transition-all duration-300">
          <div className="text-3xl font-display font-bold text-brand-chili mb-1">
            {userOrders.length}
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/45">Total Pesanan</p>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-5 text-center shadow-card hover:shadow-premium transition-all duration-300">
          <div className="text-3xl font-display font-bold text-brand-chili mb-1">
            Rp {(totalSpent / 1000).toFixed(0)}rb
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/45">Total Belanja</p>
        </div>
      </div>

      {/* Menu Options */}
      <div className="bg-white rounded-2xl border border-brand-dark/5 overflow-hidden divide-y divide-brand-dark/5 shadow-card">
        <Link
          to="/orders"
          className="flex items-center justify-between p-4.5 hover:bg-brand-paper/20 transition-all duration-200"
        >
          <span className="flex items-center gap-3">
            <span className="text-xl">📜</span>
            <span className="text-sm font-semibold text-brand-dark">Riwayat Pesanan</span>
          </span>
          <span className="text-brand-dark/30 font-display text-lg">›</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-4.5 hover:bg-red-50/50 transition-all duration-200 text-left text-brand-chili font-semibold"
        >
          <span className="flex items-center gap-3">
            <span className="text-xl">🚪</span>
            <span className="text-sm font-semibold">Keluar Akun</span>
          </span>
          <span className="text-brand-dark/30 font-display text-lg">›</span>
        </button>
      </div>
    </main>
  );
}
