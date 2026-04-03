import { FadeIn } from "@/components/ui/FadeIn";

const features = [
  {
    title: "Omnichannel Payments",
    desc: "Accept payments anywhere—in-store, online, or on the go. One unified ledger.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    )
  },
  {
    title: "Intelligent Inventory",
    desc: "Real-time tracking, automated reordering, and multi-location sync out of the box.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    )
  },
  {
    title: "Workforce Management",
    desc: "Scheduling, payroll, and performance analytics seamlessly integrated.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }
];

export function Platform() {
  return (
    <section id="platform" className="py-32 bg-white text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-20">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.2] mb-6">
              A foundation built for scale. <br/>
              <span className="text-muted-foreground italic">Designed for elegance.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              We abstracted away the complexity of enterprise operations. What remains is a quiet, powerful interface that gets out of your way and lets you run your business.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <FadeIn key={i} delay={200 + (i * 100)} className="group cursor-pointer">
              <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-500 origin-left">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                {feature.desc}
              </p>
              <div className="mt-8 w-8 h-px bg-border group-hover:w-full transition-all duration-700 ease-out" />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500} className="mt-24">
          <div className="w-full aspect-[21/9] bg-muted relative overflow-hidden">
            {/* UI Mockup image placeholder */}
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-mono text-sm border border-border">
              [ Product UI Dashboard Placeholder ]
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
