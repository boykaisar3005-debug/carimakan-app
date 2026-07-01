export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cari menu masakan rumahan favoritmu..."
        className="w-full rounded-2xl border border-brand-dark/10 bg-white pl-12 pr-4 py-3.5 text-brand-dark placeholder:text-brand-dark/35 shadow-premium focus:outline-none focus:border-brand-chili/30 focus:ring-4 focus:ring-brand-chili/5 transition-all duration-300"
      />
      <span
        aria-hidden="true"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-brand-dark/40"
      >
        🔍
      </span>
    </div>
  );
}
