import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email tidak boleh kosong");
      return;
    }
    if (!name.trim()) {
      setError("Nama tidak boleh kosong");
      return;
    }
    if (!email.includes("@")) {
      setError("Format email tidak valid");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login(email, name);
      setLoading(false);
      navigate("/");
    }, 800);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-brand-paper selection:bg-brand-chili/10 selection:text-brand-chiliDark">
      <div className="w-full max-w-md animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-5xl mb-4 transition-transform hover:scale-110 duration-300">🍳</p>
          <h1 className="font-display font-bold text-4xl text-brand-dark tracking-tight mb-2">
            CariMakan<span className="text-brand-chili text-3xl font-sans font-bold">.</span>
          </h1>
          <p className="text-brand-dark/55 text-sm">
            Menyajikan cita rasa Nusantara hangat langsung ke hadapan Anda
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl border border-brand-dark/5 shadow-premium p-8 mb-6 relative overflow-hidden">
          {/* Subtle top color bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-chili/90" />
          
          <h2 className="font-display font-bold text-xl text-brand-dark mb-6">
            Selamat Datang Kembali
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark/65 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama lengkap Anda"
                className="w-full px-4 py-3 border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-chili/40 focus:ring-4 focus:ring-brand-chili/5 transition-all text-sm text-brand-dark placeholder:text-brand-dark/30"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark/65 mb-2">
                Alamat Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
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
              className="w-full btn-premium-primary py-3.5 rounded-xl transition-all font-semibold mt-4 text-sm disabled:opacity-60 disabled:pointer-events-none"
            >
              {loading ? "Menghubungkan ke Dapur..." : "Masuk ke Dapur"}
            </button>
          </form>
        </div>

        {/* Admin Link */}
        <div className="text-center pt-2">
          <p className="text-xs text-brand-dark/45 mb-2">Mengelola menu?</p>
          <button
            onClick={() => navigate("/admin-login")}
            className="text-brand-chili hover:text-brand-chiliDark font-semibold transition-colors text-xs tracking-wide bg-white/60 hover:bg-white border border-brand-dark/5 px-4 py-2 rounded-xl shadow-card"
          >
            🔐 Panel Administrasi
          </button>
        </div>
      </div>
    </main>
  );
}
