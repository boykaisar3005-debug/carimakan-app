import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Admin credentials dari environment variables
  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@carimakan.com";
  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Email dan password harus diisi");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      console.log("Login attempt:", { email, password });
      console.log("Expected:", { ADMIN_EMAIL, ADMIN_PASSWORD });

      if (email.trim() === ADMIN_EMAIL && password.trim() === ADMIN_PASSWORD) {
        const adminUser = {
          id: "admin-" + Math.random().toString(36).substr(2, 9),
          email,
          name: "Administrator",
          role: "admin",
          loginTime: new Date().toISOString(),
        };
        console.log("Admin user created:", adminUser);
        localStorage.setItem("user", JSON.stringify(adminUser));
        // Update UserContext state directly
        setUser(adminUser);
        navigate("/admin");
      } else {
        console.log("Login failed - credentials don't match");
        setError("Email atau password salah");
        setPassword("");
      }
      setLoading(false);
    }, 800);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-brand-paper selection:bg-brand-chili/10 selection:text-brand-chiliDark">
      <div className="w-full max-w-md animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-5xl mb-4 transition-transform hover:scale-110 duration-300">⚙️</p>
          <h1 className="font-display font-bold text-3xl text-brand-dark tracking-tight mb-2">
            Panel Pengelola
          </h1>
          <p className="text-brand-dark/55 text-sm">
            Halaman pengaturan menu & operasional CariMakan
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl border border-brand-dark/5 shadow-premium p-8 mb-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-dark" />
          
          <h2 className="font-display font-bold text-lg text-brand-dark mb-6 flex items-center gap-2">
            🔐 Masuk Otentikasi
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark/65 mb-2">
                Email Administrator
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@carimakan.com"
                className="w-full px-4 py-3 border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-chili/40 focus:ring-4 focus:ring-brand-chili/5 transition-all text-sm text-brand-dark placeholder:text-brand-dark/30"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark/65 mb-2">
                Kata Sandi
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-chili/40 focus:ring-4 focus:ring-brand-chili/5 transition-all text-sm text-brand-dark placeholder:text-brand-dark/30"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 flex items-start gap-2.5">
                <span className="text-red-500 text-sm mt-0.5">⚠️</span>
                <p className="text-xs font-semibold text-red-800 leading-normal">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-dark hover:bg-brand-darker text-white py-3.5 rounded-xl transition-all font-semibold mt-4 text-sm disabled:opacity-60 disabled:pointer-events-none shadow-premium hover:shadow-lg"
            >
              {loading ? "Membuka Panel..." : "Masuk ke Panel Pengelola"}
            </button>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center pt-2">
          <button
            onClick={() => navigate("/login")}
            className="text-brand-dark/65 hover:text-brand-chili font-semibold transition-colors text-xs tracking-wide bg-white/60 hover:bg-white border border-brand-dark/5 px-4 py-2 rounded-xl shadow-card"
          >
            ← Kembali ke Menu Pelanggan
          </button>
        </div>
      </div>
    </main>
  );
}
