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
                <WorkflowCardItem card={c} />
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
  /* Tailwind classes for tinted card */
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  iconColor: string;
  titleColor: string;
  /* Optional brand/accessory rendered under the body */
  accessory?: React.ReactNode;
};

const cardData: WorkflowCard[] = [
  {
    num: 1,
    title: "DoorDash",
    description: "Delivery orders flow automatically to POS.",
    icon: Truck,
    cardBg: "bg-[#fff4ef]",
    cardBorder: "border-[#f4b89d]/60",
    iconBg: "bg-[#fde2d4]",
    iconColor: "text-[#EB1700]",
    titleColor: "text-[#EB1700]",
    accessory: <LogoDoorDash />,
  },
  {
    num: 2,
    title: "Deliverect",
    description: "Marketplace orders centralized into POS.",
    icon: Store,
    cardBg: "bg-emerald-50/60",
    cardBorder: "border-emerald-200/60",
    iconBg: "bg-emerald-100/80",
    iconColor: "text-emerald-600",
    titleColor: "text-emerald-600",
    accessory: <LogoDeliverect />,
  },
  {
    num: 3,
    title: "NMI",
    description: "Online payments via NMI with multiple methods.",
    icon: Globe,
    cardBg: "bg-slate-50/80",
    cardBorder: "border-slate-200/80",
    iconBg: "bg-white border border-slate-200/80",
    iconColor: "text-slate-700",
    titleColor: "text-slate-800",
    accessory: (
      <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
        <BadgeVisa />
        <BadgeMC />
        <BadgePayPal />
        <BadgeApplePay />
      </div>
    ),
  },
  {
    num: 4,
    title: "Online Ordering",
    description: "Online ordering platform for customers.",
    icon: ShoppingBag,
    cardBg: "bg-blue-50/60",
    cardBorder: "border-blue-200/60",
    iconBg: "bg-blue-100/80",
    iconColor: "text-blue-600",
    titleColor: "text-blue-600",
  },
  {
    num: 5,
    title: "PAX Terminal",
    description: "In-person card payments processed securely.",
    icon: CreditCard,
    cardBg: "bg-violet-50/60",
    cardBorder: "border-violet-200/60",
    iconBg: "bg-violet-100/80",
    iconColor: "text-violet-600",
    titleColor: "text-violet-600",
    accessory: <LogoPax />,
  },
  {
    num: 6,
    title: "Printer",
    description: "Orders sent to receipt and kitchen printers.",
    icon: Printer,
    cardBg: "bg-orange-50/60",
    cardBorder: "border-orange-200/60",
    iconBg: "bg-orange-100/80",
    iconColor: "text-orange-500",
    titleColor: "text-orange-500",
    accessory: (
      <div className="flex items-center gap-2.5 mt-2">
        <LogoEpson />
        <LogoStar />
      </div>
    ),
  },
];

/* Container 1080 x 540 — all positions in pixels */
const COL_LEFT = 0;
const COL_RIGHT = 800;
const COL_CENTER = 410;
const CARD_W = 280;
const CENTER_W = 280;

function WorkflowMap() {
  const [doordash, deliverect, nmi, webapp, pax, printer] = cardData;

  /* card y positions and heights */
  const yDoor = 30;
  const yDeli = 200;
  const yNmi = 370;
  const hCard = 110;
  const hNmi = 150;

  const yPax = 130;
  const yPrn = 320;
  const hPrn = 140;

  const yMon = 0;
  const hMon = 240; /* monitor frame + stand height */
  const yWeb = 380;

  /* line endpoints in container coords */
  /* monitor screen edges */
  const monLeft = COL_CENTER + 20;
  const monRight = COL_CENTER + CENTER_W - 20;
  const monBottom = yMon + 200; /* bottom of screen frame */

  return (
    <div
      className="relative w-full hidden lg:block mx-auto"
      style={{ maxWidth: "1080px", height: "540px" }}
    >
      {/* SVG connectors */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        viewBox="0 0 1080 540"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* DoorDash → Deliverect (vertical orange) */}
        <line x1={COL_LEFT + 70} y1={yDoor + hCard} x2={COL_LEFT + 70} y2={yDeli} stroke="#EB1700" strokeWidth="2" strokeLinecap="round" />
        <Dot cx={COL_LEFT + 70} cy={yDoor + hCard} fill="#EB1700" />
        <Dot cx={COL_LEFT + 70} cy={yDeli} fill="#EB1700" />

        {/* Deliverect → Monitor (horizontal green) */}
        <line x1={COL_LEFT + CARD_W} y1={yDeli + hCard / 2} x2={monLeft} y2={yDeli + hCard / 2} stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        <Dot cx={COL_LEFT + CARD_W} cy={yDeli + hCard / 2} fill="#10b981" />
        <Dot cx={monLeft} cy={yDeli + hCard / 2} fill="#10b981" />

        {/* NMI → Webapp (horizontal slate) */}
        <line x1={COL_LEFT + CARD_W} y1={yNmi + hNmi / 2} x2={COL_CENTER} y2={yNmi + hNmi / 2} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <Dot cx={COL_LEFT + CARD_W} cy={yNmi + hNmi / 2} fill="#94a3b8" />
        <Dot cx={COL_CENTER} cy={yNmi + hNmi / 2} fill="#94a3b8" />

        {/* Webapp → Monitor (vertical blue) */}
        <line x1={COL_CENTER + CENTER_W / 2} y1={yWeb} x2={COL_CENTER + CENTER_W / 2} y2={monBottom} stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
        <Dot cx={COL_CENTER + CENTER_W / 2} cy={yWeb} fill="#3b82f6" />
        <Dot cx={COL_CENTER + CENTER_W / 2} cy={monBottom} fill="#3b82f6" />

        {/* Monitor → PAX (horizontal blue) */}
        <line x1={monRight} y1={yPax + hCard / 2} x2={COL_RIGHT} y2={yPax + hCard / 2} stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
        <Dot cx={monRight} cy={yPax + hCard / 2} fill="#3b82f6" />
        <Dot cx={COL_RIGHT} cy={yPax + hCard / 2} fill="#3b82f6" />

        {/* Monitor → Printer (L-shape blue) */}
        <polyline
          points={`${monRight},${yDeli + hCard / 2} ${(monRight + COL_RIGHT) / 2},${yDeli + hCard / 2} ${(monRight + COL_RIGHT) / 2},${yPrn + hPrn / 2} ${COL_RIGHT},${yPrn + hPrn / 2}`}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Dot cx={monRight} cy={yDeli + hCard / 2} fill="#3b82f6" />
        <Dot cx={COL_RIGHT} cy={yPrn + hPrn / 2} fill="#3b82f6" />
      </svg>

      {/* Cards positioned absolutely */}
      <div className="absolute z-[2]" style={{ left: COL_LEFT, top: yDoor, width: CARD_W, height: hCard }}>
        <CardItem c={doordash} />
      </div>
      <div className="absolute z-[2]" style={{ left: COL_LEFT, top: yDeli, width: CARD_W, height: hCard }}>
        <CardItem c={deliverect} />
      </div>
      <div className="absolute z-[2]" style={{ left: COL_LEFT, top: yNmi, width: CARD_W, height: hNmi }}>
        <CardItem c={nmi} />
      </div>

      <div className="absolute z-[2]" style={{ left: COL_CENTER, top: yMon, width: CENTER_W, height: hMon }}>
        <MonitorPOS />
      </div>
      <div className="absolute z-[2]" style={{ left: COL_CENTER, top: yWeb, width: CENTER_W, height: hCard }}>
        <CardItem c={webapp} />
      </div>

      <div className="absolute z-[2]" style={{ left: COL_RIGHT, top: yPax, width: CARD_W, height: hCard }}>
        <CardItem c={pax} />
      </div>
      <div className="absolute z-[2]" style={{ left: COL_RIGHT, top: yPrn, width: CARD_W, height: hPrn }}>
        <CardItem c={printer} />
      </div>
    </div>
  );
}

function Dot({ cx, cy, fill }: { cx: number; cy: number; fill: string }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="5" fill="#ffffff" />
      <circle cx={cx} cy={cy} r="4" fill={fill} />
    </>
  );
}

function MonitorPOS() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Monitor frame */}
      <div className="relative bg-gradient-to-b from-[#f8fafc] to-[#e2e8f0] rounded-[14px] p-[10px] border border-slate-300/70 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)]">
        <div className="bg-white rounded-[8px] p-2.5 w-[240px] h-[150px] overflow-hidden">
          {/* POS UI mockup */}
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-100">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="h-1.5 w-12 bg-primary/30 rounded-sm" />
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[
              "bg-emerald-300",
              "bg-blue-300",
              "bg-amber-300",
              "bg-rose-300",
              "bg-blue-300",
              "bg-amber-300",
              "bg-emerald-300",
              "bg-violet-300",
              "bg-amber-300",
              "bg-rose-300",
              "bg-blue-300",
              "bg-emerald-300",
            ].map((bg, i) => (
              <div key={i} className={`h-[24px] rounded-[3px] ${bg}/70`} />
            ))}
          </div>
        </div>
      </div>
      {/* Stand neck */}
      <div className="w-3 h-3 bg-slate-300" />
      {/* Stand base */}
      <div className="w-20 h-1.5 bg-slate-300 rounded-full" />
      {/* Label */}
      <div className="mt-2.5 text-center">
        <div
          className="text-[26px] font-normal text-slate-900 leading-none tracking-[0.02em]"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          POS
        </div>
        <div className="text-[10px] text-slate-500 uppercase tracking-[0.22em] mt-1 font-semibold">
          Central Hub
        </div>
      </div>
    </div>
  );
}

function CardItem({ c }: { c: WorkflowCard }) {
  const Icon = c.icon;
  return (
    <div
      className={`${c.cardBg} ${c.cardBorder} border rounded-[14px] px-3.5 py-3 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)] h-full flex flex-col justify-center`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 w-9 h-9 rounded-[10px] ${c.iconBg} flex items-center justify-center mt-0.5`}
        >
          <Icon className={c.iconColor} size={18} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-[15px] font-bold ${c.titleColor} leading-tight`}>
            {c.title}
          </h4>
          <p className="text-[12px] text-slate-600 leading-[1.45] mt-1">
            {c.description}
          </p>
          {c.accessory && (
            <div className="mt-1.5 flex items-center [&_img]:max-h-6 [&_img]:max-w-[90px] [&_img]:object-contain">
              {c.accessory}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Mobile workflow list                                                      */
/* -------------------------------------------------------------------------- */

const workflowCards = cardData;

function WorkflowCardItem({ card }: { card: WorkflowCard }) {
  return <CardItem c={card} />;
}
