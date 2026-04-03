import { FadeIn } from "@/components/ui/FadeIn";

export function Customer() {
  return (
    <section id="customer" className="py-32 bg-muted text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.2] mb-6">
            Trusted by those who <br className="hidden md:block"/> dictate culture.
          </h2>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            From Michelin-starred restaurants to flagship retail stores, the world's most considered brands run on Kiolyn.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { quote: "Kiolyn feels less like software and more like an extension of our hospitality. It's invisible when we don't need it, and immensely powerful when we do.", author: "Elena R.", role: "Founder, Omakase Group" },
            { quote: "We replaced four different systems with Kiolyn. The elegance of having our inventory, staff, and payments speaking the same language is profound.", author: "Marcus T.", role: "Director of Ops, Atelier" },
            { quote: "It's rare to find enterprise software that actually cares about typography, whitespace, and user experience. Kiolyn is a masterpiece.", author: "Sarah V.", role: "CEO, The Modernist" }
          ].map((testimonial, i) => (
            <FadeIn key={i} delay={200 * i} className="bg-white p-10 border border-border flex flex-col h-full">
              <div className="text-primary mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L16.41 14.596H11.597V3H21V10.81L18.053 21H14.017ZM5.017 21L7.41 14.596H2.597V3H12V10.81L9.053 21H5.017Z" />
                </svg>
              </div>
              <p className="font-serif text-lg leading-relaxed mb-10 flex-grow">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-medium">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground font-light">{testimonial.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
