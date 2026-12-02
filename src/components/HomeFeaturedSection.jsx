import { Link } from "react-router-dom";
import { FiChevronLeft } from "react-icons/fi";
import HomeFeaturedCard from "./HomeFeaturedCard.jsx";
import { posts } from "../data/posts.jsx";

export default function FeaturedSection() {
  const featuredPosts = posts.filter((post) => post.featured);

  return (
    <section className="bg-neutral-950 py-20 text-white">
      <div className="page-container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm font-bold text-orange-500">
              مميز
              <span className="size-2.5 rounded-full bg-orange-500" />
              <span className="size-1.5 rounded-full bg-orange-500/60" />
            </span>
            <h2 className="my-5 text-4xl font-extrabold md:text-6xl">
              مقالات مختارة
            </h2>
            <p className="text-lg text-neutral-400">
              محتوى منتقى لبدء رحلة تعلمك
            </p>
          </div>

          <Link
            to="/blog"
            className="flex items-center gap-2 rounded-xl bg-linear-to-l from-orange-500 to-orange-600 px-6 py-3 font-bold"
          >
            عرض الكل <FiChevronLeft />
          </Link>
        </div>

        <div className="flex flex-col gap-10">
          {featuredPosts.map((post) => (
            <HomeFeaturedCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
