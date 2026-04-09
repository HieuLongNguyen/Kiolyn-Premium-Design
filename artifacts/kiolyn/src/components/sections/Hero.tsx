import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#e8f4f2]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#e0f5f0_0%,#d4efe8_20%,#c8eae4_40%,#e2f3ee_60%,#f0f9f6_80%,#edf7f3_100%)]" />
        <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.12),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.08),transparent_70%)] blur-3xl" />
        <div className="absolute top-[30%] left-[20%] w-[40%] h-[40%] bg-[radial-gradient(ellipse,rgba(180,230,220,0.4),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[20%] right-[15%] w-[35%] h-[35%] bg-[radial-gradient(ellipse,rgba(200,235,225,0.3),transparent_60%)] blur-2xl" />
      </div>

      <div className="container relative z-20 mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col items-center text-center">
        <FadeIn delay={100} className="max-w-4xl">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#1a1a2e] leading-[1.1] tracking-tight mb-8 whitespace-nowrap">
            Build faster. Scale smarter.<br /><em className="italic text-primary">Grow without limits.</em>
          </h1>
        </FadeIn>

        <FadeIn delay={300} className="max-w-2xl">
          <p className="text-lg md:text-xl text-[#1a1a2e]/60 font-light leading-relaxed mb-12">
            A powerful digital platform that helps startups launch quickly, iterate efficiently, and scale with confidence.
          </p>
        </FadeIn>

        <FadeIn delay={500}>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-medium tracking-wide hover:bg-primary/90 transition-colors rounded-lg"
            data-testid="btn-hero-start"
          >
            Request Demo
            <span className="text-lg">→</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
