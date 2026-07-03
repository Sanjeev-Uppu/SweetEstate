import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo/logo.png";
import { business } from "@/data/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/sweets", label: "Sweets" },
  { to: "/hots", label: "Hots" },
  { to: "/crafts", label: "Crafts" },
  { to: "/all-items", label: "All Items" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled
          ? "bg-cream/95 backdrop-blur border-gold/30 shadow-sm"
          : "bg-cream border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label={business.fullName}>
          <img src={logo} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-gold-dark">
              {business.brand}
            </span>
            <span className="font-serif text-lg font-semibold tracking-wide text-maroon">
              {business.name}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  pathname === l.to
                    ? "text-maroon"
                    : "text-ink/70 hover:text-maroon"
                }`}
              >
                {l.label}
                {pathname === l.to && (
                  <span className="mt-1 block h-px w-full bg-gold" aria-hidden />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={`tel:${business.phone}`}
          className="hidden rounded-full border border-maroon px-5 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-cream lg:inline-flex"
        >
          {business.phoneDisplay}
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-md p-2 text-maroon lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold/30 bg-cream lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`block py-3 text-base font-medium ${
                    pathname === l.to ? "text-maroon" : "text-ink/80"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`tel:${business.phone}`}
                className="mt-2 inline-flex w-full justify-center rounded-full bg-maroon px-5 py-3 text-sm font-medium text-cream"
              >
                Call {business.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
