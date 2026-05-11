import { useState, useEffect } from "react";
import {
  Utensils,
  Sparkles,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Headphones,
  TrendingUp,
  Activity,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import foodPosImage from "@assets/image_1778239887558.png";
import foodKitchenImage from "@assets/image_1778240003684.png";
import beautyCustomerListImage from "@assets/image_1778483860183.png";
import beautyBookingImage from "@assets/image_1778319760807.png";
import othersDashboardImage from "@assets/image_1776763039832.png";

type FeatureMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "imageSlider"; images: { src: string; alt: string }[] }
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
      "Flexible tools for ordering, payments, kitchen operations, and delivery management for modern restaurants. Keep orders flowing automatically between online channels, front-of-house, and the kitchen in one connected system.",
    closing: "Easily manage key functions like:",
    bullets: [
      "Payments across multiple channels",
      "Online and in-store ordering",
      "Unified front-of-house and kitchen systems",
    ],
    media: {
      type: "imageSlider",
      images: [
        { src: foodPosImage, alt: "Kiolyn restaurant POS dine-in floor view" },
        { src: foodKitchenImage, alt: "Kiolyn Kitchen Display System with active orders" },
      ],
    },
  },
  {
    key: "beauty",
    label: "Beauty & Wellness",
    icon: <Sparkles size={18} />,
    content:
      "Let customers book services and appointments online with a simple and convenient experience. Stay on top of your salon's daily performance, staff activity, and service quality in one system.",
    closing: "Access essential features such as:",
    bullets: [
      "Real-time appointment booking and scheduling",
      "Staff performance and service reporting",
      "Automatic time tracking, payroll, and tip calculations",
    ],
    media: {
      type: "imageSlider",
      images: [
        { src: beautyBookingImage, alt: "Kiolyn Beauty & Wellness booking management dashboard" },
        { src: beautyCustomerListImage, alt: "Kiolyn Beauty & Wellness customer list" },
      ],
    },
  },
  {
    key: "retail",
    label: "Retail",
    icon: <ShoppingBag size={18} />,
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
  const [slideIndex, setSlideIndex] = useState(0);
  const active = features.find((f) => f.key === activeKey) ?? features[0];
  const activeMedia = active.media ?? {
    type: "image" as const,
    src: foodPosImage,
    alt: "Kiolyn POS",
  };

  useEffect(() => {
    setSlideIndex(0);
  }, [activeKey]);

  useEffect(() => {
    if (activeMedia.type !== "imageSlider") return;
    const total = activeMedia.images.length;
    if (total <= 1) return;
    const id = setInterval(() => {
      setSlideIndex((i) => (i + 1) % total);
    }, 3000);
    return () => clearInterval(id);
  }, [activeMedia]);

  const sliderImages =
    activeMedia.type === "imageSlider" ? activeMedia.images : null;
  const sizerSrc =
    activeMedia.type === "image"
      ? activeMedia.src
      : activeMedia.type === "imageSlider"
      ? activeMedia.images[Math.min(slideIndex, activeMedia.images.length - 1)].src
      : null;
  const currentSlide = sliderImages
    ? sliderImages[Math.min(slideIndex, sliderImages.length - 1)]
    : null;

  return (
    <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-24 bg-[#f7f8fa]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(1,139,143,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(1,139,143,0.04),transparent_50%)]" />

      {/* Decorative dotted matrix — top right above product image */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-8 right-10 lg:right-16 xl:right-24 w-[140px] h-[56px] opacity-50 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(1,139,143,0.28) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Decorative dotted matrix — bottom right corner */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute bottom-6 right-6 lg:right-12 xl:right-16 w-[180px] h-[72px] opacity-45 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(1,139,143,0.28) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />
      <div className="relative z-10 w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-14 items-stretch">
          <div className="lg:pr-4 xl:pr-8">
            {/* Eyebrow feature pills */}
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-primary/15 pl-2 pr-3 py-1 text-[12px] font-semibold text-primary shadow-[0_4px_14px_-4px_rgba(1,139,143,0.18)]">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/10">
                  <Sparkles size={11} strokeWidth={2.4} className="text-primary" />
                </span>
                Built for hospitality & retail
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-black/[0.08] px-3 py-1 text-[12px] font-medium text-black/65">
                POS
                <span className="text-black/25">·</span>
                Kiosk
                <span className="text-black/25">·</span>
                KDS
              </span>
            </div>

            <h2
              className="text-[2.6rem] md:text-[3rem] lg:text-[3.2rem] xl:text-[3.5rem] leading-[1.05] tracking-[0.01em] text-foreground mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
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

            {/* Icon-based benefit list */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                { icon: ShieldCheck, label: "PCI DSS compliant" },
                { icon: Zap, label: "Setup in 24 hours" },
                { icon: Headphones, label: "24/7 expert support" },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-black/65"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary">
                    <Icon size={13} strokeWidth={2.2} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 w-full flex flex-col justify-center items-center lg:h-full relative">
            {/* Floating callout card — live metric, top-left of dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute -top-2 -left-2 xl:-left-6 z-20 pointer-events-none"
            >
              <div className="bg-white/90 backdrop-blur-xl border border-white/70 rounded-2xl shadow-[0_18px_50px_-15px_rgba(1,139,143,0.25),0_4px_14px_-4px_rgba(0,0,0,0.08)] px-4 py-3 min-w-[220px]">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <Activity size={15} className="text-emerald-600" strokeWidth={2.2} />
                  </div>
                  <div>
                    <div className="text-[10.5px] font-semibold text-emerald-600 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                      </span>
                      Live Sales
                    </div>
                    <div className="text-[10px] text-black/50">Today · in-store</div>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div className="text-[22px] font-bold text-foreground tracking-tight leading-none">
                    $12,486
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5">
                    <TrendingUp size={11} strokeWidth={2.5} />
                    +18%
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating rating chip — bottom-right of dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex absolute -bottom-3 -right-2 xl:-right-6 z-20 pointer-events-none bg-white/90 backdrop-blur-xl border border-white/70 rounded-xl shadow-[0_12px_32px_-10px_rgba(0,0,0,0.14)] px-3.5 py-2.5 items-center gap-2"
            >
              <div className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    size={11}
                    className="fill-amber-400 text-amber-400"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <div className="text-[11.5px] font-semibold text-foreground">4.9</div>
              <div className="text-[10.5px] text-black/50">· 1,200+ businesses</div>
            </motion.div>

            <div className="relative w-full max-w-[900px] lg:max-w-[1000px] xl:max-w-[1100px] rounded-3xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.16),0_12px_30px_-10px_rgba(0,0,0,0.08)] border border-black/[0.04] bg-[#f0f1f3]">
              {sizerSrc ? (
                <img
                  src={sizerSrc}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto object-contain block invisible"
                />
              ) : (
                <video
                  src={(activeMedia as { type: "video"; src: string }).src}
                  muted
                  playsInline
                  className="w-full h-auto object-contain block invisible"
                />
              )}
              <AnimatePresence initial={false} mode="wait">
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
                ) : activeMedia.type === "imageSlider" && currentSlide ? (
                  <motion.img
                    key={`${active.key}-${slideIndex}`}
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-contain block will-change-transform"
                  />
                ) : (
                  <motion.video
                    key={active.key}
                    src={(activeMedia as { type: "video"; src: string }).src}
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

            {/* asymmetrical balance spacer for floating chips */}
            {sliderImages && sliderImages.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-5">
                {sliderImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlideIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      i === slideIndex
                        ? "h-2 w-6 bg-primary"
                        : "h-2 w-2 bg-black/15 hover:bg-black/30"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom feature strip — trusted-by quick badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 lg:mt-16"
        >
          <div className="bg-white/85 backdrop-blur-xl border border-black/[0.06] rounded-2xl shadow-[0_10px_30px_-12px_rgba(0,0,0,0.08)] px-5 lg:px-7 py-4 inline-flex flex-wrap items-center gap-x-7 gap-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/40 pr-2 border-r border-black/10">
              Trusted by
            </div>
            {[
              { num: "1,200+", label: "businesses" },
              { num: "5M+", label: "transactions / mo" },
              { num: "99.9%", label: "uptime SLA" },
              { num: "EMV", label: "certified" },
            ].map((s) => (
              <div key={s.label} className="inline-flex items-baseline gap-1.5">
                <span className="text-[14px] font-bold text-foreground tracking-tight">
                  {s.num}
                </span>
                <span className="text-[12px] text-black/55">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
