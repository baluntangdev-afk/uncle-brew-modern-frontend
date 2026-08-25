import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Locations", href: "/locations" },
  { label: "Menu", href: "/#locations" },
  { label: "Order", href: "/#order" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
        <a href="/" className="flex items-center shrink-0 min-w-0 max-w-[min(52%,14rem)] sm:max-w-[16rem]" aria-label="Uncle Brew home">
          <img
            src="/assets/uncle-brew-logo.png"
            alt="Uncle Brew"
            className="h-9 sm:h-10 w-full max-h-10 sm:max-h-11 object-contain object-left"
            loading="eager"
            width={731}
            height={142}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-3 py-2 text-sm font-semibold text-stone-600 hover:text-stone-900 transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#111111] rounded-full group-hover:w-4/5 transition-all duration-300" />
            </a>
          ))}
          <a
            href="/#order"
            className="ml-2 bg-[#111111] hover:bg-[#333333] text-white text-sm font-bold px-5 py-2 rounded-lg shadow-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            Order Delivery
          </a>
        </nav>

        <button
          className="lg:hidden p-2 text-stone-700 hover:text-stone-900 transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-stone-200`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-semibold text-stone-600 hover:text-stone-900 border-b border-stone-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#order"
            onClick={() => setMenuOpen(false)}
            className="mt-3 text-center bg-[#111111] hover:bg-[#333333] text-white font-bold px-5 py-3 rounded-lg transition-colors"
          >
            Order Delivery
          </a>
        </nav>
      </div>
    </header>
  );
}
