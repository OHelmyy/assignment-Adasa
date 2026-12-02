import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import BlogCard from "./BlogCard.jsx";
import { posts } from "../data/posts.jsx";

export default function HomeLatestSection() {
  const latestPosts = posts
    .filter((post) => !post.featured)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 py-20 text-white">
      <div className="absolute top-0 left-0 -z-10 size-96 rounded-full bg-orange-600/10 blur-3xl" />

      <div className="page-container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm font-bold text-orange-500">
              الأحدث
              <span className="size-2.5 rounded-full bg-orange-500" />
              <span className="size-1.5 rounded-full bg-orange-500/60" />
            </span>
            <h2 className="my-5 text-4xl font-extrabold md:text-6xl">
              أحدث المقالات
            </h2>
            <p className="text-lg text-neutral-400">
              محتوى جديد طازج من المطبعة
            </p>
          </div>

          <Link
            to="/blog"
            className="flex items-center gap-2 font-bold text-orange-500 transition-all duration-300 hover:gap-4"
          >
            <FiArrowLeft />
            عرض جميع المقالات
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.id} post={post} view="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}
