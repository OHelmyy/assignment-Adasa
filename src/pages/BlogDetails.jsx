import { Link, useParams } from "react-router-dom";
import {
  FiHome,
  FiChevronLeft,
  FiCalendar,
  FiClock,
  FiList,
  FiCamera,
  FiMail,
  FiLink,
} from "react-icons/fi";
import {
  FaTags,
  FaShareNodes,
  FaXTwitter,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
import { posts } from "../data/posts.jsx";
import NotFound from "./NotFound.jsx";

export default function BlogDetails() {
  const { id } = useParams();
  const post = posts.find((p) => String(p.id) === id);

  const iconBox =
    "grid size-10 shrink-0 place-items-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500";

  if (!post) return <NotFound />;

  const date = new Date(post.date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const { intro, sections } = parseContent(post.content);
  const shortDate = new Date(post.date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
  });

  function parseContent(content) {
    const intro = [];
    const sections = [];

    content.split("\n\n").forEach((block) => {
      if (block.startsWith("## ")) {
        sections.push({
          id: `section-${sections.length + 1}`,
          title: block.slice(3),
          paragraphs: [],
        });
      } else if (sections.length === 0) {
        intro.push(block);
      } else {
        sections[sections.length - 1].paragraphs.push(block);
      }
    });

    return { intro, sections };
  }

  return (
    <article className="bg-neutral-950 text-white">
      <section className="relative isolate flex min-h-135 items-end overflow-hidden pt-8 pb-12">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/20 via-black/50 to-neutral-950" />

        <div className="page-container w-full ">
          <nav
            aria-label="مسار التنقل"
            className="mb-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-neutral-900/40 px-4 py-2 text-sm backdrop-blur"
          >
            <Link
              to="/"
              aria-label="Home"
              className="text-lg hover:text-orange-500"
            >
              <FiHome />
            </Link>
            <FiChevronLeft className="text-neutral-500" />
            <Link to="/blog" className="text-neutral-300 hover:text-white">
              المدونة
            </Link>
            <FiChevronLeft className="text-neutral-500" />
            <span className="text-orange-500">{post.category}</span>
          </nav>

          <div className="mb-5 ms-8 flex flex-wrap items-center gap-4 text-sm text-neutral-300">
            <span className="rounded-full bg-orange-500 px-4 py-2 font-bold text-white">
              {post.category}
            </span>
            <span className="flex items-center gap-2">
              <FiCalendar /> {date}
            </span>
            <span className="flex items-center gap-2">
              <FiClock /> {post.readTime}
            </span>
          </div>

          <h1 className="mb-8 ms-8 max-w-3xl text-4xl leading-tight font-extrabold md:text-6xl md:leading-snug">
            {post.title}
          </h1>

          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-neutral-900/80 p-3 pe-5 ms-8 backdrop-blur">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="size-12 rounded-full object-cover ring-2 ring-orange-500"
            />
            <div>
              <p className="font-bold">{post.author.name}</p>
              <p className="text-sm text-neutral-400">{post.author.role}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="page-container py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start">
          <div>
            <blockquote className="mb-10 rounded-2xl border border-orange-500/20 bg-linear-to-l from-orange-500/10 to-transparent p-6 text-lg text-neutral-200 italic">
              "{post.excerpt}"
            </blockquote>

            {intro.map((text) => (
              <p key={text} className="mb-12 leading-9 text-neutral-300">
                {text}
              </p>
            ))}

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="mb-12 scroll-mt-28"
              >
                <h2 className="mb-5 flex items-center gap-4 text-3xl font-extrabold">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-xl text-orange-500">
                    <FiCamera className="text-3xl" />
                  </span>
                  {section.title}
                </h2>
                {section.paragraphs.map((text) => (
                  <p key={text} className="mb-4 leading-9 text-neutral-300">
                    {text}
                  </p>
                ))}
              </section>
            ))}

            <div className="space-y-6">
              {post.tags?.length > 0 && (
                <div className="rounded-3xl border border-white/10 bg-neutral-900 p-6">
                  <h3 className="mb-5 flex items-center gap-3 font-bold">
                    <span className={iconBox}>
                      <FaTags />
                    </span>
                    الوسوم
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-neutral-800 px-4 py-2 text-sm text-neutral-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-neutral-900 p-6">
                <h3 className="flex items-center gap-3 font-bold">
                  <span className={iconBox}>
                    <FaShareNodes />
                  </span>
                  شارك المقال
                </h3>

                <div className="flex gap-3">
                  {[FaXTwitter, FaLinkedinIn, FaWhatsapp, FiLink].map(
                    (Icon, index) => (
                      <button
                        key={index}
                        type="button"
                        className="grid size-11 place-items-center rounded-xl border border-white/10 bg-neutral-800 text-lg text-neutral-400 transition-colors hover:border-orange-500/40 hover:text-orange-500"
                      >
                        <Icon />
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 rounded-3xl border border-white/10 bg-neutral-900 p-6 sm:flex-row sm:items-center">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="size-24 shrink-0 rounded-2xl border-4 border-orange-500/30 object-cover"
                />
                <div>
                  <p className="text-xs font-bold text-orange-500">
                    كاتب المقال
                  </p>
                  <p className="my-1 text-2xl font-extrabold">
                    {post.author.name}
                  </p>
                  <p className="mb-3 text-sm text-neutral-500">
                    {post.author.role}
                  </p>
                  <p className="text-sm text-neutral-400">
                    مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير
                    الفوتوغرافي.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl border border-white/10 bg-neutral-900 p-6">
              <h3 className="mb-6 flex items-center gap-3 font-bold">
                <span className="grid size-10 place-items-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500">
                  <FiList />
                </span>
                محتويات المقال
              </h3>
              <ol className="space-y-4">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-center gap-3 text-sm text-neutral-400 hover:text-white"
                    >
                      <span className="grid size-7 place-items-center rounded-lg bg-neutral-800 text-xs">
                        {index + 1}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-neutral-900 p-6">
              <div className="rounded-2xl bg-neutral-950 p-4 text-center">
                <FiClock className="mx-auto mb-2 text-xl text-orange-500" />
                <p className="font-bold">{post.readTime}</p>
                <p className="mt-1 text-xs text-neutral-500">وقت القراءة</p>
              </div>
              <div className="rounded-2xl bg-neutral-950 p-4 text-center">
                <FiCalendar className="mx-auto mb-2 text-xl text-orange-500" />
                <p className="font-bold">{shortDate}</p>
                <p className="mt-1 text-xs text-neutral-500">تاريخ النشر</p>
              </div>
            </div>

            <div className="rounded-3xl border border-orange-500/20 bg-linear-to-b from-orange-500/10 to-transparent p-6 text-center">
              <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-orange-500/20 text-xl text-orange-500">
                <FiMail />
              </span>
              <h3 className="mb-2 font-bold">لا تفوّت جديدنا</h3>
              <p className="mb-5 text-sm text-neutral-400">
                اشترك للحصول على أحدث المقالات
              </p>
              <Link
                to="/blog"
                className="block rounded-xl bg-orange-500 py-3 font-bold"
              >
                تصفح المزيد
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
