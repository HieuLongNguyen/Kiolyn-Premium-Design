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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { quote: "The best part is that whenever we have a question, we get an immediate response and the problem is solved. Same goes with customization—our requests unique to our restaurant are usually created and updated within a week!", author: "Sayoko" },
            { quote: "Kiolyn POS software helps us automate our order-taking and printing directly to the kitchen and bar. We can check our sales online and modify our menu right from the online platform. Adding and deleting employees is also quite easy to do.", author: "Dori" },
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
              <p className="font-medium">{testimonial.author}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
