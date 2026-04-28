import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo, type Variants } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bike,
  ChefHat,
  Globe,
  LayoutGrid,
  ListChecks,
  Monitor,
  Phone,
  RefreshCw,
  ShieldCheck,
  Smile,
  Store,
  Zap,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@assets/image_1777025057839_transparent.png";
import posDashboardImage from "@assets/image_1777371450311.png";
import kdsDisplayImage from "@assets/image_1777371675247.png";

/* ----------------------------- Shared data ----------------------------- */

const benefits = [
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

const orderSources = [
  { icon: Monitor, label: "Self-service Kiosk" },
  { icon: Globe, label: "Online Ordering" },
  { icon: Store, label: "Dine-in (POS)" },
  { icon: Bike, label: "Delivery Apps" },
  { icon: Phone, label: "Phone Orders" },
];

/* ----------------------------- Animation ----------------------------- */

const SLIDE_EASE = [0.16, 1, 0.3, 1] as const;

const slideVariants: Variants = {
  enter: (dir: 1 | -1) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: SLIDE_EASE },
  },
  exit: (dir: 1 | -1) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    transition: { duration: 0.4, ease: SLIDE_EASE },
  }),
};

/* ----------------------------- Section ----------------------------- */

interface KitchenClaritySectionProps {
  withTopPadding?: boolean;
}

const slides = [
  { id: "kitchen-clarity", render: () => <SlideKitchenClarity /> },
  { id: "order-sources", render: () => <SlideOrderSources /> },
  { id: "kitchen-display", render: () => <SlideKitchenDisplay /> },
];

export function KitchenClaritySection({ withTopPadding = false }: KitchenClaritySectionProps) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const suppressDragRef = useRef(false);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, next));
      if (clamped === active) return;
      setDirection(clamped > active ? 1 : -1);
      setActive(clamped);
    },
    [active],
  );

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Keyboard navigation when carousel region is focused / hovered
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    node.addEventListener("keydown", onKey);
    return () => node.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (suppressDragRef.current) {
      suppressDragRef.current = false;
      return;
    }
    const threshold = 90;
    const velocity = Math.abs(info.velocity.x);
    if (info.offset.x < -threshold && velocity > 50) goNext();
    else if (info.offset.x > threshold && velocity > 50) goPrev();
  };

  return (
    <section
      data-testid="section-kitchen-clarity"
      className={[
        "relative overflow-hidden bg-[#f6fbfb]",
        withTopPadding ? "pt-32 md:pt-36 lg:pt-40 pb-20 md:pb-24" : "py-20 md:py-24 lg:py-28",
      ].join(" ")}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(1,139,143,0.09),transparent_60%)]"
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12 max-w-6xl">
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Kiosk workflow carousel"
          className="relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6fbfb] rounded-2xl"
        >
          {/* Live region for slide change announcements */}
          <p className="sr-only" aria-live="polite">
            Slide {active + 1} of {slides.length}
          </p>

          {/* Slide stage */}
          <div className="relative overflow-hidden">
            <AnimatePresence custom={direction} initial={false} mode="wait">
              <motion.div
                key={slides[active].id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${active + 1} of ${slides.length}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragStart={(e) => {
                  // If drag originates inside an opt-out element (e.g. horizontally
                  // scrollable rows), suppress the slide-change side-effect.
                  const target = e.target as HTMLElement | null;
                  if (target && target.closest('[data-no-drag="true"]')) {
                    suppressDragRef.current = true;
                  }
                }}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing"
              >
                {slides[active].render()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left arrow */}
          {active > 0 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              data-testid="kitchen-clarity-prev"
              className="hidden md:flex absolute left-[-8px] lg:left-[-22px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/[0.06] text-foreground/70 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 hover:text-foreground hover:border-primary/30 hover:shadow-[0_12px_28px_-10px_rgba(1,139,143,0.25)] hover:-translate-y-[calc(50%+2px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <ArrowLeft size={18} strokeWidth={2.25} />
            </button>
          )}

          {/* Right arrow */}
          {active < slides.length - 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              data-testid="kitchen-clarity-next"
              className="hidden md:flex absolute right-[-8px] lg:right-[-22px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-primary text-white shadow-[0_10px_28px_-8px_rgba(1,139,143,0.55)] transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_14px_32px_-8px_rgba(1,139,143,0.65)] hover:-translate-y-[calc(50%+2px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <ArrowRight size={18} strokeWidth={2.25} />
            </button>
          )}
        </div>

        {/* Dots + mobile arrows */}
        <div className="mt-10 md:mt-12 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={goPrev}
            disabled={active === 0}
            aria-label="Previous slide"
            data-testid="kitchen-clarity-prev-mobile"
            className="md:hidden flex w-10 h-10 items-center justify-center rounded-full border border-black/[0.08] bg-white text-foreground/70 shadow-sm transition-all duration-300 hover:text-foreground hover:border-primary/30 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft size={16} strokeWidth={2.25} />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  data-testid={`kitchen-clarity-dot-${i}`}
                  className={[
                    "h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6fbfb]",
                    isActive ? "w-7 bg-primary" : "w-1.5 bg-black/15 hover:bg-black/30",
                  ].join(" ")}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={active === slides.length - 1}
            aria-label="Next slide"
            data-testid="kitchen-clarity-next-mobile"
            className="md:hidden flex w-10 h-10 items-center justify-center rounded-full bg-primary text-white shadow-sm transition-all duration-300 hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowRight size={16} strokeWidth={2.25} />
          </button>
        </div>
      </div>

      {/* Static "How it works" summary strip — persistent across slides.
          Wider than the carousel container per design spec. */}
      <div className="container relative z-10 mx-auto px-6 md:px-10 mt-12 md:mt-16 max-w-[1360px]">
        <HowItWorksSummary />
      </div>
    </section>
  );
}

/* ---------------------- How it works summary strip ---------------------- */

const howItWorksSteps = [
  {
    icon: Store,
    title: "ORDER ANYWHERE",
    desc: "Customers order via kiosk, online, dine-in, or delivery.",
  },
  {
    icon: Zap,
    title: "ORDERS SYNC INSTANTLY",
    desc: "All orders are sent to the system in real-time.",
  },
  {
    icon: Monitor,
    title: "DISPLAY IN KITCHEN",
    desc: "Kitchen Display organizes and shows orders clearly.",
  },
  {
    icon: ChefHat,
    title: "COOK & SERVE",
    desc: "Your team prepares with confidence.",
  },
  {
    icon: Smile,
    title: "HAPPY CUSTOMERS",
    desc: "Better service, less wait, more satisfaction.",
  },
] as const;

const valueItems = [
  {
    icon: LayoutGrid,
    title: "Unified Platform",
    desc: "All channels in one system",
  },
  {
    icon: RefreshCw,
    title: "Real-time Sync",
    desc: "No delays, no manual input",
  },
  {
    icon: ShieldCheck,
    title: "Fewer Errors",
    desc: "Reduce missed or duplicate orders",
  },
  {
    icon: BarChart3,
    title: "Data Insights",
    desc: "Smarter decisions for your business",
  },
] as const;

function HowItWorksSummary() {
  return (
    <div
      data-testid="how-it-works-summary"
      className="bg-white rounded-[18px] border border-black/[0.06] shadow-[0_18px_44px_-22px_rgba(0,0,0,0.18)] px-5 py-5 md:px-7 md:py-[22px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1px_1fr] gap-6 lg:gap-7 items-center">
        {/* Left: process flow */}
        <div data-testid="how-it-works-flow" className="min-w-0">
          <h3
            className="text-[1.25rem] md:text-[1.4rem] tracking-[0.02em] text-foreground leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            HOW IT WORKS
          </h3>

          {/* Horizontal steps row with arrows between */}
          <div className="mt-4 flex items-center gap-3 lg:gap-3.5 overflow-x-auto lg:overflow-visible -mx-1 px-1" data-no-drag="true">
            {howItWorksSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Fragment key={step.title}>
                  <div
                    data-testid={`how-it-works-step-${i}`}
                    className="flex items-start gap-2.5 lg:flex-1 lg:min-w-0 shrink-0 lg:shrink w-[210px] lg:w-auto"
                  >
                    <span
                      aria-hidden
                      className="shrink-0 inline-flex items-center justify-center w-[42px] h-[42px] rounded-[10px] bg-primary/10 text-primary ring-1 ring-primary/15"
                    >
                      <Icon size={17} strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <p
                        className="text-[11px] font-semibold tracking-[0.06em] text-primary uppercase leading-[1.1]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {step.title}
                      </p>
                      <p
                        className="mt-1 text-[12px] leading-[1.35] text-black/55"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {i < howItWorksSteps.length - 1 && (
                    <ArrowRight
                      aria-hidden
                      size={16}
                      strokeWidth={2.25}
                      className="shrink-0 text-primary/75 self-center"
                      data-testid={`how-it-works-arrow-${i}`}
                    />
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>

        {/* Vertical divider (desktop) / horizontal (mobile) */}
        <div aria-hidden className="hidden lg:block w-px self-stretch bg-black/[0.07]" />
        <div aria-hidden className="lg:hidden h-px w-full bg-black/[0.07]" />

        {/* Right: value summary */}
        <div data-testid="how-it-works-values" className="min-w-0">
          <h3
            className="text-[1.1rem] md:text-[1.2rem] tracking-[0.02em] text-foreground leading-[1.1]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            ONE SYSTEM. EVERY ORDER. <span className="text-primary">TOTAL CONTROL.</span>
          </h3>
          <p
            className="mt-1.5 text-[12.5px] text-black/60 leading-snug"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Kiolyn connects your front-of-house and kitchen seamlessly.
          </p>

          <ul className="mt-3 grid grid-cols-2 gap-y-3.5 gap-x-[18px]">
            {valueItems.map((v, i) => {
              const Icon = v.icon;
              return (
                <li
                  key={v.title}
                  data-testid={`how-it-works-value-${i}`}
                  className="flex items-start gap-2.5 min-w-0"
                >
                  <span
                    aria-hidden
                    className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15"
                  >
                    <Icon size={13} strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p
                      className="text-[12.5px] font-semibold text-foreground leading-tight"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {v.title}
                    </p>
                    <p
                      className="mt-0.5 text-[11.5px] text-black/55 leading-snug"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Slide 1 ----------------------------- */

function SlideKitchenClarity() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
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
          className="mt-5 text-[12px] md:text-[13px] font-semibold uppercase text-primary"
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.2em" }}
        >
          Self-service Kiosk
        </p>
      </FadeIn>

      <FadeIn className="order-3 lg:col-start-1 lg:row-start-2">
        <ul className="space-y-5 md:space-y-6">
          {benefits.map((f, i) => {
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
  );
}

/* ----------------------------- Slide 2 ----------------------------- */

function SlideOrderSources() {
  return (
    <div data-testid="slide-order-sources" className="flex flex-col gap-8 md:gap-10">
      {/* Heading */}
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary mb-3">
          How orders flow
        </p>
        <h2
          className="text-[2rem] md:text-[2.6rem] lg:text-[3rem] leading-[1.02] tracking-[0.005em] text-foreground"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          All order <span className="text-primary">sources</span>
        </h2>
      </div>

      {/* Source cards row */}
      <div
        data-no-drag="true"
        className="-mx-6 md:mx-0 overflow-x-auto md:overflow-visible scrollbar-hide"
      >
        <div className="px-6 md:px-0 flex md:grid md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 min-w-max md:min-w-0 justify-center md:justify-items-center">
          {orderSources.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeIn
                key={s.label}
                delay={i * 60}
                className="w-[140px] md:w-full md:max-w-[180px]"
              >
                <div
                  data-testid={`source-card-${i}`}
                  className="group h-full bg-white border border-black/[0.06] rounded-2xl p-4 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.1)] transition-all duration-300 hover:border-primary/25 hover:shadow-[0_10px_24px_-12px_rgba(1,139,143,0.25)] hover:-translate-y-0.5"
                >
                  <div className="flex flex-col items-center text-center gap-2.5">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <p className="text-[12.5px] font-semibold text-foreground leading-tight tracking-[-0.005em]">
                      {s.label}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* Connector funnel — only when source row is a single line (lg+) */}
      <div className="hidden lg:flex justify-center" aria-hidden>
        <FlowConnector />
      </div>

      {/* POS Dashboard centered */}
      <FadeIn className="flex justify-center">
        <div className="w-full max-w-[760px]">
          <img
            src={posDashboardImage}
            alt="Kiolyn POS pickup dashboard showing live order list"
            data-testid="pos-dashboard-image"
            className="block w-full h-auto"
            style={{
              objectFit: "contain",
              borderRadius: "18px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.12)",
            }}
          />

          {/* All orders sync label */}
          <div className="mt-7 flex flex-col items-center text-center">
            <span
              data-testid="sync-icon-badge"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white shadow-[0_10px_24px_-8px_rgba(1,139,143,0.55)]"
            >
              <Zap size={20} strokeWidth={2.25} />
            </span>
            <h3
              className="mt-3 text-[1.4rem] md:text-[1.6rem] tracking-[0.01em] text-foreground"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ALL ORDERS SYNC
            </h3>
            <p className="text-[13.5px] text-black/55 mt-1">
              Instantly &amp; Automatically
            </p>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

/* ----------------------------- Sub-components ----------------------------- */

function FlowConnector() {
  // Decorative funnel: 5 thin dotted teal lines converging to a center down-arrow
  return (
    <svg
      width="320"
      height="60"
      viewBox="0 0 320 60"
      fill="none"
      className="text-primary/40"
    >
      {[
        { x: 30 },
        { x: 100 },
        { x: 160 },
        { x: 220 },
        { x: 290 },
      ].map((p, i) => (
        <path
          key={i}
          d={`M ${p.x} 4 Q ${p.x} 30 160 44`}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="2 4"
          strokeLinecap="round"
        />
      ))}
      {/* Down arrow */}
      <path
        d="M 154 44 L 160 52 L 166 44"
        stroke="rgb(1,139,143)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function PosDashboardMockup() {
  const orders = [
    { id: "#1042", channel: "Kiosk", items: "3 items", status: "New", tone: "primary" as const },
    { id: "#1041", channel: "Online", items: "2 items", status: "In Prep", tone: "amber" as const },
    { id: "#1040", channel: "Dine-in T7", items: "5 items", status: "In Prep", tone: "amber" as const },
    { id: "#1039", channel: "Delivery", items: "1 item", status: "Ready", tone: "emerald" as const },
  ];

  const toneStyles: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div
      data-testid="pos-dashboard-mockup"
      className="relative rounded-2xl border border-black/[0.06] bg-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.22)] overflow-hidden"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-black/[0.05] bg-[#fafbfc] px-4 md:px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <p className="text-[11.5px] font-semibold text-foreground/70">
          Kiolyn POS · Order Hub
        </p>
        <span className="flex items-center gap-1.5 text-[10.5px] text-black/45">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]" />
          Live
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 px-4 md:px-5 pt-4">
        {[
          { label: "New", value: "12", tone: "text-primary" },
          { label: "In Prep", value: "8", tone: "text-amber-600" },
          { label: "Ready", value: "5", tone: "text-emerald-600" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-black/[0.05] bg-[#fafbfc] px-3 py-2.5"
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-black/45">
              {s.label}
            </p>
            <p className={`text-lg font-semibold ${s.tone}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Order list */}
      <div className="px-4 md:px-5 py-4 space-y-2">
        {orders.map((o, i) => (
          <motion.div
            key={o.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.25 + i * 0.07,
              ease: SLIDE_EASE,
            }}
            className="flex items-center gap-3 rounded-xl border border-black/[0.05] bg-white px-3 py-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary text-[11px] font-bold">
              {o.id.slice(1, 3)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-foreground leading-tight">
                Order {o.id}
              </p>
              <p className="text-[11px] text-black/50 leading-tight">
                {o.channel} · {o.items}
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${toneStyles[o.tone]}`}
            >
              {o.status}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- Slide 3 ----------------------------- */

function SlideKitchenDisplay() {
  return (
    <div data-testid="slide-kitchen-display" className="flex flex-col gap-8 md:gap-10">
      {/* Heading */}
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary mb-3">
          Step 03 — Kitchen Display
        </p>
        <h2
          className="text-[2rem] md:text-[2.6rem] lg:text-[3rem] leading-[1.02] tracking-[0.005em] text-foreground"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Kitchen clarity, <span className="text-primary">on one screen</span>
        </h2>
      </div>

      {/* Top feature row */}
      <FadeIn>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <li
                key={b.title}
                data-testid={`kds-feature-${i}`}
                className="group flex items-start gap-3 rounded-xl border border-black/[0.06] bg-white p-3.5 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.08)] transition-all duration-300 hover:border-primary/25 hover:shadow-[0_10px_24px_-12px_rgba(1,139,143,0.22)]"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={16} strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <h4 className="text-[11.5px] font-semibold tracking-[0.14em] uppercase text-foreground mb-0.5">
                    {b.title}
                  </h4>
                  <p className="text-[12.5px] leading-[1.5] text-black/55">
                    {b.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </FadeIn>

      {/* KDS Monitor */}
      <FadeIn className="flex justify-center">
        <div className="w-full max-w-[820px]">
          <img
            src={kdsDisplayImage}
            alt="Kiolyn Kitchen Display showing in-progress orders"
            data-testid="kds-display-image"
            className="block w-full h-auto"
            style={{
              objectFit: "contain",
              borderRadius: "18px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.12)",
            }}
          />
        </div>
      </FadeIn>

      {/* Bottom label */}
      <div className="flex flex-col items-center text-center">
        <h3
          className="text-[1.6rem] md:text-[1.9rem] tracking-[0.01em] text-primary"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          KITCHEN DISPLAY (KDS)
        </h3>
        <p className="text-[13.5px] md:text-[14px] text-black/55 mt-1">
          One screen. Real-time. Organized.
        </p>
      </div>
    </div>
  );
}

type KdsItem = { name: string; qty: number; mod?: string };
type KdsTicket = {
  order: string;
  channel: string;
  time: string;
  status: "new" | "prep" | "ready";
  items: KdsItem[];
};

function KdsMonitorMockup() {
  const tickets: KdsTicket[] = [
    {
      order: "#1042",
      channel: "Kiosk · Table 4",
      time: "0:42",
      status: "new",
      items: [
        { name: "Pho Bo", qty: 2, mod: "no onion" },
        { name: "Spring Rolls", qty: 1 },
        { name: "Iced Coffee", qty: 2 },
      ],
    },
    {
      order: "#1041",
      channel: "Online · Pickup",
      time: "2:18",
      status: "prep" as const,
      items: [
        { name: "Banh Mi Combo", qty: 1, mod: "extra spicy" },
        { name: "Vermicelli Bowl", qty: 1 },
      ],
    },
    {
      order: "#1040",
      channel: "Dine-in · Table 7",
      time: "4:05",
      status: "prep" as const,
      items: [
        { name: "Beef Pho XL", qty: 1 },
        { name: "Chicken Wings", qty: 2 },
        { name: "Mango Smoothie", qty: 1 },
        { name: "Spring Rolls", qty: 1 },
      ],
    },
    {
      order: "#1039",
      channel: "Delivery · DoorDash",
      time: "6:34",
      status: "ready" as const,
      items: [
        { name: "Vegetarian Bun", qty: 1 },
        { name: "Lemonade", qty: 1 },
      ],
    },
  ];

  const statusStyles: Record<
    string,
    { headerBg: string; headerText: string; pill: string; label: string; ring: string }
  > = {
    new: {
      headerBg: "bg-primary/[0.07]",
      headerText: "text-primary",
      pill: "bg-primary text-white",
      label: "NEW",
      ring: "ring-primary/30",
    },
    prep: {
      headerBg: "bg-amber-50",
      headerText: "text-amber-700",
      pill: "bg-amber-500 text-white",
      label: "IN PREP",
      ring: "ring-amber-300/50",
    },
    ready: {
      headerBg: "bg-emerald-50",
      headerText: "text-emerald-700",
      pill: "bg-emerald-500 text-white",
      label: "READY",
      ring: "ring-emerald-300/50",
    },
  };

  return (
    <div
      data-testid="kds-monitor-mockup"
      className="relative rounded-[20px] border border-black/[0.06] bg-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.25)] overflow-hidden"
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between border-b border-black/[0.05] bg-[#fafbfc] px-4 md:px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <p className="text-[11.5px] font-semibold text-foreground/70">
          Kiolyn KDS · Hot Line
        </p>
        <span className="flex items-center gap-1.5 text-[10.5px] text-black/45">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]" />
          Live · 12 active
        </span>
      </div>

      {/* Filter pills (decorative — purely visual mockup) */}
      <div
        data-no-drag="true"
        aria-hidden="true"
        className="flex items-center gap-2 px-4 md:px-5 pt-3.5 pb-1 overflow-x-auto scrollbar-hide"
      >
        {[
          { label: "All", count: 12, active: true },
          { label: "New", count: 4 },
          { label: "In Prep", count: 6 },
          { label: "Ready", count: 2 },
        ].map((f) => (
          <span
            key={f.label}
            className={[
              "flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap select-none",
              f.active ? "bg-foreground text-white" : "bg-black/[0.04] text-black/55",
            ].join(" ")}
          >
            {f.label}
            <span
              className={[
                "rounded-full px-1.5 py-0.5 text-[9.5px] font-bold",
                f.active ? "bg-white/15 text-white" : "bg-black/[0.06] text-black/50",
              ].join(" ")}
            >
              {f.count}
            </span>
          </span>
        ))}
      </div>

      {/* Tickets grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 md:p-5">
        {tickets.map((t, i) => {
          const s = statusStyles[t.status];
          return (
            <motion.div
              key={t.order}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.2 + i * 0.07,
                ease: SLIDE_EASE,
              }}
              data-testid={`kds-ticket-${i}`}
              className={`flex flex-col rounded-xl border border-black/[0.06] bg-white overflow-hidden ring-1 ${s.ring}`}
            >
              {/* Ticket header */}
              <div
                className={`flex items-center justify-between px-3 py-2 ${s.headerBg}`}
              >
                <div className="min-w-0">
                  <p className={`text-[12.5px] font-bold ${s.headerText} leading-tight`}>
                    {t.order}
                  </p>
                  <p className="text-[10px] text-black/55 leading-tight truncate">
                    {t.channel}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider ${s.pill}`}
                  >
                    {s.label}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-black/55">
                    {t.time}
                  </span>
                </div>
              </div>

              {/* Items */}
              <ul className="flex-1 px-3 py-2.5 space-y-1.5">
                {t.items.map((item, idx) => (
                  <li
                    key={`${t.order}-${idx}`}
                    className="flex items-start gap-2 text-[11.5px] leading-tight"
                  >
                    <span className="mt-[3px] inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground/30" />
                    <div className="min-w-0">
                      <p className="text-foreground">
                        <span className="font-bold">{item.qty}×</span>{" "}
                        <span className="font-medium">{item.name}</span>
                      </p>
                      {item.mod && (
                        <p className="text-[10px] italic text-black/45">
                          {item.mod}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Footer action hint */}
              <div className="border-t border-black/[0.05] px-3 py-1.5 bg-[#fbfcfd]">
                <p className="text-[9.5px] tracking-[0.12em] uppercase text-black/40 font-semibold">
                  {t.status === "ready" ? "Tap to complete" : "Tap to advance"}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
