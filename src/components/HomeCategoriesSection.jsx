import { Link } from "react-router-dom";
import { FaSun, FaUser, FaMountain, FaSliders, FaGear } from "react-icons/fa6";
import { categories } from "../data/posts.jsx";

const icons = {
  إضاءة: FaSun,
  بورتريه: FaUser,
  "مناظر طبيعية": FaMountain,
  تقنيات: FaSliders,
  معدات: FaGear,
};

export default function HomeCategoriesSection() {
  return (
    <section className="bg-[#111] py-20 text-white">
      <div className="page-container">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm font-bold text-orange-500">
            التصنيفات
            <span className="size-2.5 rounded-full bg-orange-500" />
            <span className="size-1.5 rounded-full bg-orange-500/60" />
          </span>
          <h2 className="my-5 text-4xl font-extrabold md:text-6xl">
            استكشف حسب الموضوع
          </h2>
          <p className="text-lg text-neutral-400">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = icons[category.name] ?? FaGear;
            return (
              <Link
                key={category.name}
                to={`/blog?category=${encodeURIComponent(category.name)}`}
                className="rounded-2xl border border-white/10 bg-neutral-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40"
              >
                <span className="grid size-12 place-items-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-xl text-orange-500">
                  <Icon />
                </span>
                <h3 className="mt-5 font-bold">{category.name}</h3>
                <p className="mt-1 text-sm text-neutral-500">
                  {category.count} مقالة
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
