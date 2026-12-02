import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

const linkClass = ({ isActive }) =>
  `block rounded-full px-4 py-2 transition-colors ${
    isActive
      ? "bg-linear-to-l from-orange-500 to-orange-600 text-white"
      : "text-neutral-400 hover:text-white"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = links.map((link) => (
    <li key={link.to}>
      <NavLink
        to={link.to}
        className={linkClass}
        onClick={() => setOpen(false)}
      >
        {link.label}
      </NavLink>
    </li>
  ));

  return (
    <header className="sticky top-0 left-0 right-0 z-50 transition-all duration-500 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-transparent text-white">
      <div className="page-container">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="size-10" />
            <div>
              <p className="text-lg font-bold">عدسة</p>
              <p className="text-xs text-orange-500">
                عالم التصوير الفوتوغرافي
              </p>
            </div>
          </Link>

          <ul className="hidden gap-2 rounded-full border border-white/10 bg-neutral-900 p-1.5 md:flex">
            {navLinks}
          </ul>

          <div className="flex items-center gap-4">
            <span className="text-xl text-neutral-400 hover:text-white">
              <FiSearch />
            </span>
            <span className="hidden rounded-full bg-linear-to-l from-orange-500 to-orange-600 px-8 py-4.5 font-bold sm:block text-xs">
              ابدأ القراءة
            </span>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="القائمة"
              aria-expanded={open}
              className="text-2xl md:hidden"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {open && <ul className="space-y-1 pb-4 md:hidden">{navLinks}</ul>}
      </div>
    </header>
  );
}
