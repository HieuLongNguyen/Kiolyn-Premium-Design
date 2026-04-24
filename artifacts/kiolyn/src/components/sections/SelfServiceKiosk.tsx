import {
  Zap,
  Settings2,
  CreditCard,
  RefreshCw,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@/assets/kiosk-transparent.png";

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
  {
    icon: TrendingUp,
    title: "Higher average order value",
    description:
      "Promote upgrades, combos, and add-ons at the right moment during checkout.",
  },
  {
    icon: Workflow,
    title: "Smoother operations",
    description:
      "Send orders directly to the kitchen or service team to reduce manual steps.",
  },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <div
      className="group h-full min-h-[180px] rounded-3xl p-7 transition-all duration-350 ease-out hover:-translate-y-1.5"
      style={{
        background: "rgba(255,255,255,0.94)",
        border: "1px solid rgba(255,255,255,0.35)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        <Icon size={20} strokeWidth={2} />
      </div>
      <h3 className="text-[15.5px] font-semibold text-[#0f1516] mb-1.5 tracking-[-0.005em]">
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
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        fontFamily: "'Inter', sans-serif",
        background:
          "radial-gradient(circle at 22% 48%, rgba(255,255,255,0.10), transparent 35%), radial-gradient(circle at 78% 18%, rgba(1,139,143,0.22), transparent 35%), linear-gradient(135deg, #111819 0%, #243033 45%, #0f1516 100%)",
      }}
    >
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <FadeIn direction="left">
            <div className="kiosk-wrapper group relative flex items-center justify-center py-6 min-h-[640px] overflow-visible">
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] pointer-events-none z-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.22), transparent 70%)",
                  filter: "blur(20px)",
                }}
              />
              <img
                src={kioskImage}
                alt="Kiolyn self-service kiosk"
                className="kiosk-image-dark relative z-10 w-auto max-w-none h-[600px] max-h-none object-contain block"
              />
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <span className="inline-block text-[11px] font-semibold tracking-[0.18em] uppercase text-primary mb-5">
                Kiosk Operations
              </span>
              <h2
                className="text-[2.4rem] md:text-[2.9rem] lg:text-[3.2rem] xl:text-[3.4rem] leading-[1.05] tracking-[0.005em] text-white mb-5"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Self-service kiosks built for faster operations
              </h2>
              <p className="text-[16px] md:text-[17px] leading-[1.6] text-white/70 max-w-xl mb-8">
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
