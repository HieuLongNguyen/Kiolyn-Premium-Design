import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/50 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-primary/80 z-10" />
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-20 mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col items-center text-center">
        <FadeIn delay={100} className="max-w-4xl">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight mb-8 whitespace-nowrap">
            Build faster. Scale smarter.<br /><em className="italic">Grow without limits.</em>
          </h1>
        </FadeIn>

        <FadeIn delay={300} className="max-w-2xl">
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-12">
            A powerful digital platform that helps startups launch quickly, iterate efficiently, and scale with confidence.
          </p>
        </FadeIn>

        <FadeIn delay={500}>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-medium tracking-wide hover:bg-white/90 transition-colors"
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
