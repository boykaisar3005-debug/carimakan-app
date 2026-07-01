import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

export default function BottomNav() {
  const location = useLocation();
  const { totalItems } = useCart();
  const { user } = useUser();

  const navItems = [
    { path: "/", label: "Menu", icon: "🏠", id: "home" },
    { path: "/orders", label: "Pesanan", icon: "📜", id: "orders" },
    { path: "/cart", label: "Keranjang", icon: "🛒", id: "cart" },
    { path: "/profile", label: "Profil", icon: "👤", id: "profile" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-lg border border-brand-dark/5 shadow-premium rounded-2xl md:hidden z-20 max-w-lg mx-auto">
      <div className="flex items-center justify-around py-1">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full py-2.5 transition-all duration-200 relative ${
                active
                  ? "text-brand-chili scale-105 font-semibold"
                  : "text-brand-dark/50 hover:text-brand-dark"
              }`}
            >
              <span className="text-xl mb-0.5">{item.icon}</span>
              <span className="text-[10px] tracking-wide font-medium">{item.label}</span>

              {/* Active Dot indicator */}
              {active && (
                <span className="w-1.5 h-1.5 rounded-full bg-brand-chili absolute bottom-1 left-1/2 -translate-x-1/2 animate-fade-in" />
              )}

              {/* Cart badge */}
              {item.id === "cart" && totalItems > 0 && (
                <span className="absolute top-1 right-3 bg-brand-chili text-white text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {totalItems}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
