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
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] xl:grid-cols-[440px_1fr] gap-12 lg:gap-16 items-center">
          <div className="pt-4 lg:pt-8">
            <h2 className="text-[2rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.2] font-bold tracking-[-0.02em] text-foreground mb-4 whitespace-nowrap" style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}>
              One system for every business
            </h2>
            <p className="text-base md:text-[17px] leading-[1.55] font-normal text-black/70 mb-10 max-w-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              Manage everything in one place, no matter your industry.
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

          <div className="min-w-0 lg:max-w-[88%] lg:ml-auto">
            <div className="w-full rounded-3xl overflow-hidden shadow-xl shadow-black/[0.08] border border-black/[0.04] bg-black aspect-video">
              <video
                className="w-full h-full block object-cover"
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
