import { useState, useEffect } from "react";
import { Link } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/90 backdrop-blur-md border-b border-border py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home">
            <div className={`w-6 h-6 bg-primary rounded-sm ${isScrolled ? "bg-primary" : "bg-primary md:bg-white"}`} />
            <span className={`font-serif text-xl font-bold tracking-tight ${isScrolled ? "text-foreground" : "text-foreground md:text-white"}`}>
              Kiolyn
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {["Platform", "Customer", "Pricing", "Resource"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => scrollToSection(e, item.toLowerCase())}
              className={`text-sm font-medium tracking-wide hover:opacity-70 transition-opacity ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
              data-testid={`link-${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className={`hidden md:block text-sm font-medium tracking-wide transition-opacity hover:opacity-70 ${
              isScrolled ? "text-foreground" : "text-white"
            }`}
            data-testid="link-signin"
          >
            Sign In
          </a>
          <a
            href="#contact"
            className={`px-5 py-2.5 text-sm font-medium transition-all ${
              isScrolled 
                ? "bg-primary text-white hover:bg-primary/90" 
                : "bg-white text-primary hover:bg-white/90"
            }`}
            data-testid="btn-get-started"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
