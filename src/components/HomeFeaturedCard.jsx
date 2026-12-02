import React from "react";

import { Link } from "react-router-dom";
import { FiClock, FiArrowLeft } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

export default function HomeFeaturedCard({ post }) {
  const date = new Date(post.date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.id}`}
      className="group grid overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 text-white transition-colors duration-300 hover:border-orange-500/40 lg:grid-cols-2"
    >
      <div className="relative min-h-64 overflow-hidden lg:min-h-100">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 "
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute start-4 top-4 flex items-center gap-1.5 rounded-full bg-linear-to-l from-orange-500 to-amber-500 px-3 py-1 text-sm font-bold">
          <FaStar /> مميز
        </span>
      </div>

      <div className="flex flex-col p-6 lg:p-10">
        <div className="mb-4 flex items-center gap-4 text-sm">
          <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-bold text-orange-500">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 text-neutral-500">
            <FiClock /> {post.readTime}
          </span>
        </div>

        <h2 className="mb-4 text-2xl font-extrabold transition-colors duration-300 group-hover:text-orange-500 lg:text-3xl">
          {post.title}
        </h2>
        <p className="mb-8 leading-8 text-neutral-400">{post.excerpt}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="size-16 rounded-full object-cover ring-2 ring-white/10"
              />
              <span className="absolute bottom-0 end-0 size-5 rounded-full border-2 border-neutral-900 bg-orange-500" />
            </div>
            <div>
              <p className="font-bold">{post.author.name}</p>
              <p className="text-xs text-neutral-500">{date}</p>
            </div>
          </div>
          <span className="flex items-center gap-2 font-bold text-orange-500 transition-all duration-300 group-hover:gap-4">
            اقرأ المقال <FiArrowLeft />
          </span>
        </div>
      </div>
    </Link>
  );
}
