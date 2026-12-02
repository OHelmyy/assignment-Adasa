import React from "react";
import { FiSearch } from "react-icons/fi";

export default function BlogToolbar({
  search,
  category,
  setSearch,
  setCategory,
  categories,
}) {
  const options = [
    { value: "all", label: "جميع المقالات" },
    ...categories.map((cat) => ({ value: cat.name, label: cat.name })),
  ];
  return (
    <>
      <div className="sticky top-19 z-40  py-5 text-neutral-400 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="page-container flex justify-between">
          <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-neutral-900 px-4 focus-within:border-orange-500 lg:w-80">
            <input
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-neutral-500"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث في المقالات..."
            />
            <FiSearch className="shrink-0 text-xl text-neutral-500" />
          </label>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setCategory(option.value)}
                aria-pressed={category === option.value}
                className={`rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${
                  category === option.value
                    ? "border-transparent bg-linear-to-l from-orange-500 to-orange-600 text-white"
                    : "border-white/10 bg-neutral-900 text-neutral-400 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
