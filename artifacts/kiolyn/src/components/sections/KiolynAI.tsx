import { FadeIn } from "@/components/ui/FadeIn";

export function KiolynAI() {
  return (
    <section id="kiolyn-ai" className="py-32 bg-foreground text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-foreground to-foreground z-0" />
      
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 rounded-full text-xs font-medium uppercase tracking-widest text-white/70 mb-8">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Intelligence
              </div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6">
                Meet Kiolyn <span className="italic">AI</span>
              </h2>
            </FadeIn>
            
            <FadeIn delay={200}>
              <p className="text-lg text-white/70 font-light leading-relaxed mb-8">
                Not just another tool. A profound shift in how your business operates. Kiolyn AI anticipates needs, automates complex workflows, and reveals insights invisible to the human eye.
              </p>
            </FadeIn>

            <div className="space-y-6">
              {[
                { title: "Predictive Operations", desc: "Forecast demand and optimize staffing before the rush hits." },
                { title: "Autonomous Reconciliation", desc: "Reconcile thousands of transactions with zero manual intervention." },
                { title: "Contextual Insights", desc: "Real-time answers to complex questions about your business health." }
              ].map((feature, i) => (
                <FadeIn key={i} delay={300 + (i * 100)}>
                  <div className="flex gap-4">
                    <div className="w-px h-auto bg-primary/50 mt-2 mb-2" />
                    <div>
                      <h3 className="text-lg font-medium mb-1">{feature.title}</h3>
                      <p className="text-white/60 text-sm font-light">{feature.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn delay={400} direction="left" className="relative">
            <div className="aspect-[4/5] bg-black/50 border border-white/10 relative overflow-hidden group">
              {/* Replace with your AI feature demo video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-network-of-lines-and-dots-3158-large.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-xs font-medium tracking-wide uppercase text-white/80">Analysis Complete</span>
                  </div>
                  <p className="text-sm font-serif">"Revenue projected to increase by 14% next quarter based on current transaction velocity."</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
