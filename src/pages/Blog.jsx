import React, { useState } from "react";
import BlogToolbar from "../components/BlogToolbar.jsx";
import { posts, categories } from "../data/posts.jsx";
import BlogCard from "../components/BlogCard.jsx";

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [view, setView] = useState("grid");

  const term = search.trim().toLowerCase();

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(term) &&
      (category === "all" || post.category === category),
  );
  return (
    <>
      <section className="container mx-auto px-5 max-w-7xl">
        <BlogToolbar
          search={search}
          category={category}
          setSearch={setSearch}
          setCategory={setCategory}
          categories={categories}
        />

        <div className="my-6 flex gap-2">
          <button
            type="button"
            onClick={() => setView("grid")}
            className={view === "grid" ? "text-orange-500" : "text-neutral-500"}
          >
            شبكة
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            className={view === "list" ? "text-orange-500" : "text-neutral-500"}
          >
            قائمة
          </button>
        </div>

        {filteredPosts.length === 0 ? (
          <p>لا توجد نتائج</p>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-6"
            }
          >
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} view={view} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
