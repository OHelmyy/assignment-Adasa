import { Link } from "react-router-dom";
import {
  FaXTwitter,
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaHeart,
} from "react-icons/fa6";
import { categories } from "../data/posts.jsx";

const pages = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

const socials = [
  { href: "https://x.com", label: "X", Icon: FaXTwitter },
  { href: "https://github.com", label: "GitHub", Icon: FaGithub },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://youtube.com", label: "YouTube", Icon: FaYoutube },
];

function Title({ children }) {
  return (
    <h3 className="mb-6 flex items-center gap-2 font-bold text-white">
      <span className="h-0.5 w-8 bg-orange-500" />
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 text-sm text-neutral-500">
      <div className="page-container">
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-linear-to-l from-orange-500 to-orange-600 text-xl font-bold text-white shadow-lg shadow-orange-600/30">
                ع
              </span>
              <span className="text-xl font-extrabold text-white">عدسة</span>
            </Link>
            <p className="mb-6 leading-6">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-10 place-items-center rounded-xl border border-white/10 bg-neutral-900 text-lg hover:text-orange-500"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <Title>استكشف</Title>
            <ul className="space-y-4">
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className="hover:text-orange-500">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Title>التصنيفات</Title>
            <ul className="space-y-4">
              {categories.slice(0, 4).map((category) => (
                <li key={category.name}>
                  <Link to="/blog" className="hover:text-orange-500">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Title>ابقى على اطلاع</Title>
            <p className="mb-5">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                required
                placeholder="أدخل بريدك الإلكتروني"
                aria-label="البريد الإلكتروني"
                className="w-full rounded-xl border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-linear-to-l from-orange-500 to-orange-600 py-3 font-bold text-white"
              >
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-container">
          <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <p className="flex items-center gap-1">
              © 2026 عدسة. صنع بكل <FaHeart className="text-orange-500" /> جميع
              الحقوق محفوظة.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-white">
                سياسة الخصوصية
              </Link>
              <Link to="/terms" className="hover:text-white">
                شروط الخدمة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
