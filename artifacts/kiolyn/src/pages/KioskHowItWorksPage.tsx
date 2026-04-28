import { useEffect, useState, useCallback } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, type PanInfo, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Monitor,
  Globe,
  Store,
  Bike,
  Phone,
  LayoutGrid,
  Activity,
  ListChecks,
  ShieldCheck,
  ChefHat,
  Timer,
  Flame,
  Smile,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import kioskImage from "@assets/image_1777025057839_transparent.png";

type SceneCard = {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: string;
  description: string;
};

type Scene = {
  index: number;
  label: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  cards: SceneCard[];
  visual: "sources" | "pos" | "kds";
  nextLabel?: string;
};

const scenes: Scene[] = [
  {
    index: 1,
    label: "Sources",
    eyebrow: "Step 01 — Order Sources",
    heading: "All order sources, connected.",
    subtitle:
      "From kiosk, online ordering, dine-in, delivery apps, and phone orders — every order flows into one system.",
    cards: [
      {
        icon: Monitor,
        title: "Self-service Kiosk",
        description: "Customers place orders directly from the kiosk.",
      },
      {
        icon: Globe,
        title: "Online Ordering",
        description: "Orders from your website flow into the same system.",
      },
      {
        icon: Store,
        title: "Dine-in POS",
        description: "Staff-entered orders stay synced with every channel.",
      },
      {
        icon: Bike,
        title: "Delivery Apps",
        description: "Delivery orders can be tracked alongside in-store orders.",
      },
      {
        icon: Phone,
        title: "Phone Orders",
        description: "Manual phone orders can be entered and managed in one place.",
      },
    ],
    visual: "sources",
    nextLabel: "Next: Sync orders",
  },
  {
    index: 2,
    label: "Sync",
    eyebrow: "Step 02 — Order Sync",
    heading: "Every order syncs instantly.",
    subtitle:
      "Kiolyn brings every channel into one live order hub, helping your team stay organized and respond faster.",
    cards: [
      {
        icon: Activity,
        title: "Real-time visibility",
        description: "Orders appear instantly as they are placed.",
      },
      {
        icon: LayoutGrid,
        title: "Smart organization",
        description: "Orders are grouped by status, channel, and priority.",
      },
      {
        icon: ListChecks,
        title: "Easy tracking",
        description: "Track order progress from placement to fulfillment.",
      },
      {
        icon: ShieldCheck,
        title: "Fewer mistakes",
        description: "Clear order flow helps reduce missed or duplicate orders.",
      },
    ],
    visual: "pos",
    nextLabel: "Next: Kitchen display",
  },
  {
    index: 3,
    label: "Kitchen",
    eyebrow: "Step 03 — Kitchen Display",
    heading: "Kitchen clarity from first order to final pickup.",
    subtitle:
      "Kitchen Display keeps prep teams aligned with real-time order status, timing, and priority.",
    cards: [
      {
        icon: ChefHat,
        title: "Kitchen Display",
        description: "Send orders directly to the kitchen display.",
      },
      {
        icon: Timer,
        title: "Prep status",
        description: "Track new, in-progress, ready, and pickup orders.",
      },
      {
        icon: Flame,
        title: "Faster fulfillment",
        description: "Help teams prioritize and prepare orders faster.",
      },
      {
        icon: Smile,
        title: "Better customer experience",
        description: "Serve customers with less waiting and fewer errors.",
      },
    ],
    visual: "kds",
  },
];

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

export default function KioskHowItWorksPage() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(scenes.length - 1, next));
      if (clamped === active) return;
      setDirection(clamped > active ? 1 : -1);
      setActive(clamped);
    },
    [active],
  );

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 80;
    if (info.offset.x < -threshold) goNext();
    else if (info.offset.x > threshold) goPrev();
  };

  const scene = scenes[active];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1 bg-[#fafbfc]">
        {/* Page header */}
        <section className="relative pt-32 pb-10 lg:pt-40 lg:pb-12 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(1,139,143,0.07),transparent_60%)]" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 max-w-6xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-primary text-[11px] font-semibold tracking-[0.18em] uppercase mb-4"
            >
              Kiosk Operations · How it works
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-[2.2rem] md:text-[2.8rem] lg:text-[3.4rem] leading-[1.05] tracking-[0.005em] text-foreground max-w-4xl mx-auto"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              All orders. One place. Total kitchen clarity.
            </motion.h1>
          </div>
        </section>

        {/* Stepper */}
        <section className="pb-6">
          <div className="container mx-auto px-6 md:px-12 max-w-6xl">
            <Stepper active={active} onSelect={goTo} />
          </div>
        </section>

        {/* Slide stage */}
        <section className="pb-16 md:pb-24">
          <div className="container mx-auto px-4 md:px-12 max-w-6xl">
            <div className="relative bg-white rounded-3xl border border-black/[0.06] shadow-[0_20px_60px_-30px_rgba(1,139,143,0.18)] overflow-hidden">
              <div className="relative overflow-hidden">
                <AnimatePresence custom={direction} initial={false} mode="wait">
                  <motion.div
                    key={scene.index}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleDragEnd}
                    className="px-6 md:px-10 lg:px-14 py-10 md:py-12 lg:py-14"
                  >
                    <SceneView scene={scene} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls bar */}
              <div className="relative flex items-center justify-between gap-4 border-t border-black/[0.06] bg-[#fafbfc] px-5 md:px-8 py-4">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={active === 0}
                  data-testid="button-prev-scene"
                  className="group inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-2 text-[13.5px] font-medium text-foreground/80 shadow-sm transition-all duration-300 hover:text-foreground hover:border-primary/30 hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-black/[0.08] disabled:hover:shadow-sm"
                >
                  <ArrowLeft
                    size={15}
                    strokeWidth={2.25}
                    className="transition-transform duration-300 group-hover:-translate-x-0.5 group-disabled:translate-x-0"
                  />
                  Back
                </button>

                <Dots active={active} onSelect={goTo} />

                {active < scenes.length - 1 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    data-testid="button-next-scene"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(1,139,143,0.6)] transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_14px_28px_-10px_rgba(1,139,143,0.7)]"
                  >
                    {scene.nextLabel ?? "Next"}
                    <ArrowRight
                      size={15}
                      strokeWidth={2.25}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>
                ) : (
                  <Link
                    href="/"
                    data-testid="link-final-cta"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(1,139,143,0.6)] transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_14px_28px_-10px_rgba(1,139,143,0.7)]"
                  >
                    Request a Demo
                    <ArrowRight
                      size={15}
                      strokeWidth={2.25}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                )}
              </div>
            </div>

            <p className="mt-4 text-center text-[12px] text-black/40">
              Use ← → keys or swipe to navigate
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- Stepper ---------------- */

function Stepper({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-3">
      {scenes.map((s, i) => {
        const isActive = i === active;
        const isDone = i < active;
        return (
          <div key={s.index} className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Step ${s.index}: ${s.label}`}
              data-testid={`stepper-${s.index}`}
              className="group flex items-center gap-2 rounded-full px-2 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafbfc]"
            >
              <span
                className={[
                  "flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold transition-all duration-300",
                  isActive
                    ? "bg-primary text-white shadow-[0_6px_18px_-6px_rgba(1,139,143,0.6)]"
                    : isDone
                      ? "bg-primary/15 text-primary"
                      : "bg-black/[0.06] text-black/40 group-hover:bg-black/[0.1] group-hover:text-black/60",
                ].join(" ")}
              >
                {s.index}
              </span>
              <span
                className={[
                  "hidden md:inline text-[13px] font-medium tracking-tight transition-colors duration-300",
                  isActive
                    ? "text-foreground"
                    : isDone
                      ? "text-primary/80"
                      : "text-black/45 group-hover:text-black/70",
                ].join(" ")}
              >
                {s.label}
              </span>
            </button>
            {i < scenes.length - 1 && (
              <span
                aria-hidden
                className={[
                  "h-px w-8 md:w-16 lg:w-24 transition-colors duration-300",
                  i < active ? "bg-primary/40" : "bg-black/[0.08]",
                ].join(" ")}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Dots ---------------- */

function Dots({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {scenes.map((s, i) => {
        const isActive = i === active;
        return (
          <button
            key={s.index}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to scene ${s.index}: ${s.label}`}
            aria-current={isActive ? "true" : undefined}
            data-testid={`dot-${s.index}`}
            className={[
              "h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafbfc]",
              isActive
                ? "w-6 bg-primary"
                : "w-1.5 bg-black/15 hover:bg-black/30",
            ].join(" ")}
          />
        );
      })}
    </div>
  );
}

/* ---------------- Scene view ---------------- */

function SceneView({ scene }: { scene: Scene }) {
  return (
    <div className="grid h-full grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 items-center">
      {/* Text + cards */}
      <div className="order-2 lg:order-1">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary mb-3"
        >
          {scene.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[1.85rem] md:text-[2.15rem] lg:text-[2.3rem] leading-[1.1] tracking-[-0.01em] text-foreground mb-4"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {scene.heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-[15px] md:text-[15.5px] leading-[1.6] text-black/60 max-w-[520px] mb-8"
        >
          {scene.subtitle}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-3.5">
          {scene.cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.2 + i * 0.06,
                  ease: SLIDE_EASE,
                }}
                className="group flex gap-3 rounded-xl border border-black/[0.06] bg-white p-3.5 transition-all duration-300 hover:border-primary/25 hover:shadow-[0_10px_24px_-14px_rgba(1,139,143,0.25)]"
              >
                <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={17} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[13.5px] font-semibold text-foreground tracking-[-0.005em] mb-0.5">
                    {c.title}
                  </h3>
                  <p className="text-[12.5px] leading-[1.5] text-black/55">
                    {c.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Visual */}
      <div className="order-1 lg:order-2 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: SLIDE_EASE }}
          className="w-full"
        >
          {scene.visual === "sources" && <SourcesVisual />}
          {scene.visual === "pos" && <PosVisual />}
          {scene.visual === "kds" && <KdsVisual />}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------- Visuals ---------------- */

function SourcesVisual() {
  const sources = [
    { icon: Monitor, label: "Kiosk" },
    { icon: Globe, label: "Online" },
    { icon: Store, label: "Dine-in" },
    { icon: Bike, label: "Delivery" },
    { icon: Phone, label: "Phone" },
  ];

  return (
    <div className="relative mx-auto max-w-[460px]">
      <div className="absolute inset-0 -m-6 rounded-[32px] bg-[radial-gradient(ellipse_at_50%_50%,rgba(1,139,143,0.10),transparent_70%)]" />

      <div className="relative grid grid-cols-2 gap-3 md:gap-4">
        {/* Kiosk image card spanning two rows */}
        <div className="row-span-3 relative rounded-2xl border border-black/[0.06] bg-gradient-to-br from-white to-[#f4f6f7] p-4 flex items-end justify-center overflow-hidden">
          <img
            src={kioskImage}
            alt="Self-service kiosk"
            className="w-full h-auto object-contain"
            style={{
              filter:
                "drop-shadow(0 14px 24px rgba(0,0,0,0.10)) drop-shadow(0 4px 8px rgba(0,0,0,0.05))",
            }}
          />
          <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-[0.14em] uppercase text-primary">
            Kiosk
          </span>
        </div>

        {/* Source mini cards */}
        {sources.slice(1).map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.3 + i * 0.07,
                ease: SLIDE_EASE,
              }}
              className="relative flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-white px-3 py-2.5 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.1)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon size={15} strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-foreground leading-tight">
                  {s.label}
                </p>
                <p className="text-[10.5px] text-black/45 leading-tight">
                  Live
                </p>
              </div>
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]" />
            </motion.div>
          );
        })}
      </div>

      {/* Flow indicator */}
      <div className="mt-5 flex items-center justify-center gap-2 text-[11px] font-medium text-black/45">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/40" />
        Flows into Kiolyn POS
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary/40" />
      </div>
    </div>
  );
}

function PosVisual() {
  const orders = [
    { id: "#1042", channel: "Kiosk", items: "3 items", status: "New", tone: "primary" },
    { id: "#1041", channel: "Online", items: "2 items", status: "In Prep", tone: "amber" },
    { id: "#1040", channel: "Dine-in T7", items: "5 items", status: "In Prep", tone: "amber" },
    { id: "#1039", channel: "Delivery", items: "1 item", status: "Ready", tone: "emerald" },
  ];

  const toneStyles: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="relative mx-auto max-w-[480px]">
      <div className="absolute inset-0 -m-6 rounded-[32px] bg-[radial-gradient(ellipse_at_50%_50%,rgba(1,139,143,0.10),transparent_70%)]" />

      <div className="relative rounded-2xl border border-black/[0.06] bg-white shadow-[0_20px_50px_-25px_rgba(0,0,0,0.18)] overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-black/[0.05] bg-[#fafbfc] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <p className="text-[11.5px] font-semibold text-foreground/70">
            Kiolyn POS · Order Hub
          </p>
          <span className="text-[10.5px] text-black/40">Live</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 px-4 pt-4">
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
        <div className="px-4 py-4 space-y-2">
          {orders.map((o, i) => (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.3 + i * 0.07,
                ease: SLIDE_EASE,
              }}
              className="flex items-center gap-3 rounded-xl border border-black/[0.05] bg-white px-3 py-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-[11px] font-bold">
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
    </div>
  );
}

function KdsVisual() {
  const tickets = [
    {
      id: "#1042",
      time: "2 min",
      status: "New",
      tone: "primary",
      items: ["Pho Bo · Large", "Spring Rolls", "Vietnamese Coffee"],
    },
    {
      id: "#1041",
      time: "5 min",
      status: "In Prep",
      tone: "amber",
      items: ["Banh Mi · Combo", "Iced Tea"],
    },
    {
      id: "#1040",
      time: "Ready",
      status: "Ready",
      tone: "emerald",
      items: ["Bun Cha · 2x", "Lemonade", "Fried Rice"],
    },
  ];

  const toneRing: Record<string, string> = {
    primary: "border-l-primary",
    amber: "border-l-amber-400",
    emerald: "border-l-emerald-500",
  };

  const toneBadge: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="relative mx-auto max-w-[480px]">
      <div className="absolute inset-0 -m-6 rounded-[32px] bg-[radial-gradient(ellipse_at_50%_50%,rgba(1,139,143,0.10),transparent_70%)]" />

      <div className="relative rounded-2xl border border-black/[0.06] bg-[#0f1216] text-white shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <ChefHat size={14} className="text-primary" strokeWidth={2.25} />
            <p className="text-[11.5px] font-semibold tracking-[0.06em]">
              Kitchen Display
            </p>
          </div>
          <span className="text-[10.5px] text-white/45">Station 1 · Live</span>
        </div>

        {/* Tickets */}
        <div className="grid grid-cols-1 gap-2.5 p-4">
          {tickets.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.3 + i * 0.08,
                ease: SLIDE_EASE,
              }}
              className={`rounded-xl border-l-2 ${toneRing[t.tone]} bg-white/[0.04] px-3.5 py-2.5`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-[12.5px] font-semibold">
                  Order {t.id}
                </p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneBadge[t.tone]}`}
                >
                  {t.status}
                </span>
              </div>
              <ul className="space-y-0.5 mb-1.5">
                {t.items.map((item) => (
                  <li
                    key={item}
                    className="text-[11.5px] text-white/75 leading-snug"
                  >
                    · {item}
                  </li>
                ))}
              </ul>
              <p className="text-[10.5px] text-white/40">
                <Timer size={10} className="inline -mt-0.5 mr-1" />
                {t.time}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
