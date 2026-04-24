import {
  Zap,
  Settings2,
  CreditCard,
  RefreshCw,
  TrendingUp,
  ChefHat,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@assets/image_1777006861992.png";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const rightFeatures: Feature[] = [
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

const leftBottomFeatures: Feature[] = [
  {
    icon: TrendingUp,
    title: "Higher average order value",
    description:
      "Promote upgrades, combos, and add-ons at the right moment during checkout.",
  },
  {
    icon: ChefHat,
    title: "Smoother operations",
    description:
      "Send orders directly to the kitchen or service team to reduce manual steps.",
  },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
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
  );
}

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
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-12 xl:gap-16 items-start">
          <div className="flex flex-col gap-6">
            <FadeIn direction="left">
              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 -m-8 rounded-[3rem] pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(1,139,143,0.12) 0%, rgba(1,139,143,0) 65%)",
                    filter: "blur(30px)",
                  }}
                />
                <div className="relative w-full max-w-[520px] rounded-3xl overflow-hidden bg-white border border-black/[0.05] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.18)] p-3 flex items-center justify-center">
                  <img
                    src={kioskImage}
                    alt="Kiolyn self-service kiosk"
                    className="w-full h-auto max-h-[520px] object-contain rounded-2xl block"
                  />
                </div>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {leftBottomFeatures.map((feature, i) => (
                <FadeIn key={feature.title} delay={i * 80}>
                  <FeatureCard feature={feature} />
                </FadeIn>
              ))}
            </div>
          </div>

          <div>
            <FadeIn>
              <span className="inline-block text-[11px] font-semibold tracking-[0.18em] uppercase text-primary mb-5">
                Kiosk Operations
              </span>
              <h2
                className="text-[2.4rem] md:text-[2.9rem] lg:text-[3.2rem] xl:text-[3.4rem] leading-[1.05] tracking-[0.005em] text-foreground mb-5"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Trusted by those who dictate culture
              </h2>
              <p className="text-[16px] md:text-[17px] leading-[1.6] text-black/65 max-w-xl mb-8">
                Let customers order, customize, and pay on their own while your
                team focuses on service quality and fulfillment.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 mt-6">
              {rightFeatures.map((feature, i) => (
                <FadeIn key={feature.title} delay={i * 80}>
                  <FeatureCard feature={feature} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
