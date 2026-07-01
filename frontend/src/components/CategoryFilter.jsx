export default function CategoryFilter({ categories, active, onSelect }) {
  const allCategories = ["Semua", ...categories];

  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
      {allCategories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`whitespace-nowrap px-4.5 py-2.5 rounded-xl text-xs font-semibold border tracking-wide transition-all duration-200 active:scale-95 ${
              isActive
                ? "bg-brand-chili text-white border-brand-chili shadow-premium hover:bg-brand-chiliDark"
                : "bg-white text-brand-dark/70 border-brand-dark/5 shadow-card hover:border-brand-chili/20 hover:text-brand-chili"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
