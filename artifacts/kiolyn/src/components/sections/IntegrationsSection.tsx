import {
  CreditCard,
  Truck,
  Store,
  Globe,
  Printer,
  ShieldCheck,
  Workflow,
  RefreshCw,
  Gauge,
  Smile,
  ShoppingBag,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import paxLogo from "@assets/image_1778415062443.png";
import doordashLogo from "@assets/image_1778415100491.png";
import deliverectLogo from "@assets/image_1778415127663.png";
import nmiLogo from "@assets/image_1778415153018.png";
import epsonLogo from "@assets/image_1778415174764.png";
import starLogo from "@assets/image_1778415211313.png";

/* -------------------------------------------------------------------------- */
/*  Brand logo marks (CSS/SVG since no real assets uploaded)                  */
/* -------------------------------------------------------------------------- */

function LogoPax() {
  return (
    <div className="flex flex-col items-end gap-1">
      <img
        src={paxLogo}
        alt="PAX"
        className="h-8 w-auto object-contain"
        loading="lazy"
      />
      <span className="text-[10px] text-slate-400">paxtechnology.com</span>
    </div>
  );
}

function LogoDoorDash() {
  return (
    <img
      src={doordashLogo}
      alt="DoorDash"
      className="h-7 w-auto object-contain"
      loading="lazy"
    />
  );
}

function LogoDeliverect() {
  return (
    <img
      src={deliverectLogo}
      alt="Deliverect"
      className="h-6 w-auto object-contain"
      loading="lazy"
    />
  );
}

function LogoNMI() {
  return (
    <img
      src={nmiLogo}
      alt="NMI"
      className="!h-11 !max-h-11 w-auto object-contain rounded"
      loading="lazy"
    />
  );
}

function LogoEpson() {
  return (
    <img
      src={epsonLogo}
      alt="EPSON"
      className="h-8 w-auto object-contain"
      loading="lazy"
    />
  );
}

function LogoStar() {
  return (
    <img
      src={starLogo}
      alt="Star"
      className="h-8 w-auto object-contain"
      loading="lazy"
    />
  );
}

/* Payment method badges */
function BadgeVisa() {
  return (
    <span className="text-[9px] font-extrabold italic tracking-wider text-[#1A1F71] bg-white border border-slate-200 rounded px-1.5 py-1 shadow-sm">
      VISA
    </span>
  );
}
function BadgeMC() {
  return (
    <span className="inline-flex items-center bg-white border border-slate-200 rounded px-1 py-0.5 shadow-sm">
      <span className="w-3 h-3 rounded-full bg-[#EB001B]" />
      <span className="w-3 h-3 rounded-full bg-[#F79E1B] -ml-1.5 mix-blend-multiply" />
    </span>
  );
}
function BadgePayPal() {
  return (
    <span className="text-[9px] font-extrabold italic text-[#003087] bg-white border border-slate-200 rounded px-1.5 py-1 shadow-sm">
      Pay<span className="text-[#009CDE]">Pal</span>
    </span>
  );
}
function BadgeApplePay() {
  return (
    <span className="text-[9px] font-bold text-slate-900 bg-white border border-slate-200 rounded px-1.5 py-1 shadow-sm inline-flex items-center gap-0.5">
      <svg width="8" height="9" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.05 11.97c-.04-3.13 2.57-4.65 2.69-4.72-1.46-2.13-3.74-2.43-4.55-2.46-1.94-.2-3.78 1.14-4.77 1.14-.99 0-2.5-1.11-4.11-1.08-2.12.03-4.07 1.23-5.16 3.13-2.2 3.81-.56 9.45 1.58 12.55 1.05 1.51 2.3 3.21 3.94 3.15 1.58-.06 2.18-1.02 4.09-1.02 1.91 0 2.45 1.02 4.13.99 1.7-.03 2.78-1.54 3.82-3.06 1.2-1.76 1.7-3.46 1.73-3.55-.04-.02-3.32-1.27-3.36-5.04zM13.83 2.79c.86-1.05 1.45-2.5 1.29-3.95-1.24.05-2.75.83-3.65 1.87-.8.92-1.51 2.4-1.32 3.81 1.39.11 2.81-.71 3.68-1.73z" />
      </svg>
      Pay
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type Integration = {
  icon: typeof CreditCard;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  brand: React.ReactNode;
};

const integrations: Integration[] = [
  {
    icon: CreditCard,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    title: "Credit Card Payments",
    description: "Secure and reliable payment integration with PAX.",
    brand: <LogoPax />,
  },
  {
    icon: Truck,
    iconBg: "bg-red-50",
    iconColor: "text-[#EB1700]",
    title: "Automate Processes",
    description: "Streamline delivery and operations with DoorDash.",
    brand: <LogoDoorDash />,
  },
  {
    icon: Store,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Marketplace Integration",
    description: "Deliverect centralizes marketplace orders into your POS.",
    brand: <LogoDeliverect />,
  },
  {
    icon: Globe,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    title: "Online Payments",
    description: "Accept online payments via NMI with multiple payment methods.",
    brand: (
      <div className="flex flex-col items-end gap-1.5">
        <LogoNMI />
        <div className="flex items-center gap-1">
          <BadgeVisa />
          <BadgeMC />
          <BadgePayPal />
          <BadgeApplePay />
        </div>
      </div>
    ),
  },
  {
    icon: Printer,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    title: "Printer Integration",
    description: "Connect with leading receipt and kitchen printers.",
    brand: (
      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-2">
          <LogoEpson />
          <span className="text-slate-300">·</span>
          <LogoStar />
        </div>
      </div>
    ),
  },
];

const benefits = [
  { icon: ShieldCheck, label: "Secure & Reliable Transactions" },
  { icon: Workflow, label: "Automated Workflows" },
  { icon: RefreshCw, label: "Real-time Sync" },
  { icon: Gauge, label: "Operational Efficiency" },
  { icon: Smile, label: "Better Customer Experience" },
];

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export function IntegrationsSection() {
  const leftCards = [integrations[1], integrations[2], integrations[3]];
  const rightCards = [integrations[0], integrations[4]];

  return (
    <section className="relative py-20 lg:py-[80px] lg:pb-14 bg-gradient-to-b from-[#eef4f9] via-[#f3f7fb] to-white">
      <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
        {/* Heading */}
        <FadeIn>
          <div className="mb-12 max-w-[760px]">
            <h2
              className="text-[3rem] md:text-[3.75rem] lg:text-[4rem] font-normal tracking-[0.005em] leading-[0.95] text-[#1a1a2e]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Integrations for{" "}
              <span className="text-primary">Smoother Operations</span>
            </h2>
            <p className="mt-6 text-[17px] md:text-[18px] text-black/60 leading-[1.7]">
              Connect your Web POS with trusted partners and tools to automate
              operations, accept payments, manage orders, and grow your business.
            </p>
          </div>
        </FadeIn>

        {/* Integration cards — 2 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-7 gap-y-[18px] items-start">
          <div className="space-y-[18px]">
            {leftCards.map((it, i) => (
              <IntegrationCard key={it.title} it={it} delay={i * 60} />
            ))}
          </div>
          <div className="space-y-[18px]">
            {rightCards.map((it, i) => (
              <IntegrationCard key={it.title} it={it} delay={i * 60} />
            ))}
          </div>
        </div>

        {/* Workflow map */}
        <div className="mt-24 lg:mt-28">
          <FadeIn>
            <div className="text-center mb-12">
              <h3
                className="text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] font-normal text-[#1a1a2e] tracking-[0.01em] leading-[1.02]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                How It All Works Together
              </h3>
            </div>
          </FadeIn>

          {/* Desktop workflow map */}
          <FadeIn delay={120}>
            <WorkflowMap />
          </FadeIn>

          {/* Mobile stacked workflow */}
          <div className="lg:hidden space-y-4 mt-6">
            {workflowCards.map((c, i) => (
              <FadeIn key={c.num} delay={i * 60}>
                <WorkflowCardItem card={c} mobile />
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Bottom benefits bar */}
        <FadeIn delay={180}>
          <div className="mt-16 bg-gradient-to-r from-[#eef6f8] via-[#f5fafb] to-[#eef6f8] rounded-[18px] border border-slate-200/60 px-6 py-[18px]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-2">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className={`flex items-center gap-3 justify-center px-3 ${
                      i !== 0 ? "lg:border-l lg:border-slate-200/70" : ""
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={18} strokeWidth={2} />
                    </div>
                    <span className="text-[14px] font-semibold text-slate-700 leading-tight">
                      {b.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Integration card (top 2-column grid)                                      */
/* -------------------------------------------------------------------------- */

function IntegrationCard({
  it,
  delay,
}: {
  it: Integration;
  delay: number;
}) {
  const Icon = it.icon;
  return (
    <FadeIn delay={delay}>
      <div className="flex items-center gap-4 bg-white border border-slate-200/80 rounded-[18px] px-5 py-5 min-h-[96px] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_-14px_rgba(15,23,42,0.14)] hover:border-slate-300/80 transition-all duration-300">
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-xl ${it.iconBg} flex items-center justify-center`}
        >
          <Icon className={it.iconColor} size={22} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[17px] font-semibold text-slate-900 mb-1 tracking-[-0.005em] leading-tight">
            {it.title}
          </h3>
          <p className="text-[13.5px] text-slate-500 leading-[1.5]">
            {it.description}
          </p>
        </div>
        <div className="flex-shrink-0 pl-1 [&_img]:max-h-9 [&_img]:max-w-[120px] [&_img]:object-contain">
          {it.brand}
        </div>
      </div>
    </FadeIn>
  );
}

/* -------------------------------------------------------------------------- */
/*  Workflow map (full-width diagram below cards)                             */
/* -------------------------------------------------------------------------- */

type WorkflowCard = {
  num: number;
  title: string;
  description: string;
  icon: typeof Truck;
  accent: string;
  accentBg: string;
  brand?: React.ReactNode;
  /* Card position inside the relative container */
  pos: React.CSSProperties;
  /* Anchor in 0–100 viewBox % where connector touches the card */
  anchor: { x: number; y: number };
  arrowColor: string;
};

const workflowCards: WorkflowCard[] = [
  {
    num: 1,
    title: "DoorDash",
    description: "Delivery orders flow automatically to POS.",
    icon: Truck,
    accent: "text-[#EB1700]",
    accentBg: "bg-red-50",
    brand: <LogoDoorDash />,
    pos: { left: "0%", top: "0px" },
    anchor: { x: 24, y: 9 },
    arrowColor: "#EB1700",
  },
  {
    num: 2,
    title: "Deliverect",
    description: "Marketplace orders centralized into POS.",
    icon: Store,
    accent: "text-emerald-600",
    accentBg: "bg-emerald-50",
    brand: <LogoDeliverect />,
    pos: { left: "0%", top: "270px" },
    anchor: { x: 24, y: 41 },
    arrowColor: "#10b981",
  },
  {
    num: 3,
    title: "NMI",
    description: "Online payments via NMI with multiple methods.",
    icon: Globe,
    accent: "text-primary",
    accentBg: "bg-teal-50",
    brand: (
      <div className="flex flex-col items-end gap-1.5">
        <LogoNMI />
        <div className="flex items-center gap-1">
          <BadgeVisa />
          <BadgeMC />
          <BadgePayPal />
          <BadgeApplePay />
        </div>
      </div>
    ),
    pos: { left: "0%", top: "540px" },
    anchor: { x: 24, y: 76 },
    arrowColor: "#018B8F",
  },
  {
    num: 4,
    title: "Online Ordering",
    description: "Online ordering platform for customers.",
    icon: ShoppingBag,
    accent: "text-blue-600",
    accentBg: "bg-blue-50",
    pos: { left: "50%", top: "700px", transform: "translateX(-50%)" },
    anchor: { x: 50, y: 92 },
    arrowColor: "#2563eb",
  },
  {
    num: 5,
    title: "PAX Terminal",
    description: "In-person card payments processed securely.",
    icon: CreditCard,
    accent: "text-purple-600",
    accentBg: "bg-purple-50",
    brand: <LogoPax />,
    pos: { right: "0%", top: "60px" },
    anchor: { x: 76, y: 16 },
    arrowColor: "#7c3aed",
  },
  {
    num: 6,
    title: "Printer",
    description: "Orders sent to receipt and kitchen printers.",
    icon: Printer,
    accent: "text-orange-500",
    accentBg: "bg-orange-50",
    brand: (
      <div className="flex items-center gap-2">
        <LogoEpson />
        <span className="text-slate-300">·</span>
        <LogoStar />
      </div>
    ),
    pos: { right: "0%", top: "440px" },
    anchor: { x: 76, y: 64 },
    arrowColor: "#f97316",
  },
];

function WorkflowMap() {
  return (
    <div
      className="relative w-full hidden lg:block mx-auto"
      style={{ minHeight: "860px", maxWidth: "1200px" }}
    >
      {/* SVG connector lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          {workflowCards.map((c) => (
            <marker
              key={`m-${c.num}`}
              id={`arrow-${c.num}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill={c.arrowColor} />
            </marker>
          ))}
        </defs>
        {/* Decorative orbital ring */}
        <ellipse
          cx="50"
          cy="50"
          rx="22"
          ry="28"
          fill="none"
          stroke="#018B8F"
          strokeOpacity="0.12"
          strokeWidth="0.18"
          strokeDasharray="0.6 0.8"
        />
        {workflowCards.map((c) => (
          <line
            key={c.num}
            x1={c.anchor.x}
            y1={c.anchor.y}
            x2="50"
            y2="50"
            stroke={c.arrowColor}
            strokeWidth="0.35"
            strokeOpacity="0.55"
            strokeDasharray="1.4 1.2"
            strokeLinecap="round"
            markerEnd={`url(#arrow-${c.num})`}
          />
        ))}
      </svg>

      {/* Center POS Hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[5]">
        <CenterPOSHub />
      </div>

      {/* Partner cards */}
      {workflowCards.map((c) => (
        <WorkflowCardItem key={c.num} card={c} />
      ))}
    </div>
  );
}

function CenterPOSHub() {
  return (
    <div className="relative w-[340px]">
      {/* Soft glow */}
      <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-primary/20 to-primary/5 blur-2xl" />
      <div className="relative bg-white rounded-[28px] border border-primary/15 shadow-[0_24px_60px_rgba(1,139,143,0.18)] p-7">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full whitespace-nowrap shadow-[0_6px_18px_-6px_rgba(1,139,143,0.55)]">
          Central Hub
        </div>
        {/* Browser-style POS mockup */}
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-3.5 border border-primary/10">
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <div className="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-slate-100">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <div className="ml-auto h-2 w-12 bg-primary/30 rounded-sm" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-7 rounded-md ${
                    i % 3 === 0
                      ? "bg-primary/70"
                      : i % 3 === 1
                        ? "bg-slate-300"
                        : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 text-center">
          <div
            className="text-[28px] font-normal text-slate-900 leading-none tracking-[0.02em]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            POS
          </div>
          <div className="text-[10.5px] text-slate-500 uppercase tracking-[0.22em] mt-1.5 font-semibold">
            Web Platform
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowCardItem({
  card,
  mobile = false,
}: {
  card: WorkflowCard;
  mobile?: boolean;
}) {
  const Icon = card.icon;
  const positionStyle = mobile ? undefined : { position: "absolute" as const, ...card.pos };
  return (
    <div
      style={positionStyle}
      className={mobile ? "" : "z-[7] w-[300px]"}
    >
      <div className="relative bg-white/95 backdrop-blur-sm border border-slate-200/80 rounded-[20px] p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] hover:shadow-[0_22px_50px_rgba(15,23,42,0.12)] transition-shadow">
        {/* Step number badge */}
        <div
          className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full text-white text-[12px] font-bold flex items-center justify-center shadow-[0_4px_10px_-2px_rgba(0,0,0,0.2)] ring-[3px] ring-white"
          style={{ backgroundColor: card.arrowColor }}
        >
          {card.num}
        </div>
        <div className="flex items-start gap-3">
          <div
            className={`flex-shrink-0 w-11 h-11 rounded-xl ${card.accentBg} flex items-center justify-center`}
          >
            <Icon className={card.accent} size={20} strokeWidth={1.9} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-[16px] font-bold text-slate-900 leading-tight">
              {card.title}
            </h4>
            <p className="text-[12.5px] text-slate-500 leading-[1.5] mt-1">
              {card.description}
            </p>
          </div>
        </div>
        {card.brand && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end items-center [&_img]:max-h-7 [&_img]:max-w-[100px] [&_img]:object-contain">
            {card.brand}
          </div>
        )}
      </div>
    </div>
  );
}
