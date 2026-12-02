import { Link } from "react-router-dom";
import { FiArrowLeft, FiInfo } from "react-icons/fi";
import { FaNewspaper, FaUsers, FaFolderOpen, FaPenNib } from "react-icons/fa";

export default function HomeHero() {
  const stats = [
    { Icon: FaNewspaper, value: "+50", label: "مقالة" },
    { Icon: FaUsers, value: "+10ألف", label: "قارئ" },
    { Icon: FaFolderOpen, value: "4", label: "تصنيفات" },
    { Icon: FaPenNib, value: "6", label: "كاتب" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 py-16 text-center text-white">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[60px_60px]" />

      <div className="absolute top-0 left-0 -z-10 size-100 rounded-full bg-orange-700/10 blur-3xl" />
      <div className="absolute right-0 bottom-0 -z-10 size-100 rounded-full bg-amber-900/5 blur-3xl" />

      <div className="page-container">
        <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-bold">
          <span className="size-2 rounded-full bg-orange-500" />
          مرحباً بك في عدسة
        </span>

        <h1 className="mx-auto my-8 max-w-3xl text-5xl leading-tight font-extrabold md:text-7xl md:leading-snug">
          اكتشف <span className="text-amber-500">فن</span> التصوير الفوتوغرافي
        </h1>

        <p className="mx-auto max-w-2xl text-xl leading-9 text-neutral-400">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/blog"
            className="flex items-center gap-3 rounded-full bg-linear-to-l from-orange-500 to-orange-600 px-8 py-4 font-bold"
          >
            <FiArrowLeft />
            استكشف المقالات
          </Link>
          <Link
            to="/about"
            className="flex items-center gap-2 rounded-full border border-white/10 px-8 py-4 font-bold hover:bg-white/5"
          >
            <FiInfo />
            اعرف المزيد
          </Link>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          {stats.map(({ Icon, value, label }) => (
            <div
              key={label}
              className="w-40 rounded-3xl border border-white/10 bg-neutral-900 px-4 py-6 hover:scale-105"
            >
              <Icon className="mx-auto mb-3 text-xl text-orange-500" />
              <p className="text-3xl font-extrabold text-amber-500">{value}</p>
              <p className="mt-1 text-sm text-neutral-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
