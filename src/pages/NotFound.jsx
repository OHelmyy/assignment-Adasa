import React from "react";
import { TfiFaceSad } from "react-icons/tfi";
import { GrArticle } from "react-icons/gr";
import { FaHome } from "react-icons/fa";

import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="relative isolate flex flex-col p-20 justify-around items-center min-h-[calc(100vh-5rem)] bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[60px_60px]">
      <div className="absolute top-1/8 left-1/2 -z-10 size-96 rounded-full bg-orange-400/15 blur-3xl" />
      <div className="absolute top-1/8 right-1/2 -z-10 size-96 rounded-full bg-neutral-400/10 blur-3xl" />

      <h1 className="text-9xl text-orange-400 font-extrabold font">404</h1>
      <TfiFaceSad className="size-30 text-orange-500 bg bg-orange-700/20 border border-orange-600 p-8 rounded-full" />
      <h2 className="text-white font-extrabold text-3xl">
        عفواً! الصفحة غير موجودة
      </h2>
      <p className="text-neutral-400 text-lg ">
        الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
        الصحيح.
      </p>
      <div className="flex items-center gap-4 text-white font-bold text-md">
        <Link
          to="/"
          className="flex gap-3 items-center bg-orange-600 px-8 py-4 rounded-4xl "
        >
          <FaHome />
          لذهاب للرئيسية
        </Link>
        <Link
          to="/blog"
          className="flex gap-3 items-center bg-transparent border border-neutral-800 px-8 py-4 rounded-4xl "
        >
          <GrArticle />
          تصفح المقالات
        </Link>
      </div>
    </div>
  );
}
