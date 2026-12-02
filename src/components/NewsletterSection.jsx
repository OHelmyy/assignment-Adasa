import { FiMail } from "react-icons/fi";
import { posts } from "../data/posts.jsx";

const authors = [
  ...new Map(posts.map((post) => [post.author.name, post.author])).values(),
].slice(0, 3);

export default function NewsletterSection() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 py-20 text-white">
      <div className="absolute top-0 left-1/2 -z-10 h-48 w-150 -translate-x-1/2 rounded-full bg-orange-600/20 blur-3xl" />

      <div className="page-container">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-neutral-900 px-6 py-16 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-linear-to-br from-orange-500 to-orange-600 text-3xl shadow-lg shadow-orange-600/30">
            <FiMail />
          </span>

          <h2 className="my-6 text-3xl font-extrabold md:text-5xl">
            اشترك في{" "}
            <span className="bg-linear-to-l from-amber-400 to-orange-500 bg-clip-text text-transparent">
              نشرتنا الإخبارية
            </span>
          </h2>
          <p className="text-lg text-neutral-400">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
            الإلكتروني
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-10 flex max-w-xl gap-3 "
          >
            <input
              type="email"
              required
              placeholder="أدخل بريدك الإلكتروني"
              aria-label="البريد الإلكتروني"
              className="flex-1 rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500"
            />
            <button
              type="submit"
              className="rounded-2xl bg-linear-to-l from-orange-500 to-orange-600 px-8 py-4 font-bold"
            >
              اشترك الآن
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-500">
            <div className="flex">
              {authors.map((author, index) => (
                <img
                  key={author.name}
                  src={author.avatar}
                  alt={author.name}
                  className={`size-8 rounded-full border-2 border-neutral-900 object-cover ${index > 0 ? "-ms-3" : ""}`}
                />
              ))}
            </div>
            <span>
              انضم لـ{" "}
              <span dir="ltr" className="font-bold text-white">
                +10,000
              </span>{" "}
              مصور
            </span>
            <span>•</span>
            <span>بدون إزعاج</span>
            <span>•</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </div>
    </section>
  );
}
