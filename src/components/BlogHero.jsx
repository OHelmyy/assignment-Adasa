import { LuNewspaper } from "react-icons/lu";

export default function BlogHero() {
  return (
    <section className="relative isolate py-20 text-center text-white">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[60px_60px]" />

      <div className="absolute top-0 left-1/4 -z-10 size-96 rounded-full bg-orange-400/15 blur-3xl" />

      <div className="page-container">
        <span className="inline-flex items-center gap-3 rounded-full border border-orange-400/30 bg-orange-300/10 px-5 py-2 text-sm font-bold text-orange-500">
          <span className="size-1.5 rounded-full bg-orange-400/60" />
          <LuNewspaper className="text-lg" />
          مدونتنا
        </span>

        <h1 className="my-6 text-4xl font-extrabold md:text-6xl">
          استكشف{" "}
          <span className="bg-linear-to-l from-amber-400 to-orange-500 bg-clip-text text-transparent">
            مقالاتنا
          </span>
        </h1>

        <p className="text-lg text-neutral-400">
          اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
        </p>
      </div>
    </section>
  );
}
