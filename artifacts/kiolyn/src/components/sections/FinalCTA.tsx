import { FadeIn } from "@/components/ui/FadeIn";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-40 md:py-48 text-white">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #014e50 0%, #018B8F 50%, #14b8a6 100%)",
        }}
      />
      <div className="absolute inset-0 opacity-[0.07] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 60%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-medium tracking-[0.18em] uppercase text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
              Get started
            </span>
          </FadeIn>

          <FadeIn delay={100}>
            <h2
              className="text-6xl md:text-8xl leading-[1.02] tracking-[0.01em] mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Elevate your standard.
            </h2>
          </FadeIn>

          <FadeIn delay={200}>
            <p
              className="text-lg md:text-xl text-white/85 font-light leading-relaxed mb-14 max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Join the vanguard of businesses that demand more from their software.
              Experience Kiolyn today.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="relative inline-flex">
              <div
                className="absolute -inset-6 rounded-full pointer-events-none opacity-70"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 70%)",
                  filter: "blur(20px)",
                }}
              />
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-white text-[#014e50] font-medium text-base tracking-wide shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-12px_rgba(0,0,0,0.5)] hover:bg-white/95"
              >
                Request an Invitation
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="mt-8 text-xs tracking-wider uppercase text-white/55">
              No credit card required · Setup in minutes
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
