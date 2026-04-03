import { FadeIn } from "@/components/ui/FadeIn";

export function Resource() {
  return (
    <section id="resource" className="py-32 bg-muted text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn className="mb-16">
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.2] mb-6">
            The Journal
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl">
            Thoughts, essays, and reports on the future of commerce, design, and operations.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { category: "Essay", title: "The End of the Transactional Interface", date: "Oct 12, 2023" },
            { category: "Report", title: "State of Modern Retail: Q4 Data Analysis", date: "Nov 04, 2023" },
            { category: "Product", title: "Introducing the Kiolyn Hardware Ecosystem", date: "Dec 01, 2023" }
          ].map((post, i) => (
            <FadeIn key={i} delay={i * 150} className="group cursor-pointer flex flex-col">
              <div className="aspect-[4/3] bg-border mb-6 overflow-hidden relative">
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-secondary group-hover:scale-105 transition-transform duration-700 ease-in-out" />
              </div>
              <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3">
                <span>{post.category}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>{post.date}</span>
              </div>
              <h3 className="text-2xl font-serif group-hover:text-primary transition-colors leading-snug">
                {post.title}
              </h3>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
