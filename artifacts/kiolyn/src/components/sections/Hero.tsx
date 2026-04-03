import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-primary">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-primary/90 z-10" />
        {/* Replace src with your high-quality looping video URL */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-waves-of-colored-light-3174-large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container relative z-20 mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col items-center text-center">
        <FadeIn delay={100} className="max-w-4xl">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] tracking-tight mb-8">
            The standard for <br />
            <span className="italic text-white/90">modern commerce</span>
          </h1>
        </FadeIn>

        <FadeIn delay={300} className="max-w-2xl">
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-12">
            A unified platform to manage payments, operations, and customer experiences with effortless precision. Built for businesses that demand excellence.
          </p>
        </FadeIn>

        <FadeIn delay={500} className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-white text-primary font-medium tracking-wide hover:bg-white/90 transition-colors text-center"
            data-testid="btn-hero-start"
          >
            Start your journey
          </a>
          <a
            href="#platform"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-medium tracking-wide hover:bg-white/10 transition-colors text-center"
            data-testid="btn-hero-explore"
          >
            Explore the platform
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
