import {
  Zap,
  Settings2,
  CreditCard,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { Link } from "wouter";
import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@assets/image_1777025057839_clean.png";

const features = [
  {
    icon: Zap,
    title: "Faster ordering",
    description:
      "Reduce waiting time by letting customers place orders directly from the kiosk.",
  },
  {
    icon: Settings2,
    title: "Easy customization",
    description:
      "Guests can choose add-ons, modifiers, and preferences without slowing down staff.",
  },
  {
    icon: CreditCard,
    title: "Seamless payments",
    description:
      "Accept card, tap, and digital payments directly through the kiosk experience.",
  },
  {
    icon: RefreshCw,
    title: "Real-time menu sync",
    description:
      "Update items, pricing, and availability instantly across your POS and kiosk.",
  },
];

export function SelfServiceKiosk() {
  return (
    <section
      id="kiosk"
      className="relative py-24 md:py-32 bg-[#f7f8fa] overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(1,139,143,0.05),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(1,139,143,0.04),transparent_55%)]" />

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 xl:gap-20 items-center">
          <FadeIn direction="left" className="order-2 lg:order-1">
            <div className="relative flex items-center justify-center bg-transparent">
              <img
                src={kioskImage}
                alt="Kiolyn self-service kiosk welcome screen"
                className="relative w-full max-w-[560px] h-auto object-contain block"
                style={{
                  filter:
                    "drop-shadow(0 24px 40px rgba(0,0,0,0.14)) drop-shadow(0 8px 16px rgba(0,0,0,0.06))",
                }}
              />
            </div>
          </FadeIn>

          <div className="order-1 lg:order-2">
            <FadeIn>
              <span className="inline-block text-[11px] font-semibold tracking-[0.18em] uppercase text-primary mb-5">
                Kiosk Operations
              </span>
              <h2
                className="text-[2.4rem] md:text-[2.9rem] lg:text-[3.2rem] xl:text-[3.4rem] leading-[1.05] tracking-[0.005em] text-foreground mb-5"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Self-service kiosks built for faster operations
              </h2>
              <p className="text-[16px] md:text-[17px] leading-[1.6] text-black/65 max-w-xl mb-10 md:mb-12">
                Let customers order, customize, and pay on their own while your
                team focuses on service quality and fulfillment.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <FadeIn key={feature.title} delay={i * 80}>
                    <div className="group h-full bg-white border border-black/[0.06] rounded-2xl p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(1,139,143,0.18)] hover:border-primary/30">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                        <Icon size={20} strokeWidth={2} />
                      </div>
                      <h3 className="text-[15.5px] font-semibold text-foreground mb-1.5 tracking-[-0.005em]">
                        {feature.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.55] text-black/60">
                        {feature.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>

            <FadeIn delay={features.length * 80}>
              <div className="mt-8 md:mt-10">
                <Link
                  href="/kiosk-how-it-works"
                  className="group inline-flex items-center gap-2 text-[14px] font-semibold text-primary transition-colors duration-200 hover:text-primary/80"
                  data-testid="link-kiosk-how-it-works"
                >
                  How it works
                  <ArrowRight
                    size={16}
                    strokeWidth={2.25}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
