import { useState, useEffect, useRef } from "react";
import { Plus, Minus, Utensils, ShoppingBag, Sparkles, Briefcase, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
const foodPosImage = `${import.meta.env.BASE_URL}images/biz-food-pos.png`;

type Feature = {
  key: string;
  label: string;
  icon: React.ReactNode;
  content: string;
  bullets?: string[];
  closing?: string;
  image: { src: string; alt: string };
};

const defaultImage = {
  src: foodPosImage,
  alt: "Kiolyn POS interface",
};

const features: Feature[] = [
  {
    key: "food",
    label: "Food & Beverage",
    icon: <Utensils size={18} />,
    content:
      "Operate your restaurant more efficiently with a feature set built for quick-service, full-service, and bar environments. Connect your front-of-house and kitchen workflows seamlessly to speed up service and improve the overall customer experience.",
    closing: "Easily manage key functions like:",
    bullets: [
      "Rapid order input",
      "Table assignments and course sequencing",
      "Pre-authorized tabs for bar service",
    ],
    image: {
      src: foodPosImage,
      alt: "Kiolyn restaurant POS dine-in floor view",
    },
  },
  {
    key: "retail",
    label: "Retail",
    icon: <ShoppingBag size={18} />,
    content:
      "Enhance your POS with advanced inventory tools to efficiently run your retail business across multiple locations and sales channels. Access in-depth reports at any time to identify opportunities for growth.",
    closing: "Quickly take advantage of features such as:",
    bullets: [
      "Automatic low-stock notifications",
      "Seamless integration between in-store and online sales",
      "Detailed vendor performance reports",
    ],
    image: defaultImage,
  },
  {
    key: "beauty",
    label: "Beauty & Wellness",
    icon: <Sparkles size={18} />,
    content:
      "Provide a premium client experience with easy booking and rebooking options. Keep your team's schedules well-organized while minimizing gaps between appointments.",
    closing: "Access essential features such as:",
    bullets: [
      "Scheduling for classes and appointments",
      "Dedicated online booking platform",
      "Waitlist management and no-show safeguards",
    ],
    image: defaultImage,
  },
  {
    key: "services",
    label: "Services",
    icon: <Briefcase size={18} />,
    content:
      "Manage your business from anywhere with versatile invoicing tools designed to help you get paid faster. Stay on top of your work and present a polished, professional image—even for complex projects.",
    closing: "Easily handle key features such as:",
    bullets: [
      "Creating invoices and estimates",
      "Managing contracts",
      "Tracking payments in real time",
    ],
    image: defaultImage,
  },
  {
    key: "others",
    label: "Others",
    icon: <LayoutGrid size={18} />,
    content:
      "Use a complete set of essential POS tools to process payments quickly and efficiently. Set up items for any product or service, or enter custom amounts on the spot to complete transactions with ease.",
    closing: "Quickly access features such as:",
    bullets: [
      "Accepting payments in-store and remotely",
      "Managing inventory",
      "Generating sales reports",
    ],
    image: defaultImage,
  },
];

export function DashboardHero() {
  const [active, setActive] = useState<string>("food");
  const sectionRef = useRef<HTMLElement | null>(null);
  const userInteractedRef = useRef(false);

  const toggle = (key: string) => {
    userInteractedRef.current = true;
    setActive((prev) => (prev === key ? prev : key));
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !userInteractedRef.current) {
            setActive("food");
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeFeature = features.find((f) => f.key === active) ?? features[0];

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 bg-[#f7f8fa] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(1,139,143,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(1,139,143,0.04),transparent_50%)]" />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[480px_1fr] gap-12 lg:gap-16 items-center">
          <div className="pt-4 lg:pt-8">
            <h2
              className="text-[2rem] md:text-[2.4rem] lg:text-[2.7rem] leading-[1.2] font-bold tracking-[-0.02em] text-foreground mb-10 max-w-[460px]"
              style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}
            >
              Discover how our POS powers your business
            </h2>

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
                      {active === item.key ? (
                        <Minus size={16} className="text-primary" />
                      ) : (
                        <Plus size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {active === item.key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pt-1 px-2 max-w-[440px] space-y-4">
                          <p className="text-[14.5px] text-black/65 leading-[1.7] text-justify hyphens-auto">
                            {item.content}
                          </p>
                          {item.closing && (
                            <p className="text-[14.5px] text-black/70 leading-[1.7] font-medium">
                              {item.closing}
                            </p>
                          )}
                          {item.bullets && (
                            <ul className="text-[14px] text-black/60 leading-[1.65] space-y-2 pl-5 list-disc marker:text-primary/70">
                              {item.bullets.map((b) => (
                                <li key={b} className="pl-1">{b}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:max-w-[88%] lg:ml-auto">
            <div className="w-full rounded-3xl overflow-hidden shadow-xl shadow-black/[0.08] border border-black/[0.04] bg-[#f0f1f3] aspect-video relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeFeature.image.src + activeFeature.key}
                  src={activeFeature.image.src}
                  alt={activeFeature.image.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover block"
                  onError={() =>
                    console.error("[DashboardHero] image failed:", activeFeature.image.src)
                  }
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
