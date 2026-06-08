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
  Monitor,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { useI18n } from "@/lib/i18n";
import paxLogo from "@assets/image_1778415062443.png";
import paxDeviceImg from "@assets/image_1778673384239.png";
import kioskImg from "@assets/image_1779164104085.png";
import doordashLogo from "@assets/image_1778415100491_nobg.png";
import deliverectLogo from "@assets/image_1778671086958.png";
import nmiLogo from "@assets/image_1778415153018.png";
import epsonLogo from "@assets/image_1778415174764.png";
import starLogo from "@assets/image_1778415211313.png";
import tyssoLogo from "@assets/image_1778654928110.png";
import uberEatsLogo from "@assets/image_1779163614536.png";
import grabFoodLogo from "@assets/image_1779163652024.png";
import grubhubLogo from "@assets/image_1779163675966.png";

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

function LogoTysso() {
  return (
    <img
      src={tyssoLogo}
      alt="TYSSO"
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
    title: "integrations.items.creditCard.title",
    description: "integrations.items.creditCard.description",
    brand: <LogoPax />,
  },
  {
    icon: Truck,
    iconBg: "bg-red-50",
    iconColor: "text-[#EB1700]",
    title: "integrations.items.automate.title",
    description: "integrations.items.automate.description",
    brand: <LogoDoorDash />,
  },
  {
    icon: Store,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "integrations.items.marketplace.title",
    description: "integrations.items.marketplace.description",
    brand: (
      <div className="flex items-center gap-2">
        <img src={uberEatsLogo} alt="Uber Eats" className="h-7 w-7 rounded-md object-contain" loading="lazy" />
        <img src={grabFoodLogo} alt="GrabFood" className="h-7 w-7 rounded-md object-contain" loading="lazy" />
        <img src={grubhubLogo} alt="Grubhub" className="h-7 w-auto rounded-md object-contain" loading="lazy" />
      </div>
    ),
  },
  {
    icon: Globe,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    title: "integrations.items.onlinePayments.title",
    description: "integrations.items.onlinePayments.description",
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
    title: "integrations.items.printer.title",
    description: "integrations.items.printer.description",
    brand: (
      <div className="flex items-center gap-2">
        <LogoEpson />
        <span className="text-slate-300">·</span>
        <LogoStar />
        <span className="text-slate-300">·</span>
        <LogoTysso />
      </div>
    ),
  },
];

const benefits = [
  { icon: ShieldCheck, label: "integrations.benefits.0" },
  { icon: Workflow, label: "integrations.benefits.1" },
  { icon: RefreshCw, label: "integrations.benefits.2" },
  { icon: Gauge, label: "integrations.benefits.3" },
  { icon: Smile, label: "integrations.benefits.4" },
];

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export function IntegrationsSection() {
  const { t } = useI18n();
  const leftCards = [integrations[1], integrations[2]];
  const rightCards = [integrations[0], integrations[4]];
  const centerCard = integrations[3];

  return (
    <section className="relative py-20 lg:py-[80px] lg:pb-14 bg-gradient-to-b from-[#eef4f9] via-[#f3f7fb] to-white">
      <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
        {/* Heading */}
        <FadeIn>
          <div className="mb-12">
            <h2
              className="text-[3rem] md:text-[3.75rem] lg:text-[4rem] font-normal tracking-[0.005em] leading-[0.95] text-[#1a1a2e] whitespace-nowrap"
              style={{ fontFamily: "var(--app-font-serif)" }}
            >
              {t("integrations.heading")
                .split(/\{\{(.+?)\}\}/)
                .map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-primary">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
            </h2>
            <p className="mt-6 text-[17px] md:text-[18px] text-black/60 leading-[1.7] whitespace-nowrap">
              {t("integrations.subtitle")}
            </p>
          </div>
        </FadeIn>

        {/* Integration cards — 2 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-7 gap-y-[18px] items-stretch">
          <div className="flex flex-col gap-[18px]">
            {leftCards.map((it, i) => (
              <IntegrationCard key={it.title} it={it} delay={i * 60} />
            ))}
          </div>
          <div className="flex flex-col gap-[18px]">
            {rightCards.map((it, i) => (
              <IntegrationCard key={it.title} it={it} delay={i * 60} />
            ))}
          </div>
        </div>

        {/* Online Payments — centered full-width row */}
        <div className="mt-[18px] flex justify-center">
          <div className="w-full lg:max-w-[640px]">
            <IntegrationCard it={centerCard} delay={120} />
          </div>
        </div>

        {/* Workflow map — breaks out of parent padding to span wider */}
        <div className="mt-20 lg:mt-24 lg:-ml-16 xl:-ml-24 lg:-mr-12 xl:-mr-16">
          <FadeIn>
            <div className="text-center mb-10 lg:mb-14 px-6">
              <h3
                className="text-[30px] font-normal text-[#1a1a2e] tracking-[0.005em] leading-[0.95]"
                style={{ fontFamily: "var(--app-font-serif)" }}
              >
                {t("workflow.heading")}
              </h3>
            </div>
          </FadeIn>

          {/* Desktop workflow map */}
          <FadeIn delay={120}>
            <div className="hidden lg:block">
              <WorkflowMap />
            </div>
          </FadeIn>

          {/* Mobile/tablet: same workflow map, horizontally scrollable */}
          <FadeIn delay={120}>
            <div
              className="lg:hidden w-full overflow-x-auto py-4 -mx-4 px-4"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              <div style={{ width: "1500px", maxWidth: "none" }}>
                <WorkflowMap />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom benefits bar */}
        <FadeIn delay={180}>
          <div className="mt-6 bg-gradient-to-r from-[#eef6f8] via-[#f5fafb] to-[#eef6f8] rounded-[18px] border border-slate-200/60 px-5 py-[18px] md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-4 md:gap-2 items-start">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className={`flex items-start lg:items-center gap-2.5 md:gap-3 lg:justify-center px-0 md:px-3 min-w-0 ${
                      i !== 0 ? "lg:border-l lg:border-slate-200/70" : ""
                    }`}
                  >
                    <div className="w-9 h-9 md:w-9 md:h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={18} strokeWidth={2} />
                    </div>
                    <span className="text-[13px] md:text-[14px] font-semibold text-slate-700 leading-[1.25] min-w-0">
                      {t(b.label)}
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
  const { t } = useI18n();
  const Icon = it.icon;
  return (
    <FadeIn delay={delay} className="h-full">
      <div className="flex items-center gap-4 bg-white border border-slate-200/80 rounded-[18px] px-5 py-5 min-h-[96px] h-full shadow-[0_2px_10px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_-14px_rgba(15,23,42,0.14)] hover:border-slate-300/80 transition-all duration-300">
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-xl ${it.iconBg} flex items-center justify-center`}
        >
          <Icon className={it.iconColor} size={22} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[17px] font-semibold text-slate-900 mb-1 tracking-[-0.005em] leading-tight">
            {t(it.title)}
          </h3>
          <p className="text-[13.5px] text-slate-500 leading-[1.5]">
            {t(it.description)}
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
    title: "workflow.cards.doordash.title",
    description: "workflow.cards.doordash.description",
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
    title: "workflow.cards.marketplace.title",
    description: "workflow.cards.marketplace.description",
    icon: Store,
    cardBg: "bg-emerald-50/60",
    cardBorder: "border-emerald-200/60",
    iconBg: "bg-emerald-100/80",
    iconColor: "text-emerald-600",
    titleColor: "text-emerald-600",
    accessory: (
      <div className="flex items-center gap-2 mt-1">
        <img src={uberEatsLogo} alt="Uber Eats" className="h-7 w-7 rounded-md object-contain" loading="lazy" />
        <img src={grabFoodLogo} alt="GrabFood" className="h-7 w-7 rounded-md object-contain" loading="lazy" />
        <img src={grubhubLogo} alt="Grubhub" className="h-7 w-auto rounded-md object-contain" loading="lazy" />
      </div>
    ),
  },
  {
    num: 3,
    title: "workflow.cards.nmi.title",
    description: "workflow.cards.nmi.description",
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
    title: "workflow.cards.onlineOrdering.title",
    description: "workflow.cards.onlineOrdering.description",
    icon: ShoppingBag,
    cardBg: "bg-blue-50/60",
    cardBorder: "border-blue-200/60",
    iconBg: "bg-blue-100/80",
    iconColor: "text-blue-600",
    titleColor: "text-blue-600",
  },
  {
    num: 5,
    title: "workflow.cards.pax.title",
    description: "workflow.cards.pax.description",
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
    title: "workflow.cards.kiosk.title",
    description: "workflow.cards.kiosk.description",
    icon: Monitor,
    cardBg: "bg-teal-50/60",
    cardBorder: "border-teal-200/60",
    iconBg: "bg-teal-100/80",
    iconColor: "text-teal-600",
    titleColor: "text-teal-700",
  },
  {
    num: 7,
    title: "workflow.cards.printer.title",
    description: "workflow.cards.printer.description",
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
        <LogoTysso />
      </div>
    ),
  },
];

/* -------------------------------------------------------------------------- */
/*  Workflow map — absolute layout 1280 x 640                                 */
/* -------------------------------------------------------------------------- */

type CardPos = {
  key: string;
  card: WorkflowCard;
  left?: number;
  right?: number;
  centerX?: boolean;
  top: number;
  width: number;
  height: number;
  bubbleBg: string;
  bubbleContent: React.ReactNode;
  borderColor: string;
};

function WorkflowMap() {
  const [doordash, marketplace, nmi, webapp, pax, kiosk, printer] = cardData;

  const cards: CardPos[] = [
    {
      key: "doordash",
      card: doordash,
      right: 20,
      top: 210,
      width: 420,
      height: 170,
      bubbleBg: "bg-[#fde2d4]",
      bubbleContent: <LogoDoorDash />,
      borderColor: "border-[#f4b89d]/70",
    },
    {
      key: "marketplace",
      card: marketplace,
      left: 20,
      top: 280,
      width: 420,
      height: 170,
      bubbleBg: "bg-emerald-100",
      bubbleContent: <Store className="text-emerald-600" size={44} strokeWidth={1.8} />,
      borderColor: "border-emerald-300/60",
    },
    {
      key: "nmi",
      card: nmi,
      left: 20,
      top: 540,
      width: 420,
      height: 150,
      bubbleBg: "bg-emerald-50 border border-emerald-200",
      bubbleContent: <LogoNMI />,
      borderColor: "border-emerald-300/60",
    },
    {
      key: "webapp",
      card: webapp,
      centerX: true,
      top: 540,
      width: 420,
      height: 150,
      bubbleBg: "bg-blue-100",
      bubbleContent: <ShoppingBag className="text-blue-600" size={46} strokeWidth={1.8} />,
      borderColor: "border-blue-300/60",
    },
    {
      key: "pax",
      card: pax,
      right: 20,
      top: 20,
      width: 420,
      height: 170,
      bubbleBg: "bg-violet-100",
      bubbleContent: <img src={paxDeviceImg} alt="PAX A920 Pro" className="!max-h-[100px] !max-w-[64px] h-auto w-auto object-contain" />,
      borderColor: "border-violet-300/60",
    },
    {
      key: "kiosk",
      card: kiosk,
      left: 20,
      top: 20,
      width: 420,
      height: 170,
      bubbleBg: "bg-teal-100",
      bubbleContent: <img src={kioskImg} alt="Kiosk" className="!max-h-[100px] !max-w-[64px] h-auto w-auto object-contain" />,
      borderColor: "border-teal-300/60",
    },
    {
      key: "printer",
      card: printer,
      right: 20,
      top: 400,
      width: 420,
      height: 170,
      bubbleBg: "bg-orange-100",
      bubbleContent: <Printer className="text-orange-500" size={44} strokeWidth={1.8} />,
      borderColor: "border-orange-300/60",
    },
  ];

  /* coordinates */
  const W = 1500;
  const H = 760;
  const cx = W / 2;

  /* POS hub: 340x260, centered vertically between row1 top (20) and row3 bot (570) */
  const posW = 340;
  const posH = 260;
  const posTop = 165;
  const xPosLeft = cx - posW / 2;
  const xPosRight = cx + posW / 2;
  const yPosBot = posTop + posH;

  /* left edges */
  const xDoorBubbleCenter = 20 + 28 + 48; /* card-left + px-7 + half bubble (96/2) = 96 */
  const xLeftCardRight = 20 + 420;
  const xNmiRight = 20 + 420;

  /* right edges (all right cards same width 420) */
  const xPaxLeft = W - 20 - 420;
  const xKioskLeft = W - 20 - 420;
  const xPrinterLeft = W - 20 - 420;

  /* y-mids — rows at top 20, 210, 400 with h=170 */
  const yDoorMid = 20 + 85;
  const yMarketMid = 280 + 85;
  const yNmiMid = 540 + 75;
  const yWebTop = 540;
  const yPaxMid = 20 + 85;
  const yKioskMid = 210 + 85;
  const yPrnMid = 400 + 85;

  return (
    <div
      className="relative w-full mx-auto"
      style={{ maxWidth: "1500px", height: `${H}px` }}
    >
      {/* SVG connectors */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="arrowOrange" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" fill="#ff4b1f" />
          </marker>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" fill="#13a86b" />
          </marker>
          <marker id="arrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" fill="#1d7fe8" />
          </marker>
        </defs>

        {/* Kiosk → POS (teal straight elbow into POS) */}
        <polyline
          points={`${xLeftCardRight},${yDoorMid} ${xPosLeft - 30},${yDoorMid} ${xPosLeft - 30},${posTop + 25} ${xPosLeft - 6},${posTop + 25}`}
          fill="none"
          stroke="#13a86b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#arrowGreen)"
        />
        <Dot cx={xLeftCardRight} cy={yDoorMid} fill="#13a86b" />

        {/* Marketplace → POS (green elbow into POS center) */}
        <polyline
          points={`${xLeftCardRight},${yMarketMid} ${(xLeftCardRight + xPosLeft) / 2},${yMarketMid} ${(xLeftCardRight + xPosLeft) / 2},${posTop + posH / 2} ${xPosLeft - 6},${posTop + posH / 2}`}
          fill="none"
          stroke="#13a86b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#arrowGreen)"
        />
        <Dot cx={xLeftCardRight} cy={yMarketMid} fill="#13a86b" />

        {/* NMI → Webapp (green horizontal) */}
        <line x1={xNmiRight} y1={yNmiMid} x2={cx - 210 - 6} y2={yNmiMid} stroke="#13a86b" strokeWidth="3" strokeLinecap="round" markerEnd="url(#arrowGreen)" />
        <Dot cx={xNmiRight} cy={yNmiMid} fill="#13a86b" />

        {/* Webapp → POS (blue vertical up) */}
        <line x1={cx} y1={yWebTop} x2={cx} y2={yPosBot + 6} stroke="#1d7fe8" strokeWidth="3" strokeLinecap="round" markerEnd="url(#arrowBlue)" />
        <Dot cx={cx} cy={yWebTop} fill="#1d7fe8" />

        {/* POS → PAX (blue elbow, top row) */}
        <polyline
          points={`${xPosRight},${posTop + 20} ${xPosRight + 30},${posTop + 20} ${xPosRight + 30},${yPaxMid} ${xPaxLeft - 6},${yPaxMid}`}
          fill="none"
          stroke="#1d7fe8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#arrowBlue)"
        />
        <Dot cx={xPosRight} cy={posTop + 20} fill="#1d7fe8" />

        {/* POS → DoorDash (orange horizontal, mid row) */}
        <line x1={xPosRight} y1={yKioskMid} x2={xKioskLeft - 6} y2={yKioskMid} stroke="#ff4b1f" strokeWidth="3" strokeLinecap="round" markerEnd="url(#arrowOrange)" />
        <Dot cx={xPosRight} cy={yKioskMid} fill="#ff4b1f" />

        {/* POS → Printer (blue elbow, bot row) */}
        <polyline
          points={`${xPosRight},${yPosBot - 20} ${xPosRight + 30},${yPosBot - 20} ${xPosRight + 30},${yPrnMid} ${xPrinterLeft - 6},${yPrnMid}`}
          fill="none"
          stroke="#1d7fe8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#arrowBlue)"
        />
        <Dot cx={xPosRight} cy={yPosBot - 20} fill="#1d7fe8" />
      </svg>

      {/* Cards */}
      {cards.map((cp) => (
        <div
          key={cp.key}
          className="absolute z-[2]"
          style={{
            left: cp.centerX ? "50%" : cp.left,
            right: cp.right,
            top: cp.top,
            width: cp.width,
            height: cp.height,
            transform: cp.centerX ? "translateX(-50%)" : undefined,
          }}
        >
          <BigCard cp={cp} />
        </div>
      ))}

      {/* POS hub (center anchor) */}
      <div
        className="absolute z-[2]"
        style={{
          left: "50%",
          top: posTop,
          width: posW,
          height: posH,
          transform: "translateX(-50%)",
        }}
      >
        <PosHubCard />
      </div>
    </div>
  );
}

function Dot({ cx, cy, fill }: { cx: number; cy: number; fill: string }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="6" fill="#ffffff" />
      <circle cx={cx} cy={cy} r="4.5" fill={fill} />
    </>
  );
}

function BigCard({ cp }: { cp: CardPos }) {
  const { t } = useI18n();
  const { card, bubbleBg, bubbleContent, borderColor } = cp;
  const isPax = cp.key === "pax";

  return (
    <div
      className={`bg-white/85 backdrop-blur-md border ${borderColor} ${isPax ? "rounded-[32px] px-8 py-7 gap-7" : "rounded-[28px] px-7 py-6 gap-6"} h-full shadow-[0_20px_60px_-20px_rgba(15,23,42,0.12),0_6px_20px_-10px_rgba(15,23,42,0.06)] flex items-center`}
    >
      <div
        className={`flex-shrink-0 ${isPax ? "w-[112px] h-[112px] [&_img]:max-w-[80px] [&_img]:max-h-[68px]" : "w-[96px] h-[96px] [&_img]:max-w-[68px] [&_img]:max-h-[56px]"} rounded-full ${bubbleBg} flex items-center justify-center [&_img]:object-contain`}
      >
        {bubbleContent}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`${isPax ? "text-[26px]" : "text-[22px]"} font-extrabold ${card.titleColor} leading-tight tracking-tight`}>
          {t(card.title)}
        </h4>
        <p className={`${isPax ? "text-[16px] mt-2" : "text-[15px] mt-1.5"} text-slate-700 leading-[1.45]`}>
          {t(card.description)}
        </p>
        {card.accessory && (
          <div className="mt-2 flex items-center [&_img]:max-h-7 [&_img]:max-w-[90px] [&_img]:object-contain">
            {card.accessory}
          </div>
        )}
      </div>
    </div>
  );
}

function PosHubCard() {
  const { t } = useI18n();
  return (
    <div className="bg-white/90 backdrop-blur-md border border-blue-300/40 rounded-[28px] px-6 py-5 h-full shadow-[0_28px_70px_-24px_rgba(29,127,232,0.3),0_8px_24px_-12px_rgba(15,23,42,0.08)] flex flex-col items-center justify-center text-center">
      {/* Monitor */}
      <div className="flex flex-col items-center mb-2">
        <div className="bg-gradient-to-b from-[#f8fafc] to-[#e2e8f0] rounded-[10px] p-[7px] border border-slate-300/70 shadow-[0_14px_30px_-12px_rgba(15,23,42,0.22)]">
          <div className="relative bg-white rounded-[6px] p-2 w-[160px] h-[100px] overflow-hidden">
            <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-slate-100">
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-red-400" />
                <div className="w-1 h-1 rounded-full bg-amber-400" />
                <div className="w-1 h-1 rounded-full bg-emerald-400" />
              </div>
              <div className="h-1 w-8 bg-primary/30 rounded-sm" />
            </div>
            <div className="grid grid-cols-4 gap-0.5">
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
                <div key={i} className={`h-[15px] rounded-[2px] ${bg}/75`} />
              ))}
            </div>
            <img
              src={`${import.meta.env.BASE_URL}images/kiolyn-logo.png`}
              alt="Kiolyn"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>
        <div className="w-2 h-2 bg-slate-300" />
        <div className="w-14 h-1 bg-slate-300 rounded-full" />
      </div>
      {/* Title */}
      <div className="text-[36px] font-extrabold text-[#1a1a2e] leading-none tracking-tight">
        {t("workflow.hub.pos")}
      </div>
      <div className="text-[13px] text-slate-600 mt-1 font-medium">
        {t("workflow.hub.centralHub")}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Mobile workflow list                                                      */
/* -------------------------------------------------------------------------- */

const workflowCards = cardData;

function WorkflowCardItem({ card }: { card: WorkflowCard }) {
  const { t } = useI18n();
  const Icon = card.icon;
  return (
    <div className={`${card.cardBg} ${card.cardBorder} border rounded-2xl p-4`}>
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center`}>
          <Icon className={card.iconColor} size={20} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-[15px] font-bold ${card.titleColor} leading-tight`}>
            {t(card.title)}
          </h4>
          <p className="text-[12.5px] text-slate-600 leading-[1.5] mt-1">
            {t(card.description)}
          </p>
          {card.accessory && (
            <div className="mt-1.5 flex items-center [&_img]:max-h-6 [&_img]:max-w-[90px] [&_img]:object-contain">
              {card.accessory}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
