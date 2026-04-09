import { useState } from "react";
import {
  Utensils,
  ShoppingBag,
  Sparkles,
  Briefcase,
} from "lucide-react";

type IndustryKey = "food" | "retail" | "beauty" | "services";

const tabs: { key: IndustryKey; label: string; icon: React.ReactNode }[] = [
  { key: "food", label: "Food & Beverage", icon: <Utensils size={16} /> },
  { key: "retail", label: "Retail", icon: <ShoppingBag size={16} /> },
  { key: "beauty", label: "Beauty & Wellness", icon: <Sparkles size={16} /> },
  { key: "services", label: "Services", icon: <Briefcase size={16} /> },
];

export function DashboardHero() {
  const [active, setActive] = useState<IndustryKey>("food");

  return (
    <section className="relative py-20 lg:py-28 bg-[#f7f8fa] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(1,139,143,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(1,139,143,0.04),transparent_50%)]" />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] xl:grid-cols-[440px_1fr] gap-12 lg:gap-16 items-start">
          <div className="pt-4 lg:pt-8">
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.15] text-foreground mb-5">
              Your business,<br />
              <em className="italic text-primary">at a glance.</em>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10 max-w-sm">
              Manage and sell across multiple channels with a smart POS system optimized for any business model.
            </p>

            <div className="flex flex-col gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={`flex items-center gap-3 px-5 py-3.5 rounded-xl text-left text-sm font-medium transition-all duration-300 ${
                    active === tab.key
                      ? "bg-white text-foreground shadow-md shadow-black/[0.06] border border-black/[0.04]"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/60"
                  }`}
                >
                  <span className={active === tab.key ? "text-primary" : "text-muted-foreground/60"}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 flex items-stretch">
            <div className="w-full rounded-3xl overflow-hidden shadow-xl shadow-black/[0.08] border border-black/[0.04] bg-black">
              <video
                className="w-full h-full block object-cover min-h-[400px] lg:min-h-[500px]"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src={`${import.meta.env.BASE_URL}videos/pos-demo-right.mp4`} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
