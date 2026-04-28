import { Activity, LayoutGrid, ListChecks, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@assets/image_1777025057839_transparent.png";

const features = [
  {
    icon: Activity,
    title: "Real-time visibility",
    description: "Orders appear instantly as they're placed.",
  },
  {
    icon: LayoutGrid,
    title: "Smart organization",
    description: "Orders are grouped by status and priority.",
  },
  {
    icon: ListChecks,
    title: "Easy tracking",
    description: "Track preparation time and order progress.",
  },
  {
    icon: ShieldCheck,
    title: "Fewer mistakes",
    description: "Clear display reduces missed or duplicate orders.",
  },
];

interface KitchenClaritySectionProps {
  withTopPadding?: boolean;
}

export function KitchenClaritySection({ withTopPadding = false }: KitchenClaritySectionProps) {
  return (
    <section
      data-testid="section-kitchen-clarity"
      className={[
        "relative overflow-hidden bg-[#f6fbfb]",
        withTopPadding ? "pt-32 md:pt-36 lg:pt-40 pb-20 md:pb-28" : "py-20 md:py-28 lg:py-32",
      ].join(" ")}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(1,139,143,0.09),transparent_60%)]"
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Headline + subtitle (mobile order 1, desktop col 1 row 1) */}
          <FadeIn className="order-1 lg:col-start-1 lg:row-start-1">
            <h2
              data-testid="kitchen-clarity-headline"
              className="text-[2.4rem] md:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[0.005em] text-foreground"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ALL ORDERS.<br />
              ONE PLACE.<br />
              <span className="text-primary">TOTAL KITCHEN CLARITY.</span>
            </h2>
            <p className="mt-5 text-[16px] md:text-[17px] leading-[1.6] text-black/65 max-w-xl">
              From kiosk, online ordering, dine-in, and delivery — every order
              flows into one kitchen display. Cook smarter. Serve faster.
            </p>
          </FadeIn>

          {/* Kiosk image (mobile order 2, desktop col 2 spanning both rows) */}
          <FadeIn
            direction="right"
            className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 flex flex-col items-center justify-center"
          >
            <img
              src={kioskImage}
              alt="Kiolyn self-service kiosk"
              data-testid="kitchen-clarity-kiosk-image"
              className="w-full max-w-[420px] md:max-w-[480px] lg:max-w-[520px] h-auto object-contain"
              style={{
                filter:
                  "drop-shadow(0 30px 50px rgba(0,0,0,0.14)) drop-shadow(0 10px 20px rgba(0,0,0,0.06))",
              }}
            />
            <p
              data-testid="kitchen-clarity-kiosk-label"
              className="mt-5 text-[12px] md:text-[13px] font-semibold tracking-[0.2em] uppercase text-primary"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.2em" }}
            >
              Self-service Kiosk
            </p>
          </FadeIn>

          {/* Features list (mobile order 3, desktop col 1 row 2) */}
          <FadeIn className="order-3 lg:col-start-1 lg:row-start-2">
            <ul className="space-y-5 md:space-y-6">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <li
                    key={f.title}
                    data-testid={`kitchen-clarity-feature-${i}`}
                    className="flex items-start gap-4"
                  >
                    <span className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-foreground mb-1">
                        {f.title}
                      </h3>
                      <p className="text-[14px] leading-[1.55] text-black/60">
                        {f.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
