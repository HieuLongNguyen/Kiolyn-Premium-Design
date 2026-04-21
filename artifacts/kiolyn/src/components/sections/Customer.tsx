import { useState, useEffect, useCallback } from "react";
import { FadeIn } from "@/components/ui/FadeIn";

const testimonials = [
  {
    quote: "Kiolyn cut our reporting time by 80%. We finally see the full picture.",
    author: "Sarah L.",
    role: "VP of Data",
  },
  {
    quote: "The AI insights caught a revenue drop before our team even noticed.",
    author: "Marcus R.",
    role: "CTO",
  },
  {
    quote: "The best part is that whenever we have a question, we get an immediate response and the problem is solved. Same goes with customization—our requests unique to our restaurant are usually created and updated within a week!",
    author: "Sayoko",
    role: "",
  },
  {
    quote: "Kiolyn POS software helps us automate our order-taking and printing directly to the kitchen and bar. We can check our sales online and modify our menu right from the online platform. Adding and deleting employees is also quite easy to do.",
    author: "Dori",
    role: "",
  },
];

export function Customer() {
  const [current, setCurrent] = useState(0);
  const [animClass, setAnimClass] = useState("testimonial-visible");
  const [pending, setPending] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transition = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setAnimClass("testimonial-exit");
      setPending(index);
    },
    [isTransitioning]
  );

  useEffect(() => {
    if (pending === null) return;
    const timer = setTimeout(() => {
      setCurrent(pending);
      setPending(null);
      setAnimClass("testimonial-enter");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimClass("testimonial-visible");
          setTimeout(() => setIsTransitioning(false), 400);
        });
      });
    }, 350);
    return () => clearTimeout(timer);
  }, [pending]);

  const next = useCallback(() => {
    transition((current + 1) % testimonials.length);
  }, [current, transition]);

  const prev = useCallback(() => {
    transition((current - 1 + testimonials.length) % testimonials.length);
  }, [current, transition]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section id="customer" className="py-32 bg-muted text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn className="text-right mb-20 max-w-3xl ml-auto">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-extrabold tracking-[-0.02em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Trusted by those who <br className="hidden md:block" /> dictate culture.
          </h2>
        </FadeIn>

        <div className="relative max-w-3xl mx-auto">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-14 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-white flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/30 hover:-translate-y-[calc(50%+2px)] hover:shadow-lg transition-all duration-250 ease-out"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-14 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-white flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/30 hover:translate-y-[calc(-50%-2px)] hover:shadow-lg transition-all duration-250 ease-out"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="overflow-hidden">
            <div
              className={`bg-white border border-border p-10 md:p-14 text-center ${animClass}`}
            >
              <div className="text-primary mb-6 flex justify-center">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L16.41 14.596H11.597V3H21V10.81L18.053 21H14.017ZM5.017 21L7.41 14.596H2.597V3H12V10.81L9.053 21H5.017Z" />
                </svg>
              </div>
              <p
                className="text-lg md:text-xl leading-[1.7] tracking-[-0.005em] font-normal text-foreground/90 mb-8 max-w-2xl mx-auto"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                "{t.quote}"
              </p>
              <p
                className="font-semibold text-base text-foreground"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {t.author}
              </p>
              {t.role && (
                <p
                  className="text-sm text-muted-foreground font-normal mt-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {t.role}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => transition(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 h-2 bg-primary"
                    : "w-2 h-2 bg-border hover:bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
