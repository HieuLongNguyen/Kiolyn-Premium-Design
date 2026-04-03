import { useEffect, useRef, useState } from "react";

function StaggerText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <span
      ref={ref}
      className={`block transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {text}
    </span>
  );
}

function MicroBullet({ text, delay }: { text: string; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <div
      ref={ref}
      className={`flex items-center gap-3 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
      <span className="text-sm tracking-wide text-white/60 font-light">{text}</span>
    </div>
  );
}

export function KiolynAI() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="kiolyn-ai"
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      style={{ backgroundColor: "#1a1a1f" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(0,128,128,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(0,128,128,0.05),transparent_60%)]" />

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1f] via-[#1a1a1f]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1f] via-transparent to-[#1a1a1f]/80 z-10" />
        {/* Replace with your Kiolyn AI product video (5-10s loop, muted, autoplay) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-[2000ms] ${
            isVisible ? "opacity-40" : "opacity-0"
          }`}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-network-of-lines-and-dots-3158-large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container relative z-20 mx-auto px-6 md:px-12 lg:px-20 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          <div className="lg:col-span-6 xl:col-span-5">
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-1.5 border border-white/10 rounded-full mb-10 transition-all duration-700 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/50">Kiolyn AI</span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl leading-[1.08] text-white mb-8">
              <StaggerText text="Smarter decisions," delay={300} />
              <StaggerText text="instantly." delay={500} />
            </h2>

            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "700ms" }}
            >
              <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed mb-12 max-w-md">
                From data to action — in seconds.
              </p>
            </div>

            <div className="space-y-4 mb-14">
              <MicroBullet text="Forecast demand" delay={900} />
              <MicroBullet text="Automate operations" delay={1050} />
              <MicroBullet text="Unlock insights" delay={1200} />
            </div>

            <div
              className={`transition-all duration-700 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "1400ms" }}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-sm font-medium text-white/80 tracking-wide hover:text-white group transition-colors"
              >
                <span>Explore Intelligence</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-7 relative">
            <div
              className={`relative transition-all duration-[1500ms] ease-out ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.97]"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <div className="aspect-[16/10] rounded-sm border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 md:p-12">
                  <div className="w-full max-w-sm space-y-6">
                    <div
                      className={`transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
                      style={{ transitionDelay: "1200ms" }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-medium">Revenue Forecast</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-primary/70 font-medium">Live</span>
                      </div>
                      <div className="h-px bg-white/[0.06] mb-4" />
                    </div>

                    <div
                      className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
                      style={{ transitionDelay: "1500ms" }}
                    >
                      <div className="text-3xl md:text-4xl font-light text-white tracking-tight mb-1">+14.2%</div>
                      <div className="text-xs text-white/30 font-light">Projected growth next quarter</div>
                    </div>

                    <div className="flex gap-1.5 items-end h-16 mt-6">
                      {[35, 42, 38, 55, 48, 62, 58, 72, 68, 78, 82, 90].map((h, i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-[1px] transition-all duration-700 ${
                            i >= 8 ? "bg-primary/60" : "bg-white/[0.08]"
                          } ${isVisible ? "" : "!h-0"}`}
                          style={{
                            height: `${h}%`,
                            transitionDelay: `${1700 + i * 80}ms`,
                          }}
                        />
                      ))}
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t border-white/[0.06] transition-all duration-700 ${
                        isVisible ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ transitionDelay: "2600ms" }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        <span className="text-[11px] text-white/40 font-light">
                          AI confidence: 94% based on 12,847 transactions
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute -top-8 -left-8 w-40 h-40 bg-primary/[0.03] rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
