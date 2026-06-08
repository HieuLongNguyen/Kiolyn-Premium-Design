import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { useI18n } from "@/lib/i18n";

const navItems: { label: string; id: string; hasDropdown: boolean; href: string }[] = [
  { label: "Hardware", id: "hardware", hasDropdown: false, href: "/hardware" },
  { label: "Blog", id: "blog", hasDropdown: false, href: "/blog" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { lang, setLang, t } = useI18n();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const isHome = location === "/" || location === "";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [langOpen]);

  const openDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(true);
  };

  const closeDropdown = () => {
    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || !isHome
            ? "bg-white/90 backdrop-blur-xl border-b border-black/[0.06] py-3 shadow-sm navbar-scrolled"
            : "bg-white/70 backdrop-blur-xl py-5 navbar-top"
        }`}
      >
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16 flex items-center justify-between">
          <Link href="/" className="flex items-center shrink-0" data-testid="link-home">
            <img
              src={`${import.meta.env.BASE_URL}images/kiolyn-logo.png`}
              alt="Kiolyn"
              className="h-10 md:h-11 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setDropdownOpen((prev) => !prev);
                    }}
                    className={`px-4 py-2 text-[13px] font-medium tracking-wide rounded-full transition-all duration-200 inline-flex items-center gap-1.5 nav-link ${
                      dropdownOpen
                        ? "nav-link-active"
                        : ""
                    }`}
                    data-testid={`link-${item.id}`}
                  >
                    {t(`nav.${item.id}`)}
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M2.5 3.75L5 6.25L7.5 3.75" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              ) : item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`px-4 py-2 text-[13px] font-medium tracking-wide rounded-full transition-all duration-200 nav-link ${
                    location === item.href ? "nav-link-active" : ""
                  }`}
                  data-testid={`link-${item.id}`}
                >
                  {t(`nav.${item.id}`)}
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="px-4 py-2 text-[13px] font-medium tracking-wide rounded-full transition-all duration-200 nav-link"
                  data-testid={`link-${item.id}`}
                >
                  {t(`nav.${item.id}`)}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block relative" ref={langRef}>
              <button
                onClick={() => setLangOpen((prev) => !prev)}
                className="px-3.5 py-2 text-[13px] font-medium tracking-wide rounded-full transition-all duration-200 inline-flex items-center gap-1.5 nav-link"
                aria-label="Select language"
                data-testid="btn-language"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {lang}
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className={`transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`}
                >
                  <path d="M2.5 3.75L5 6.25L7.5 3.75" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl bg-white shadow-lg border border-black/[0.06] overflow-hidden py-1">
                  {([
                    { code: "EN", label: "English" },
                    { code: "VI", label: "Tiếng Việt" },
                    { code: "ZH", label: "中文" },
                    { code: "JA", label: "日本語" },
                    { code: "TH", label: "ไทย" },
                  ] as const).map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[13px] transition-colors hover:bg-black/[0.04] ${
                        lang === l.code ? "text-[#018B8F] font-semibold" : "text-[#1a1a2e]"
                      }`}
                      data-testid={`lang-option-${l.code}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="hidden sm:block px-5 py-2 text-[13px] font-medium bg-white text-[#1a1a2e] rounded-full hover:bg-white/90 transition-colors nav-cta"
              data-testid="btn-get-started"
            >
              {t("nav.requestDemo")}
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors"
              aria-label="Toggle menu"
              data-testid="btn-mobile-menu"
            >
              <div className="flex flex-col gap-[5px]">
                <span
                  className={`block w-5 h-[1.5px] rounded-full transition-all duration-300 origin-center nav-burger ${
                    mobileOpen ? "rotate-45 translate-y-[3.25px]" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-[1.5px] rounded-full transition-all duration-300 origin-center nav-burger ${
                    mobileOpen ? "-rotate-45 -translate-y-[3.25px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-start justify-center h-full px-8 py-24 gap-1">
          {navItems.map((item, i) =>
            item.href ? (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`text-3xl font-serif font-medium py-3 transition-all duration-500 ${
                  location === item.href ? "text-white" : "text-white/80 hover:text-white"
                } ${mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
                style={{ transitionDelay: mobileOpen ? `${150 + i * 60}ms` : "0ms" }}
                data-testid={`mobile-link-${item.id}`}
              >
                {t(`nav.${item.id}`)}
              </Link>
            ) : (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`text-3xl font-serif font-medium text-white/80 hover:text-white py-3 transition-all duration-500 ${
                  mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
                }`}
                style={{ transitionDelay: mobileOpen ? `${150 + i * 60}ms` : "0ms" }}
                data-testid={`mobile-link-${item.id}`}
              >
                {t(`nav.${item.id}`)}
              </a>
            )
          )}

          <div className="mt-10 flex flex-col gap-4 w-full max-w-xs">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className={`inline-block text-center px-6 py-3 text-sm font-medium bg-white text-black rounded-full hover:bg-white/90 transition-all duration-500 ${
                mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
              }`}
              style={{ transitionDelay: mobileOpen ? `${150 + navItems.length * 60}ms` : "0ms" }}
            >
              {t("nav.requestDemo")}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
