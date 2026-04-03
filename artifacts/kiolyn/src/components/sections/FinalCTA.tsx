import { FadeIn } from "@/components/ui/FadeIn";

export function FinalCTA() {
  return (
    <section className="py-32 bg-primary text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <FadeIn>
          <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
            Elevate your standard.
          </h2>
        </FadeIn>
        <FadeIn delay={200}>
          <p className="text-xl text-white/80 font-light mb-12 max-w-2xl mx-auto">
            Join the vanguard of businesses that demand more from their software. Experience Kiolyn today.
          </p>
        </FadeIn>
        <FadeIn delay={400}>
          <a
            href="#contact"
            className="inline-block px-10 py-5 bg-white text-primary font-medium tracking-wide hover:bg-white/90 transition-colors"
          >
            Request an Invitation
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
