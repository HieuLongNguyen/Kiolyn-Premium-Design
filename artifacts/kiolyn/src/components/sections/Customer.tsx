import { useState, useEffect, useCallback, useRef, useLayoutEffect } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import customerLogo from "@assets/image_1777357040587.png";
import sarahLogo from "@assets/image_1777357229574.png";
import marcusLogo from "@assets/image_1777357898232.png";
import sayokoLogo from "@assets/image_1777358096599.png";
import doriLogo from "@assets/image_1777358306914.png";
import andreLogo from "@assets/image_1777358474796.png";
import priyaLogo from "@assets/image_1777358575077.png";

const inlineAuthorLogos: Record<string, string> = {
  "Sarah L.": sarahLogo,
  "Marcus R.": marcusLogo,
  "Sayoko": sayokoLogo,
  "Dori": doriLogo,
  "Andre K.": andreLogo,
  "Priya N.": priyaLogo,
};

const testimonials = [
  {
    quote:
      "Kiolyn cut our reporting time by 80%. We finally see the full picture of our operations across every location.",
    author: "Sarah L.",
    role: "VP of Data",
  },
  {
    quote:
      "The AI insights caught a revenue drop before our team even noticed. It's like having an extra analyst on staff 24/7.",
    author: "Marcus R.",
    role: "CTO",
  },
  {
    quote:
      "The best part is that whenever we have a question, we get an immediate response and the problem is solved. Same goes with customization—our requests unique to our restaurant are usually created and updated within a week!",
    author: "Sayoko",
    role: "Restaurant Owner",
  },
  {
    quote:
      "Kiolyn POS software helps us automate our order-taking and printing directly to the kitchen and bar. We can check our sales online and modify our menu right from the online platform. Adding and deleting employees is also quite easy to do.",
    author: "Dori",
    role: "Operations Manager",
  },
  {
    quote:
      "Switching to Kiolyn was the smoothest software migration we've ever done. Their team handled everything and our staff was up and running the same day.",
    author: "Andre K.",
    role: "Owner, Beauty Studio",
  },
  {
    quote:
      "We've doubled our online bookings in three months. The integrated calendar and payments are a game changer for service businesses.",
    author: "Priya N.",
    role: "Founder, Wellness Co.",
  },
];

const VISIBLE = 3;

export function Customer() {
  const [start, setStart] = useState(0);
  const [cardHeight, setCardHeight] = useState(0);
  const [visibleCount, setVisibleCount] = useState(VISIBLE);
  const measureRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const gap = 20;
  const maxStart = Math.max(0, testimonials.length - visibleCount);

  const measure = useCallback(() => {
    const heights = measureRefs.current
      .filter((el): el is HTMLDivElement => !!el)
      .map((el) => el.getBoundingClientRect().height);
    if (heights.length) {
      setCardHeight(Math.ceil(Math.max(...heights)));
    }
    const w = wrapperRef.current?.offsetWidth ?? 0;
    if (w < 600) setVisibleCount(1);
    else if (w < 900) setVisibleCount(2);
    else setVisibleCount(VISIBLE);
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    measureRefs.current.forEach((el) => el && ro.observe(el));
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    setStart((s) => Math.min(s, Math.max(0, testimonials.length - visibleCount)));
  }, [visibleCount]);

  const next = useCallback(() => {
    setStart((s) => (s + 1 > maxStart ? 0 : s + 1));
  }, [maxStart]);

  const prev = useCallback(() => {
    setStart((s) => (s - 1 < 0 ? maxStart : s - 1));
  }, [maxStart]);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const containerHeight =
    cardHeight > 0 ? cardHeight * visibleCount + gap * (visibleCount - 1) : undefined;
  const translateY = -(start * (cardHeight + gap));

  return (
    <section
      id="customer"
      className="py-24 md:py-32 min-h-[80vh] flex items-center bg-muted text-foreground"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="container mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div ref={wrapperRef} className="relative w-full max-w-2xl flex gap-4 md:gap-6 order-2 lg:order-1">
          <div
            className="relative flex-1 overflow-hidden"
            style={{ height: containerHeight }}
          >
            <div
              className="flex flex-col"
              style={{
                gap: `${gap}px`,
                transform: `translateY(${translateY}px)`,
                transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform",
              }}
            >
              {testimonials.map((t, i) => {
                const inView = i >= start && i < start + visibleCount;
                const inlineLogo = inlineAuthorLogos[t.author];
                const hasInlineLogo = Boolean(inlineLogo);
                return (
                  <div
                    key={i}
                    ref={(el) => {
                      measureRefs.current[i] = el;
                    }}
                    aria-hidden={!inView}
                    style={cardHeight ? { height: cardHeight } : undefined}
                    className="bg-white border border-border rounded-2xl p-7 md:p-8 shadow-sm"
                  >
                    <div className="flex items-start gap-5 h-full">
                      {!hasInlineLogo && (
                        <div
                          className="shrink-0 mt-1 flex items-center justify-center bg-primary/10 rounded-[10px] p-2 w-12 h-12 overflow-hidden transition-transform duration-300 ease-out hover:scale-[1.03]"
                          data-testid={`testimonial-logo-${i}`}
                        >
                          <img
                            src={customerLogo}
                            alt="Customer logo"
                            loading="lazy"
                            onError={(e) => {
                              const img = e.currentTarget;
                              img.style.display = "none";
                              const fallback = img.nextElementSibling as HTMLElement | null;
                              if (fallback) fallback.style.display = "block";
                            }}
                            className="block max-w-full max-h-full object-contain"
                            style={{ width: "32px", height: "auto" }}
                          />
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden
                            className="text-primary"
                            style={{ display: "none" }}
                          >
                            <path d="M14.017 21L16.41 14.596H11.597V3H21V10.81L18.053 21H14.017ZM5.017 21L7.41 14.596H2.597V3H12V10.81L9.053 21H5.017Z" />
                          </svg>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-[15.5px] md:text-base leading-[1.7] tracking-[-0.005em] font-normal text-foreground/85 mb-5"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          "{t.quote}"
                        </p>
                        {hasInlineLogo ? (
                          <div className="flex items-center gap-4">
                            <span
                              data-testid={`author-inline-logo-badge-${i}`}
                              className="shrink-0 inline-flex items-center justify-center bg-white rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] overflow-hidden"
                              style={{ width: "64px", height: "64px", padding: "6px" }}
                            >
                              <img
                                src={inlineLogo}
                                alt={`${t.author} brand logo`}
                                loading="lazy"
                                onError={(e) => {
                                  const img = e.currentTarget;
                                  const badge = img.parentElement;
                                  if (badge) badge.style.display = "none";
                                }}
                                data-testid={`author-inline-logo-${i}`}
                                className="block w-full h-full object-contain opacity-95"
                              />
                            </span>
                            <div className="flex flex-col justify-center min-w-0">
                              <p
                                className="text-sm font-semibold text-foreground"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {t.author}
                              </p>
                              {t.role && (
                                <p
                                  className="text-xs text-muted-foreground font-normal mt-1"
                                  style={{ fontFamily: "'Inter', sans-serif" }}
                                >
                                  {t.role}
                                </p>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div>
                            <p
                              className="text-sm font-semibold text-foreground"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {t.author}
                            </p>
                            {t.role && (
                              <p
                                className="text-xs text-muted-foreground font-normal mt-0.5"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {t.role}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 shrink-0">
            <button
              onClick={prev}
              aria-label="Previous testimonials"
              className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-border bg-white flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 hover:shadow-md transition-all duration-250 ease-out"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M4 11L9 6L14 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="flex flex-col items-center gap-1.5 py-1">
              {Array.from({ length: maxStart + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStart(i)}
                  aria-label={`Go to testimonial group ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === start
                      ? "h-6 w-2 bg-primary"
                      : "h-2 w-2 bg-border hover:bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonials"
              className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-border bg-white flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/30 hover:translate-y-0.5 hover:shadow-md transition-all duration-250 ease-out"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M4 7L9 12L14 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          </div>

          <FadeIn className="order-1 lg:order-2 text-left lg:text-right">
            <h2
              className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-[0.01em]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Trusted by those who <br className="hidden md:block" /> dictate culture.
            </h2>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
