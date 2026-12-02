import { Link } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

export default function BlogCard({ post, view }) {
  const isGrid = view === "grid";
  const date = new Date(post.date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.id}`}
      className={`group flex overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 text-white transition duration-300 ${
        isGrid ? "flex-col hover:-translate-y-1" : "flex-col md:flex-row"
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${
          isGrid ? "h-52" : "h-52 md:h-auto md:w-80"
        }`}
      >
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {isGrid && (
          <span className="absolute start-4 top-4 rounded-full bg-neutral-900/90 px-3 py-1 text-sm font-bold">
            {post.category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-neutral-500">
          {!isGrid && (
            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-bold text-orange-500">
              {post.category}
            </span>
          )}
          <span>{post.readTime}</span>
          {isGrid && <span>•</span>}
          <span>{date}</span>
        </div>

        <h2 className="mb-3 text-xl font-extrabold transition-colors group-hover:text-orange-500">
          {post.title}
        </h2>
        <p className="mb-5 leading-7 text-neutral-400">{post.excerpt}</p>

        <div
          className={`mt-auto flex items-center justify-between gap-4 ${
            isGrid ? "border-t border-white/10 pt-5" : ""
          }`}
        >
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="size-10 rounded-full object-cover ring-2 ring-white/10"
            />
            <div>
              <p className="font-bold">{post.author.name}</p>
              <p className="text-xs text-neutral-500">{post.author.role}</p>
            </div>
          </div>

          {isGrid ? (
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-orange-500/30 bg-orange-500/10 text-xl text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
              <IoIosArrowBack />
            </span>
          ) : (
            <span className="shrink-0 font-bold text-orange-500">
              اقرأ المقال ←
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
