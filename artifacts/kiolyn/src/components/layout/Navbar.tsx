import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const businessTypes = [
  { label: "Food & Beverage", id: "platform" },
  { label: "Retail", id: "platform" },
  { label: "Beauty", id: "platform" },
  { label: "Services", id: "platform" },
];

const navItems = [
  { label: "Business types", id: "platform", hasDropdown: true },
  { label: "Products", id: "kiolyn-ai", hasDropdown: false },
  { label: "Hardware", id: "customer", hasDropdown: false },
  { label: "Pricing", id: "pricing", hasDropdown: false },
  { label: "What's new", id: "resource", hasDropdown: false },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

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
          isScrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/[0.06] py-3"
            : "bg-gradient-to-b from-black/60 via-black/30 to-transparent backdrop-blur-sm py-5"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" data-testid="link-home">
            <div className="w-6 h-6 bg-primary rounded-sm" />
            <span className="font-serif text-xl font-bold tracking-tight text-white">
              Kiolyn
            </span>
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
                    className={`px-4 py-2 text-[13px] font-medium tracking-wide rounded-full transition-all duration-200 inline-flex items-center gap-1.5 ${
                      dropdownOpen
                        ? "text-white bg-white/[0.08]"
                        : "text-white/80 hover:text-white hover:bg-white/[0.06]"
                    }`}
                    data-testid={`link-${item.id}`}
                  >
                    {item.label}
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
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="px-4 py-2 text-[13px] font-medium tracking-wide text-white/80 hover:text-white rounded-full hover:bg-white/[0.06] transition-all duration-200"
                  data-testid={`link-${item.id}`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden lg:block text-[13px] font-medium tracking-wide text-white/80 hover:text-white transition-colors px-4 py-2"
              data-testid="link-signin"
            >
              Sign In
            </a>
            <a
              href="#contact"
              className="hidden sm:block px-5 py-2 text-[13px] font-medium bg-white text-black rounded-full hover:bg-white/90 transition-colors"
              data-testid="btn-get-started"
            >
              Get Started
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors"
              aria-label="Toggle menu"
              data-testid="btn-mobile-menu"
            >
              <div className="flex flex-col gap-[5px]">
                <span
                  className={`block w-5 h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${
                    mobileOpen ? "rotate-45 translate-y-[3.25px]" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${
                    mobileOpen ? "-rotate-45 -translate-y-[3.25px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed left-0 right-0 z-40 hidden lg:block transition-all duration-400 ease-out ${
          dropdownOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
        style={{ top: headerRef.current ? `${headerRef.current.offsetHeight}px` : "64px" }}
        onMouseEnter={openDropdown}
        onMouseLeave={closeDropdown}
      >
        <div className="bg-[#f3f3f3] border-b border-black/[0.06] shadow-xl shadow-black/10">
          <div className="container mx-auto px-6 md:px-12">
            <div className="py-14 pl-4 max-w-lg">
              <nav className="flex flex-col gap-2">
                {businessTypes.map((type, i) => (
                  <a
                    key={i}
                    href={`#${type.id}`}
                    onClick={(e) => scrollToSection(e, type.id)}
                    className="text-[2.25rem] font-bold text-black leading-tight py-2 hover:text-primary transition-colors duration-200"
                  >
                    {type.label}
                  </a>
                ))}
              </nav>

              <div className="mt-10 pt-6 border-t border-black/[0.08]">
                <a
                  href={`#platform`}
                  onClick={(e) => scrollToSection(e, "platform")}
                  className="text-sm font-bold text-black hover:text-primary transition-colors duration-200 inline-flex items-center gap-2"
                >
                  All business types
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-start justify-center h-full px-8 py-24 gap-1">
          {navItems.map((item, i) => (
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
              {item.label}
            </a>
          ))}

          <div className="mt-10 flex flex-col gap-4 w-full max-w-xs">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-medium text-white/60 hover:text-white transition-all duration-500 ${
                mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
              }`}
              style={{ transitionDelay: mobileOpen ? `${150 + navItems.length * 60}ms` : "0ms" }}
            >
              Sign In
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className={`inline-block text-center px-6 py-3 text-sm font-medium bg-white text-black rounded-full hover:bg-white/90 transition-all duration-500 ${
                mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
              }`}
              style={{ transitionDelay: mobileOpen ? `${150 + (navItems.length + 1) * 60}ms` : "0ms" }}
            >
              Get Started
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
