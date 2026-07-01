export default function Footer() {
  // Ganti nomor WhatsApp di sini dengan nomor asli Anda
  const whatsappNumber = "6289601566703"; // Format: 62 + nomor tanpa 0
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="bg-brand-darker text-brand-paper/60 border-t border-brand-dark/20 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-8 text-sm">
        <div className="space-y-3">
          <p className="font-display text-2xl font-bold text-brand-paper">🍳 CariMakan</p>
          <p className="leading-relaxed">
            Dapur rumahan hangat yang menyajikan menu Nusantara dengan resep warisan dan
            bahan pilihan terbaik, diracik dengan cinta langsung ke meja santap Anda.
          </p>
        </div>
        <div className="space-y-3">
          <p className="font-display font-semibold text-brand-paper text-lg">Jam Operasional</p>
          <p className="leading-relaxed">
            Setiap hari, <br />
            <span className="font-semibold text-brand-paper">09.00 — 21.00 WIB</span>
          </p>
        </div>
        <div className="space-y-3">
          <p className="font-display font-semibold text-brand-paper text-lg">Hubungi Kami</p>
          <div className="space-y-2">
            <p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-turmeric hover:text-brand-paper transition-colors font-medium"
              >
                <span>📱</span> WhatsApp Chat
              </a>
            </p>
            <p className="leading-relaxed text-brand-paper/50">
              Alamat: <br />
              Jl. St. Badarudin 2, Susunan Baru
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-brand-paper/5 text-center text-xs text-brand-paper/40 py-6">
        &copy; {new Date().getFullYear()} CariMakan. Dikurasi dengan rasa hangat dan cinta.
      </div>
    </footer>
  );
}
