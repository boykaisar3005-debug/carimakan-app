export function LoadingSpinner({ label = "Sedang meracik menu di dapur..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-brand-dark/60 animate-fade-in">
      <div className="relative mb-5 flex items-center justify-center">
        {/* Outer glowing ring */}
        <div className="w-12 h-12 border-4 border-brand-chili/10 border-t-brand-chili rounded-full animate-spin" />
        {/* Cozy central icon */}
        <span className="absolute text-lg animate-pulse">🍳</span>
      </div>
      <p className="font-display font-medium text-brand-dark/70 text-base">{label}</p>
      <p className="text-xs text-brand-dark/40 mt-1">Sesaat lagi hidangan siap ditampilkan</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-6 max-w-md mx-auto animate-fade-in bg-white rounded-2xl shadow-premium border border-brand-dark/5 my-6">
      <p className="text-4xl mb-4">🍯</p>
      <p className="font-display font-bold text-lg text-brand-dark mb-1">Ada Kendala di Dapur</p>
      <p className="text-xs text-brand-dark/60 mb-6 leading-relaxed">
        {message || "Kami tidak berhasil memuat data masakan saat ini. Silakan coba kembali."}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-premium-primary px-6 py-2.5 rounded-xl text-xs font-semibold"
        >
          Coba Hubungkan Kembali
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message = "Menu masakan tidak ditemukan." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-6 max-w-sm mx-auto text-brand-dark/50 animate-fade-in">
      <p className="text-5xl mb-4">🍽️</p>
      <p className="font-display font-bold text-lg text-brand-dark/80 mb-1">Piring Masih Kosong</p>
      <p className="text-xs text-brand-dark/50 leading-relaxed">{message}</p>
    </div>
  );
}
