import { FadeIn } from "@/components/ui/FadeIn";

const categories = [
  {
    title: "Food & Beverage",
    image: `${import.meta.env.BASE_URL}images/biz-food.png`,
  },
  {
    title: "Retail",
    image: `${import.meta.env.BASE_URL}images/biz-retail.png`,
  },
  {
    title: "Beauty & Wellness",
    image: `${import.meta.env.BASE_URL}images/biz-beauty.png`,
  },
  {
    title: "Services",
    image: `${import.meta.env.BASE_URL}images/biz-services.png`,
  },
  {
    title: "Others",
    image: null,
    gradient: "bg-gradient-to-br from-[#018B8F] via-[#026B6F] to-[#0a1e1f]",
  },
];

export function BusinessTypes() {
  return (
    <section id="business-types" className="py-32 bg-white text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.2] mb-6">
              Built for every business
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              From restaurants to retail, our platform adapts to the way you work.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {categories.map((cat, i) => (
            <FadeIn key={i} delay={150 + i * 100}>
              <a
                href="#platform"
                className="group relative block aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
              >
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className={`absolute inset-0 ${cat.gradient} transition-transform duration-700 ease-out group-hover:scale-105`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/50 group-hover:via-black/10" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-white leading-tight mb-3">
                    {cat.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 group-hover:text-white transition-all duration-300 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    Learn more
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
