export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const numbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center">
      <div className="mt-10 flex justify-center gap-2">
        {numbers.map((number) => (
          <button
            key={number}
            type="button"
            onClick={() => setPage(number)}
            className={`size-10 rounded-xl border font-bold transition-colors ${
              page === number
                ? "border-transparent bg-orange-500 text-white"
                : "border-white/10 bg-neutral-900 text-neutral-400 hover:text-white"
            }`}
          >
            {number}
          </button>
        ))}
      </div>
      <span className="mt-3 text-neutral-600">
        صفحة {page} من {totalPages}
      </span>
    </div>
  );
}
