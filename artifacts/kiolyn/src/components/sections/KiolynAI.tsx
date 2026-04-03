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

function AIShowcaseVideo({ isVisible }: { isVisible: boolean }) {
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && isVisible) {
      videoRef.current.play().catch(() => {});
    }
  }, [isVisible]);

  return (
    <div
      className={`relative transition-all duration-[1500ms] ease-out ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.97]"
      }`}
      style={{ transitionDelay: "600ms" }}
    >
      <div className="absolute -inset-8 rounded-[40px] bg-primary/[0.07] blur-3xl pointer-events-none" />
      <div className="absolute -inset-16 rounded-full bg-primary/[0.04] blur-[80px] pointer-events-none" />

      <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl overflow-hidden bg-[#111114] shadow-2xl shadow-black/40">
        <div className="absolute inset-0 rounded-2xl border border-white/[0.08] z-30 pointer-events-none" />

        {/* Replace /videos/kiolyn-ai.mp4 with your own AI product video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover z-0"
          onError={() => setVideoError(true)}
        >
          <source
            src={`${import.meta.env.BASE_URL}videos/kiolyn-ai.mp4`}
            type="video/mp4"
            onError={() => setVideoError(true)}
          />
        </video>

        {videoError && (
          <div className="absolute inset-0 z-[5] flex items-center justify-center">
            <p className="text-white/30 text-xs font-mono tracking-wide">
              Video file missing: /videos/kiolyn-ai.mp4
            </p>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/30 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111114]/50 via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111114]/20 to-transparent z-10" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(0,128,128,0.12),transparent_60%)] z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(0,128,128,0.06),transparent_50%)] z-10 pointer-events-none" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-20">
          <div
            className={`bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] rounded-xl p-5 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "1200ms" }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">Analysis Complete</span>
            </div>
            <p className="text-sm text-white/70 font-light font-serif leading-relaxed">
              Revenue projected to increase 14% next quarter based on current transaction velocity.
            </p>
          </div>
        </div>

        <div
          className={`absolute top-6 right-6 z-20 transition-all duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "1500ms" }}
        >
          <div className="flex items-center gap-2 bg-white/[0.06] backdrop-blur-md border border-white/[0.08] rounded-full px-3 py-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/80" />
            <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-white/40">Live</span>
          </div>
        </div>
      </div>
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

      <div className="container relative z-20 mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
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

          <AIShowcaseVideo isVisible={isVisible} />
        </div>
      </div>
    </section>
  );
}
