import { useState } from "react";
import { Utensils, ShoppingBag, Sparkles, Briefcase, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import foodPosImage from "@assets/8_(1)_1776743132694.png";
import beautyBookingImage from "@assets/image_1776762510622.png";
import retailDashboardImage from "@assets/image_1776762624302.png";
import servicesDashboardImage from "@assets/image_1776762786811.png";
import othersDashboardImage from "@assets/image_1776763039832.png";

type FeatureMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string };

type Feature = {
  key: string;
  label: string;
  icon: React.ReactNode;
  content: string;
  bullets?: string[];
  closing?: string;
  media?: FeatureMedia;
};

const defaultMedia: FeatureMedia = {
  type: "video",
  src: `${import.meta.env.BASE_URL}videos/pos-demo-right.mp4`,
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
    media: {
      type: "image",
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
    media: {
      type: "image",
      src: retailDashboardImage,
      alt: "Kiolyn Retail Dashboard with sales overview and top selling products",
    },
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
    media: {
      type: "image",
      src: beautyBookingImage,
      alt: "Kiolyn Beauty & Wellness booking management dashboard",
    },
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
    media: {
      type: "image",
      src: servicesDashboardImage,
      alt: "Kiolyn Service Dashboard with appointments and staff performance",
    },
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
    media: {
      type: "image",
      src: othersDashboardImage,
      alt: "Kiolyn Others dashboard with POS, inventory, and sales overview",
    },
  },
];

export function DashboardHero() {
  const [activeKey, setActiveKey] = useState<string>("food");
  const active = features.find((f) => f.key === activeKey) ?? features[0];
  const activeMedia = active.media ?? {
    type: "image" as const,
    src: foodPosImage,
    alt: "Kiolyn POS",
  };

  return (
    <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-24 bg-[#f7f8fa]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(1,139,143,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(1,139,143,0.04),transparent_50%)]" />
      <div className="relative z-10 w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-14 items-stretch">
          <div className="lg:pr-4 xl:pr-8">
            <h2
              className="text-[2rem] md:text-[2.3rem] lg:text-[2.4rem] xl:text-[2.6rem] leading-[1.2] font-bold tracking-[-0.02em] text-foreground mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Discover how our POS powers your business
            </h2>

            <div
              role="tablist"
              aria-label="Business types"
              className="flex flex-wrap gap-2.5 mb-8 md:mb-10"
            >
              {features.map((item) => {
                const isActive = item.key === activeKey;
                return (
                  <button
                    key={item.key}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveKey(item.key)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13.5px] transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-white border border-primary font-semibold shadow-sm shadow-primary/20"
                        : "bg-white text-foreground border border-black/[0.08] font-medium hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    <span className={isActive ? "text-white" : "text-primary"}>{item.icon}</span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="space-y-5"
                >
                  <h3 className="text-[1.4rem] md:text-[1.55rem] font-semibold text-foreground tracking-[-0.01em]">
                    {active.label}
                  </h3>
                  <p className="text-[15px] text-black/65 leading-[1.6] font-normal">
                    {active.content}
                  </p>
                  {active.closing && (
                    <p className="text-[15px] text-black/75 leading-[1.6] font-medium">
                      {active.closing}
                    </p>
                  )}
                  {active.bullets && (
                    <ul className="text-[14.5px] text-black/65 leading-[1.6] font-normal space-y-2 pl-5 list-disc marker:text-primary/70">
                      {active.bullets.map((b) => (
                        <li key={b} className="pl-1">{b}</li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="min-w-0 w-full flex justify-center items-center lg:h-full">
            <div className="relative w-full max-w-[680px] rounded-3xl overflow-hidden shadow-xl shadow-black/[0.08] border border-black/[0.04] bg-[#f0f1f3]">
              {activeMedia.type === "image" ? (
                <img
                  src={activeMedia.src}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto object-contain block invisible"
                />
              ) : (
                <video
                  src={activeMedia.src}
                  muted
                  playsInline
                  className="w-full h-auto object-contain block invisible"
                />
              )}
              <AnimatePresence initial={false}>
                {activeMedia.type === "image" ? (
                  <motion.img
                    key={active.key}
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-contain block will-change-transform"
                  />
                ) : (
                  <motion.video
                    key={active.key}
                    src={activeMedia.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-contain block will-change-transform"
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
