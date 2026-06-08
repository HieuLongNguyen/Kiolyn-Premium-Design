import { useState, useEffect, useCallback, useRef, useLayoutEffect } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { ShieldCheck, Store, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import sarahLogo from "@assets/image_1777357229574.png";
import marcusLogo from "@assets/image_1777357898232.png";
import sayokoLogo from "@assets/image_1777358096599.png";
import doriLogo from "@assets/image_1777358306914.png";
import andreLogo from "@assets/image_1777371286798.png";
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

const VISIBLE = 2;

const stats = [
  { icon: Store, value: "500+", labelKey: "trusted.restaurants" },
  { icon: ShieldCheck, value: "99.9%", labelKey: "trusted.uptime" },
  { icon: Users, value: "4.6/5", labelKey: "trusted.rating" },
];

export function Customer() {
  const { t } = useI18n();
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
    if (w < 500) setVisibleCount(1);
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
      className="relative overflow-hidden py-24 md:py-32 min-h-[80vh] flex items-center bg-gradient-to-b from-[#f7fafc] via-white to-[#f3f8fa] text-[#1a1a2e]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Decorative background dots & shapes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <svg className="absolute top-16 right-[12%]" width="120" height="80" viewBox="0 0 120 80">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 10 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={c * 12 + 4} cy={r * 12 + 4} r="1.5" fill="#018B8F" opacity="0.18" />
            )),
          )}
        </svg>
        <svg className="absolute bottom-20 left-[8%]" width="100" height="60" viewBox="0 0 100 60">
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={c * 12 + 4} cy={r * 12 + 4} r="1.4" fill="#018B8F" opacity="0.14" />
            )),
          )}
        </svg>
        <div className="absolute top-24 right-[6%] w-12 h-12 rounded-full border border-[#018B8F]/25 flex items-center justify-center">
          <ShieldCheck size={20} className="text-[#018B8F]/45" strokeWidth={1.6} />
        </div>
        <div className="absolute bottom-24 right-[18%] w-10 h-10 rounded-full border border-[#018B8F]/25 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#018B8F]/45">
            <path d="M12 2l2.39 6.95H22l-6.2 4.5L18.18 22 12 17.27 5.82 22l2.38-8.55L2 8.95h7.61L12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="absolute top-1/3 left-[44%] w-1.5 h-1.5 rounded-full bg-[#018B8F]/30" />
        <div className="absolute top-1/4 left-[52%] w-1 h-1 rounded-full bg-[#018B8F]/25" />
        <svg className="absolute bottom-10 right-[4%]" width="180" height="60" viewBox="0 0 180 60" fill="none">
          <path d="M0 30 Q 45 0 90 30 T 180 30" stroke="#018B8F" strokeOpacity="0.12" strokeWidth="1.5" fill="none" />
          <path d="M0 40 Q 45 10 90 40 T 180 40" stroke="#018B8F" strokeOpacity="0.08" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

      <div className="relative container mx-auto px-6 md:px-12 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-20 items-center">
          {/* Left: testimonials carousel */}
          <div
            ref={wrapperRef}
            className="relative w-full order-2 lg:order-1 flex flex-col lg:flex-row lg:gap-5"
          >
            {/* Mobile/tablet: single visible card, auto height */}
            <div className="lg:hidden w-full">
              {(() => {
                const t = testimonials[start];
                const inlineLogo = inlineAuthorLogos[t.author];
                return (
                  <div
                    key={`m-${start}`}
                    className="relative bg-white border border-slate-200/80 rounded-2xl px-5 py-6 shadow-[0_10px_40px_-18px_rgba(15,23,42,0.18)] min-h-[260px] flex flex-col"
                  >
                    <p className="text-[15px] leading-[1.6] text-slate-700 font-normal mb-5">
                      {t.quote}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      {inlineLogo && (
                        <span className="shrink-0 inline-flex items-center justify-center bg-white rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] overflow-hidden w-[52px] h-[52px] p-1">
                          <img
                            src={inlineLogo}
                            alt={`${t.author} brand logo`}
                            loading="lazy"
                            className="block w-full h-full object-contain opacity-95"
                          />
                        </span>
                      )}
                      <div className="flex flex-col min-w-0">
                        <p className="text-[14px] font-bold text-slate-900 leading-tight">
                          {t.author}
                        </p>
                        {t.role && (
                          <p className="text-[12px] text-slate-500 font-normal mt-0.5 leading-[1.35]">
                            {t.role}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Horizontal controls below card on mobile */}
              <div className="mt-5 flex items-center justify-center gap-4">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-[#018B8F] hover:border-[#018B8F]/40 active:scale-95 transition-all duration-200"
                >
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                    <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setStart(i)}
                      aria-label={`Go to testimonial ${i + 1}`}
                      className={`rounded-full transition-all duration-300 ${
                        i === start ? "w-5 h-1.5 bg-[#018B8F]" : "w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-[#018B8F] hover:border-[#018B8F]/40 active:scale-95 transition-all duration-200"
                >
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                    <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Desktop: vertical sliding carousel */}
            <div
              className="relative flex-1 overflow-hidden hidden lg:block"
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
                  return (
                    <div
                      key={i}
                      ref={(el) => {
                        measureRefs.current[i] = el;
                      }}
                      aria-hidden={!inView}
                      style={cardHeight ? { minHeight: cardHeight } : undefined}
                      className="relative bg-white border border-slate-200/80 rounded-2xl px-9 pt-7 pb-6 shadow-[0_10px_40px_-18px_rgba(15,23,42,0.18)] hover:shadow-[0_18px_50px_-18px_rgba(1,139,143,0.22)] transition-shadow duration-300"
                    >
                      <div className="flex flex-col h-full">
                        <p className="text-[15px] leading-[1.65] text-slate-700 font-normal mb-4">
                          {t.quote}
                        </p>

                        <div className="mt-auto flex items-center gap-4">
                          {inlineLogo && (
                            <span
                              className="shrink-0 inline-flex items-center justify-center bg-white rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] overflow-hidden"
                              style={{ width: "56px", height: "56px", padding: "5px" }}
                            >
                              <img
                                src={inlineLogo}
                                alt={`${t.author} brand logo`}
                                loading="lazy"
                                className="block w-full h-full object-contain opacity-95"
                              />
                            </span>
                          )}
                          <div className="flex flex-col min-w-0">
                            <p className="text-[14px] font-semibold text-slate-900 leading-tight">
                              {t.author}
                            </p>
                            {t.role && (
                              <p className="text-[12.5px] text-slate-500 font-normal mt-0.5">
                                {t.role}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop vertical controls */}
            <div className="hidden lg:flex flex-col items-center justify-center gap-2 shrink-0">
              <button
                onClick={prev}
                aria-label="Previous testimonials"
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-[#018B8F] hover:border-[#018B8F]/40 hover:shadow-md transition-all duration-250 ease-out"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M4 11L9 6L14 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="flex flex-col items-center gap-1.5 py-1.5">
                {Array.from({ length: maxStart + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setStart(i)}
                    aria-label={`Go to testimonial group ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      i === start ? "h-5 w-1.5 bg-[#018B8F]" : "h-1.5 w-1.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next testimonials"
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-[#018B8F] hover:border-[#018B8F]/40 hover:shadow-md transition-all duration-250 ease-out"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M4 7L9 12L14 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right: heading + subheading + stats */}
          <FadeIn className="order-1 lg:order-2 text-left">
            <h2
              className="text-5xl md:text-6xl lg:text-[5rem] leading-[1.02] tracking-[0.01em] text-[#1a1a2e]"
              style={{ fontFamily: "var(--app-font-serif)" }}
            >
              {t("trusted.title")
                .split(/\{\{(.+?)\}\}/)
                .map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-primary">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
            </h2>
            <div className="mt-4 mb-7 h-[3px] w-20 rounded-full bg-[#018B8F]" />

            <p className="text-[16px] md:text-[17px] text-slate-600 leading-[1.65] max-w-xl mb-10">
              {t("trusted.description")}
            </p>

            <div className="grid grid-cols-3 gap-3 md:gap-4 max-w-xl">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.labelKey}
                    className="bg-white border border-slate-200/80 rounded-2xl px-3 py-5 text-center shadow-[0_8px_28px_-16px_rgba(15,23,42,0.18)] hover:shadow-[0_14px_36px_-14px_rgba(1,139,143,0.25)] hover:border-[#018B8F]/30 transition-all duration-300"
                  >
                    <div className="mx-auto w-11 h-11 rounded-full bg-[#018B8F]/10 flex items-center justify-center mb-3">
                      <Icon size={20} strokeWidth={1.8} className="text-[#018B8F]" />
                    </div>
                    <div className="text-[26px] md:text-[28px] font-bold text-[#018B8F] leading-none tracking-tight">
                      {s.value}
                    </div>
                    <div className="text-[12.5px] text-slate-500 mt-2 font-medium">
                      {t(s.labelKey)}
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
