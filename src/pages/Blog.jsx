import React, { useState } from "react";
import BlogToolbar from "../components/BlogToolbar.jsx";
import { posts, categories } from "../data/posts.jsx";
import BlogCard from "../components/BlogCard.jsx";
import BlogHero from "../components/BlogHero.jsx";
import Pagination from "../components/Pagination.jsx";
import { CiGrid41 } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";

import { useSearchParams } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { TfiFaceSad } from "react-icons/tfi";
import { RiLoopLeftFill } from "react-icons/ri";

export default function Blog() {
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") ?? "all";

  const setCategory = (value) => {
    setSearchParams(value === "all" ? {} : { category: value });
  };

  const [view, setView] = useState("grid");

  const [page, setPage] = useState(1);

  const term = search.trim().toLowerCase();

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(term) &&
      (category === "all" || post.category === category),
  );

  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const start = (page - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(start, start + postsPerPage);
  const hasFilters = search !== "" || category !== "all";

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value) => {
    setCategory(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setPage(1);
  };
  return (
    <>
      <BlogHero />
      <BlogToolbar
        search={search}
        category={category}
        categories={categories}
        setSearch={handleSearch}
        setCategory={handleCategory}
      />
      <div className="container mx-auto px-5 py-10 max-w-7xl">
        <div className="flex justify-between items-center">
          <p className="text-neutral-600">
            عرض <span className="text-white">{filteredPosts.length}</span>{" "}
            مقالات
            {category !== "all" && (
              <>
                {" "}
                في <span className="font-bold text-orange-500">{category}</span>
              </>
            )}
          </p>

          <div className="flex items-center gap-4">
            <div className="my-6 flex bg-neutral-800 p-1 rounded-xl border border-neutral-600">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="عرض شبكي"
                className={`text-xl font-extrabold p-2 rounded-md ${
                  view === "grid"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-500"
                }`}
              >
                <CiGrid41 />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="عرض قائمة"
                className={`text-xl font-extrabold p-2 rounded-md ${
                  view === "list"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-500"
                }`}
              >
                <GiHamburgerMenu />
              </button>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm text-neutral-500 hover:text-white"
              >
                <FiX />
                مسح الفلاتر
              </button>
            )}
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="flex flex-col justify-around items-center gap-8 text-white py-20">
            <TfiFaceSad className="size-20 text-neutral-700" />
            <h3 className="text-2xl font-extrabold ">لا توجد مقالات</h3>
            <p className="text-neutral-600">
              حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
            </p>
            <button
              onClick={clearFilters}
              className="font-bold flex items-center justify-between gap-3 rounded-full bg-linear-to-l from-orange-500 to-orange-600 px-8 py-4.5"
            >
              {" "}
              <RiLoopLeftFill />
              إعادة تعيين الفلاتر
            </button>
          </div>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-6"
            }
          >
            {currentPosts.map((post) => (
              <BlogCard key={post.id} post={post} view={view} />
            ))}
          </div>
        )}
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      </div>
    </>
  );
}
