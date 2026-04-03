import { FadeIn } from "@/components/ui/FadeIn";

export function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-white text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.2] mb-6">
            Simple. Transparent. <br className="hidden md:block"/> Uncompromising.
          </h2>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            No hidden fees. No complicated tiers. Just pure value.
          </p>
        </FadeIn>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <FadeIn delay={100}>
            <div className="p-12 border border-border hover:border-primary/30 transition-colors">
              <h3 className="text-2xl font-serif mb-2">Essential</h3>
              <p className="text-muted-foreground font-light mb-8">For ambitious independent businesses.</p>
              <div className="mb-8">
                <span className="text-5xl font-light">$49</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <ul className="space-y-4 mb-10">
                {["Core POS functionality", "Basic inventory management", "Standard reporting", "2.6% + 10¢ per swipe"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-light">
                    <svg className="text-primary w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 border border-border text-foreground font-medium hover:bg-muted transition-colors">
                Start Free Trial
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="p-12 border border-primary bg-primary text-white relative">
              <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-white text-primary text-xs font-bold uppercase tracking-widest px-4 py-1">
                Recommended
              </div>
              <h3 className="text-2xl font-serif mb-2">Premium</h3>
              <p className="text-white/70 font-light mb-8">For multi-location scaling brands.</p>
              <div className="mb-8">
                <span className="text-5xl font-light">$129</span>
                <span className="text-white/70">/mo</span>
              </div>
              <ul className="space-y-4 mb-10">
                {["Advanced omnichannel routing", "Kiolyn AI Intelligence", "Workforce & Payroll suite", "2.4% + 10¢ per swipe", "Dedicated success manager"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-light">
                    <svg className="text-white w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 bg-white text-primary font-medium hover:bg-white/90 transition-colors">
                Upgrade to Premium
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
