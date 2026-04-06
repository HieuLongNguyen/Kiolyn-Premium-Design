import { useState, useEffect } from "react";
import { Link } from "wouter";

const navItems = [
  { label: "Business types", id: "platform" },
  { label: "Products", id: "kiolyn-ai" },
  { label: "Hardware", id: "customer" },
  { label: "Pricing", id: "pricing" },
  { label: "What's new", id: "resource" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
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
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="px-4 py-2 text-[13px] font-medium tracking-wide text-white/80 hover:text-white rounded-full hover:bg-white/[0.06] transition-all duration-200"
                data-testid={`link-${item.id}`}
              >
                {item.label}
              </a>
            ))}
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
