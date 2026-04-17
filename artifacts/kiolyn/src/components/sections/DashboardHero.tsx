import { useState } from "react";
import { Plus, Minus, Users, TrendingUp, Wallet, Plug } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    key: "team",
    label: "Manage your team",
    icon: <Users size={18} />,
    content: "Assign roles, track shifts, and monitor staff performance from a single dashboard. Keep your team aligned and productive.",
  },
  {
    key: "customers",
    label: "Grow your customer base",
    icon: <TrendingUp size={18} />,
    content: "Build loyalty programs, capture customer data, and send targeted promotions to keep customers coming back.",
  },
  {
    key: "cashflow",
    label: "Control your cash flow",
    icon: <Wallet size={18} />,
    content: "Track revenue, monitor expenses, and generate real-time financial reports so you always know where your business stands.",
  },
  {
    key: "apps",
    label: "Connect your favorite apps",
    icon: <Plug size={18} />,
    content: "Integrate with accounting, delivery, marketing, and more. Kiolyn works seamlessly with the tools you already use.",
  },
];

export function DashboardHero() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (key: string) => {
    setExpanded(expanded === key ? null : key);
  };

  return (
    <section className="relative py-20 lg:py-28 bg-[#f7f8fa] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(1,139,143,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(1,139,143,0.04),transparent_50%)]" />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[480px_1fr] gap-12 lg:gap-16 items-center">
          <div className="pt-4 lg:pt-8">
            <h2 className="text-[2rem] md:text-[2.4rem] lg:text-[2.7rem] leading-[1.2] font-bold tracking-[-0.02em] text-foreground mb-5" style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}>
              Simple management with an optimized interface
            </h2>
            <p className="text-[17px] md:text-[18px] leading-[1.55] font-medium text-black/70 mb-10 max-w-[440px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Streamline your daily operations with a clean, intuitive POS interface designed to help you work faster and stay in control.
            </p>

            <div className="border-t border-black/[0.06]">
              {features.map((item) => (
                <div key={item.key} className="border-b border-black/[0.06]">
                  <button
                    onClick={() => toggle(item.key)}
                    className="w-full flex items-center justify-between py-4 group text-left cursor-pointer hover:bg-white/60 transition-colors duration-200 px-1 rounded-lg"
                  >
                    <span className="text-[15px] font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.label}
                    </span>
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      {expanded === item.key ? (
                        <Minus size={16} className="text-primary" />
                      ) : (
                        <Plus size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === item.key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-black/60 leading-relaxed pb-4 px-1 max-w-[380px]">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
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
