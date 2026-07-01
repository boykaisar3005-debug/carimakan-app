import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { user, logout } = useUser();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  function handleLogout() {
    logout();
    setShowMenu(false);
    navigate("/login");
  }

  return (
    <header className="glass-header sticky top-0 z-30 transition-all duration-250">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl transition-transform group-hover:scale-110 duration-300">🍳</span>
          <span className="font-display font-bold text-2xl text-brand-dark tracking-tight flex items-center">
            CariMakan
            <span className="text-brand-chili ml-0.5 font-sans font-bold">.</span>
          </span>
        </Link>

        {/* Cart and User Menu */}
        {user && (
          <div className="flex items-center gap-3">
            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-brand-dark/5 hover:border-brand-chili/25 hover:shadow-premium transition-all duration-200 text-xl"
              title="Keranjang Belanja"
            >
              <span>🛒</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-chili text-white text-[10px] font-bold min-w-5 h-5 flex items-center justify-center rounded-full px-1.5 shadow-md border-2 border-brand-paper animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-brand-dark/5 hover:border-brand-chili/25 hover:shadow-premium transition-all duration-200"
              >
                <span className="text-lg">👤</span>
                <span className="text-sm font-semibold text-brand-dark hidden sm:inline">
                  {user.name.split(" ")[0]}
                </span>
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2.5 w-52 bg-white border border-brand-dark/5 rounded-2xl shadow-premium p-1.5 z-40 animate-scale-up">
                  <div className="px-4 py-3 border-b border-brand-dark/5 bg-brand-paper/40 rounded-xl mb-1.5 text-left">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark/40 mb-1">Pelanggan</p>
                    <p className="text-sm font-bold text-brand-dark truncate">{user.name}</p>
                    <p className="text-xs text-brand-dark/50 truncate mt-0.5">{user.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-brand-chili/5 rounded-xl transition-colors text-brand-chili hover:text-brand-chiliDark font-semibold flex items-center gap-2"
                  >
                    <span>🚪</span> Keluar
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
