import { useState } from "react";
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
  Monitor,
  ShoppingBag,
  ArrowRight,
  ArrowUp,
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
      className="h-5 w-auto object-contain"
      loading="lazy"
    />
  );
}

function LogoStar() {
  return (
    <img
      src={starLogo}
      alt="Star"
      className="h-5 w-auto object-contain"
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
        <span className="text-[10px] text-slate-400">and more...</span>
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
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="relative py-20 lg:py-[80px] lg:pb-14 bg-gradient-to-b from-[#eef4f9] via-[#f3f7fb] to-white">
      <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
        <div>
          {/* Heading — mobile only (desktop heading lives inside left column for vertical alignment) */}
          <FadeIn>
            <div className="mb-12 lg:hidden">
              <h2
                className="max-w-[760px] text-[3rem] md:text-[4rem] font-normal tracking-[0.005em] leading-[0.95] text-[#1a1a2e]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Powerful Integrations.{" "}
                <span className="text-primary">Seamless Operations.</span>
              </h2>
              <p className="max-w-[760px] mt-6 text-[17px] md:text-[18px] text-black/60 leading-[1.7]">
                Connect your Web POS with trusted partners and tools to automate
                operations, accept payments, manage orders, and grow your business.
              </p>
            </div>
          </FadeIn>

          <div
            className="grid grid-cols-1 gap-10 lg:gap-12 items-start"
            style={{
              gridTemplateColumns: undefined,
              transition:
                "grid-template-columns 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              className="hidden lg:grid items-start col-span-full"
              style={{
                gridTemplateColumns: expanded ? "1fr 2fr" : "1.15fr 0.85fr",
                gap: "64px",
                transition:
                  "grid-template-columns 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {/* Left: heading + subtitle + integration cards */}
              <div className="flex flex-col">
                <FadeIn>
                  <h2
                    className="text-[56px] font-normal tracking-[0.005em] leading-[1] text-[#1a1a2e]"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    Powerful Integrations.{" "}
                    <span className="text-primary">Seamless Operations.</span>
                  </h2>
                  <p className="mt-5 mb-8 text-[17px] md:text-[18px] text-black/60 leading-[1.65]">
                    Connect your Web POS with trusted partners and tools to
                    automate operations, accept payments, manage orders, and grow
                    your business.
                  </p>
                </FadeIn>
                <div className={expanded ? "space-y-2.5" : "space-y-[14px]"}>
                {integrations.map((it, i) => {
                  const Icon = it.icon;
                  return (
                    <FadeIn key={it.title} delay={i * 60}>
                      <div
                        className={`flex items-center gap-3 bg-white border border-slate-200/80 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_-14px_rgba(15,23,42,0.14)] hover:border-slate-300/80 transition-all duration-300 ${
                          expanded
                            ? "p-3 min-h-[64px] rounded-2xl"
                            : "px-6 py-[22px] min-h-[100px] gap-4 rounded-[18px]"
                        }`}
                      >
                        <div
                          className={`flex-shrink-0 rounded-xl ${it.iconBg} flex items-center justify-center transition-all duration-300 ${
                            expanded ? "w-10 h-10" : "w-12 h-12"
                          }`}
                        >
                          <Icon
                            className={it.iconColor}
                            size={expanded ? 18 : 22}
                            strokeWidth={1.8}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3
                            className={`font-semibold text-slate-900 tracking-[-0.005em] leading-tight ${
                              expanded ? "text-[13px]" : "text-[18px] mb-1"
                            }`}
                          >
                            {it.title}
                          </h3>
                          {!expanded && (
                            <p className="text-[14px] text-slate-500 leading-[1.45]">
                              {it.description}
                            </p>
                          )}
                        </div>
                        {!expanded && (
                          <div className="flex-shrink-0 pl-1 [&_img]:max-h-9 [&_img]:max-w-[132px] [&_img]:object-contain">
                            {it.brand}
                          </div>
                        )}
                      </div>
                    </FadeIn>
                  );
                })}
                </div>
              </div>

              {/* Right: workflow panel — swaps between simple timeline and full diagram */}
              <FadeIn delay={0}>
                <div className="flex flex-col mt-0 pt-0">
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <h3
                        className="mt-0 pt-0 text-[2.25rem] md:text-[2.75rem] lg:text-[3rem] font-normal text-[#1a1a2e] tracking-[0.01em] leading-[1.02]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        How It All Works Together
                      </h3>
                      <p className="text-[16px] text-slate-500 mt-3 leading-[1.6]">
                        A simple workflow powered by seamless integrations.
                      </p>
                    </div>
                  </div>

                  <div
                    className={`relative flex-1 flex flex-col bg-gradient-to-br from-[#f6fafd] to-[#eef4fa] border border-slate-200/60 ${
                      expanded
                        ? "p-4 md:p-6 rounded-2xl"
                        : "px-[42px] py-10 rounded-[28px]"
                    }`}
                  >
                    <div
                      key={expanded ? "full" : "simple"}
                      className="workflow-panel flex-1 flex flex-col"
                      style={{
                        animation:
                          "workflowFade 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      {expanded ? <WorkflowDiagram /> : <SimpleTimeline />}
                    </div>
                  </div>

                  {/* Toggle CTA */}
                  <div className="mt-auto pt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setExpanded((v) => !v)}
                      className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-[#015F62] transition-colors cursor-pointer"
                      data-testid="button-toggle-workflow"
                    >
                      <span className="border-b border-transparent group-hover:border-current transition-colors">
                        {expanded ? "Hide full workflow" : "View full workflow"}
                      </span>
                      {expanded ? (
                        <ArrowUp
                          size={16}
                          strokeWidth={2.2}
                          className="transition-transform group-hover:-translate-y-0.5"
                        />
                      ) : (
                        <ArrowRight
                          size={16}
                          strokeWidth={2.2}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      )}
                    </button>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Mobile: stacked cards + simple timeline (no expand) */}
            <div className="lg:hidden space-y-6 col-span-full">
              <div className="space-y-4">
                {integrations.map((it, i) => {
                  const Icon = it.icon;
                  return (
                    <FadeIn key={it.title} delay={i * 60}>
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.05)] min-h-[88px]">
                        <div
                          className={`flex-shrink-0 w-12 h-12 rounded-xl ${it.iconBg} flex items-center justify-center`}
                        >
                          <Icon className={it.iconColor} size={22} strokeWidth={1.8} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-[14.5px] font-semibold text-slate-900">
                            {it.title}
                          </h3>
                          <p className="text-[12.5px] text-slate-500 leading-[1.5] mt-0.5">
                            {it.description}
                          </p>
                        </div>
                      </div>
                    </FadeIn>
                  );
                })}
              </div>
              <div className="bg-gradient-to-br from-[#f6fafd] to-[#eef4fa] rounded-2xl border border-slate-200/60 p-5">
                <h3
                  className="text-[1.75rem] font-normal text-[#1a1a2e] mb-1 tracking-[0.01em] leading-[1.05]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  How It All Works Together
                </h3>
                <p className="text-[13px] text-slate-500 mb-5">
                  A simple workflow powered by seamless integrations.
                </p>
                <SimpleTimeline />
              </div>
            </div>
          </div>

          {/* Bottom benefits bar */}
          <FadeIn delay={180}>
            <div className="mt-12 bg-gradient-to-r from-[#eef6f8] via-[#f5fafb] to-[#eef6f8] rounded-[18px] border border-slate-200/60 px-6 py-[18px]">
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
      </div>
      <style>{`
        @keyframes workflowFade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Simple vertical timeline (default right-side preview)                     */
/* -------------------------------------------------------------------------- */

type TimelineStep = {
  num: number;
  icon: typeof CreditCard;
  title: string;
  description: string;
  accent: string; // tailwind text color
  bg: string; // tailwind bg color
  ring: string; // ring border color
};

const timelineSteps: TimelineStep[] = [
  {
    num: 1,
    icon: CreditCard,
    title: "Payment",
    description: "Process payments securely via PAX or NMI.",
    accent: "text-blue-600",
    bg: "bg-blue-50",
    ring: "border-blue-100",
  },
  {
    num: 2,
    icon: ShoppingBag,
    title: "Orders In",
    description: "Marketplace and online orders flow into your POS.",
    accent: "text-emerald-600",
    bg: "bg-emerald-50",
    ring: "border-emerald-100",
  },
  {
    num: 3,
    icon: Monitor,
    title: "Web POS",
    description: "All orders are managed in one central hub.",
    accent: "text-orange-500",
    bg: "bg-orange-50",
    ring: "border-orange-100",
  },
  {
    num: 4,
    icon: Truck,
    title: "Delivery & Operations",
    description: "Orders are sent to DoorDash for delivery and operations.",
    accent: "text-[#EB1700]",
    bg: "bg-red-50",
    ring: "border-red-100",
  },
  {
    num: 5,
    icon: Printer,
    title: "Print & Fulfill",
    description: "Orders are printed to kitchen and receipt printers.",
    accent: "text-purple-600",
    bg: "bg-purple-50",
    ring: "border-purple-100",
  },
];

function SimpleTimeline() {
  return (
    <div className="relative pl-2 h-full flex">
      {/* Vertical dotted line */}
      <div
        className="absolute top-6 bottom-6 left-[34px] w-px"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(15,23,42,0.18) 50%, transparent 50%)",
          backgroundSize: "1px 6px",
          backgroundRepeat: "repeat-y",
        }}
      />
      <ol className="flex flex-col justify-between gap-[34px] w-full">
        {timelineSteps.map((s) => {
          const Icon = s.icon;
          return (
            <li key={s.num} className="relative flex items-start gap-5">
              {/* Number + icon cluster */}
              <div className="relative flex-shrink-0">
                <div
                  className={`w-[72px] h-[72px] rounded-full ${s.bg} border ${s.ring} flex items-center justify-center shadow-[0_4px_14px_-6px_rgba(15,23,42,0.12)]`}
                >
                  <Icon className={s.accent} size={30} strokeWidth={1.9} />
                </div>
                <span
                  className={`absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white border ${s.ring} ${s.accent} text-[12px] font-bold flex items-center justify-center shadow-sm`}
                >
                  {s.num}
                </span>
              </div>
              <div className="pt-2 min-w-0">
                <div className="text-[22px] font-bold text-slate-900 leading-[1.3] mb-1">
                  {s.title}
                </div>
                <p className="text-[15px] text-slate-500 leading-[1.7] max-w-[280px]">
                  {s.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Workflow diagram                                                          */
/* -------------------------------------------------------------------------- */

type DiagramNode = {
  num: number;
  title: string;
  description: string;
  brand: React.ReactNode;
  /* coords in % */
  x: number;
  y: number;
  /* anchor edge for arrow target on the chip ("right" | "left" | "top" | "bottom") */
  anchor: "right" | "left" | "top" | "bottom";
  arrowLabel: string;
  arrowLabelOut?: string;
};

const diagramNodes: DiagramNode[] = [
  {
    num: 1,
    title: "PAX Terminal",
    description: "In-person card payments processed securely.",
    brand: <LogoPax />,
    x: 12,
    y: 8,
    anchor: "right",
    arrowLabel: "Payment Request",
    arrowLabelOut: "Payment Result",
  },
  {
    num: 2,
    title: "NMI Online Payment",
    description: "Online payments via NMI with multiple methods.",
    brand: (
      <div className="flex flex-col items-end gap-1">
        <LogoNMI />
        <div className="flex items-center gap-1">
          <BadgeVisa />
          <BadgeMC />
          <BadgePayPal />
          <BadgeApplePay />
        </div>
      </div>
    ),
    x: 88,
    y: 8,
    anchor: "left",
    arrowLabel: "Online Payment",
    arrowLabelOut: "Confirmation",
  },
  {
    num: 3,
    title: "DoorDash",
    description: "Delivery orders flow automatically to POS.",
    brand: <LogoDoorDash />,
    x: 8,
    y: 92,
    anchor: "right",
    arrowLabel: "Orders",
    arrowLabelOut: "Order Status",
  },
  {
    num: 4,
    title: "Deliverect",
    description: "Marketplace orders centralized into POS.",
    brand: <LogoDeliverect />,
    x: 92,
    y: 92,
    anchor: "left",
    arrowLabel: "Marketplace Orders",
  },
  {
    num: 5,
    title: "Printers",
    description: "Orders sent to receipt and kitchen printers.",
    brand: (
      <div className="flex items-center gap-2">
        <LogoEpson />
        <span className="text-slate-300">·</span>
        <LogoStar />
      </div>
    ),
    x: 50,
    y: 100,
    anchor: "top",
    arrowLabel: "Print Order",
  },
];

type WorkflowNode = {
  num: number;
  title: string;
  description: string;
  /* Logo to render inside the circular bubble */
  logo: React.ReactNode;
  /* Optional accessory rendered under the text (payment badges, printer brands…) */
  accessory?: React.ReactNode;
  /* Bubble position in container (percentage strings) */
  pos: React.CSSProperties;
  /* Where the text block sits relative to the bubble */
  orientation: "left" | "right" | "center";
  /* Anchor point (in 0–100 viewBox %) where dashed line meets the bubble */
  anchor: { x: number; y: number };
};

const workflowNodes: WorkflowNode[] = [
  {
    num: 1,
    title: "PAX Terminal",
    description: "In-person card payments processed securely.",
    logo: (
      <img
        src={paxLogo}
        alt="PAX"
        className="max-w-[68px] max-h-10 object-contain"
        loading="lazy"
      />
    ),
    pos: { left: "0%", top: "0%" },
    orientation: "right",
    anchor: { x: 18, y: 14 },
  },
  {
    num: 2,
    title: "NMI Online Payment",
    description: "Online payments via multiple methods.",
    logo: (
      <img
        src={nmiLogo}
        alt="NMI"
        className="max-w-[76px] max-h-12 object-contain"
        loading="lazy"
      />
    ),
    accessory: (
      <div className="flex items-center gap-1 mt-2">
        <BadgeVisa />
        <BadgeMC />
        <BadgePayPal />
        <BadgeApplePay />
      </div>
    ),
    pos: { right: "0%", top: "0%" },
    orientation: "left",
    anchor: { x: 82, y: 14 },
  },
  {
    num: 3,
    title: "DoorDash",
    description: "Delivery orders flow automatically to POS.",
    logo: (
      <img
        src={doordashLogo}
        alt="DoorDash"
        className="max-w-[76px] max-h-10 object-contain"
        loading="lazy"
      />
    ),
    pos: { left: "0%", top: "62%" },
    orientation: "right",
    anchor: { x: 18, y: 70 },
  },
  {
    num: 4,
    title: "Deliverect",
    description: "Marketplace orders centralized into POS.",
    logo: (
      <img
        src={deliverectLogo}
        alt="Deliverect"
        className="max-w-[76px] max-h-9 object-contain"
        loading="lazy"
      />
    ),
    pos: { right: "0%", top: "62%" },
    orientation: "left",
    anchor: { x: 82, y: 70 },
  },
  {
    num: 5,
    title: "Printers",
    description: "Orders sent to receipt and kitchen printers.",
    logo: <Printer className="text-primary" size={40} strokeWidth={1.6} />,
    accessory: (
      <div className="inline-flex items-center gap-2 mt-2.5 bg-white border border-slate-200/80 rounded-full px-3.5 py-2 shadow-[0_3px_10px_rgba(0,0,0,0.05)]">
        <LogoEpson />
        <span className="text-slate-300">·</span>
        <LogoStar />
      </div>
    ),
    pos: { left: "50%", top: "78%", transform: "translateX(-50%)" },
    orientation: "center",
    anchor: { x: 50, y: 86 },
  },
];

type FlowLabel = {
  arrow: "→" | "←";
  text: string;
  x: number;
  y: number;
  variant?: "primary" | "muted";
};

const flowLabels: FlowLabel[] = [
  { arrow: "→", text: "Payment Request", x: 30, y: 24, variant: "primary" },
  { arrow: "←", text: "Payment Result", x: 30, y: 30, variant: "muted" },
  { arrow: "→", text: "Online Payment", x: 70, y: 24, variant: "primary" },
  { arrow: "←", text: "Confirmation", x: 70, y: 30, variant: "muted" },
  { arrow: "→", text: "Orders", x: 26, y: 56, variant: "primary" },
  { arrow: "←", text: "Order Status", x: 26, y: 61, variant: "muted" },
  { arrow: "→", text: "Marketplace Orders", x: 74, y: 58, variant: "primary" },
  { arrow: "→", text: "Print Order", x: 50, y: 71, variant: "primary" },
  { arrow: "←", text: "Print Confirmation", x: 50, y: 75, variant: "muted" },
];

function WorkflowDiagram() {
  return (
    <div className="relative w-full min-h-[1050px] px-6 pt-16 pb-28">
      {/* SVG dashed connectors layer */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {workflowNodes.map((n) => (
          <line
            key={`line-${n.num}`}
            x1={n.anchor.x}
            y1={n.anchor.y}
            x2="50"
            y2="50"
            stroke="#7fd0d7"
            strokeWidth="0.3"
            strokeDasharray="1 1"
            strokeLinecap="round"
          />
        ))}
        {/* Decorative orbital rings around the hub */}
        <circle
          cx="50"
          cy="50"
          r="14"
          fill="none"
          stroke="#018B8F"
          strokeOpacity="0.18"
          strokeWidth="0.18"
          strokeDasharray="0.6 0.8"
        />
        <circle
          cx="50"
          cy="50"
          r="20"
          fill="none"
          stroke="#018B8F"
          strokeOpacity="0.1"
          strokeWidth="0.15"
          strokeDasharray="0.4 0.8"
        />
      </svg>

      {/* Floating action labels along connection lines */}
      {flowLabels.map((l, i) => (
        <FloatingLabel
          key={i}
          arrow={l.arrow}
          text={l.text}
          variant={l.variant}
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      {/* Center hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[4]">
        <CenterHub />
      </div>

      {/* Partner cards */}
      {workflowNodes.map((n) => (
        <NodeCard key={n.num} node={n} />
      ))}
    </div>
  );
}

function CenterHub() {
  return (
    <div className="relative">
      {/* Soft outer glow */}
      <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 blur-xl" />
      {/* Dotted orbital ring */}
      <div
        className="absolute -inset-5 rounded-full pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, transparent 64%, transparent 64%)",
          border: "1.5px dashed rgba(1,139,143,0.25)",
        }}
      />
      <div className="relative w-[190px] h-[190px] rounded-full bg-gradient-to-br from-primary to-[#015F62] shadow-[0_22px_50px_-14px_rgba(1,139,143,0.6)] flex items-center justify-center">
        {/* Browser-style POS mockup */}
        <div className="w-[126px]">
          <div className="bg-white rounded-lg p-2 shadow-lg">
            {/* Browser top bar */}
            <div className="flex items-center gap-1 mb-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <div className="ml-auto h-1.5 w-8 bg-primary/40 rounded-sm" />
            </div>
            {/* POS grid */}
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-[18px] rounded-[3px] ${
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
      </div>
      {/* Label below */}
      <div className="absolute -bottom-[68px] left-1/2 -translate-x-1/2 text-center whitespace-nowrap z-[5] bg-white/80 backdrop-blur-sm rounded-xl px-4 py-1.5">
        <div className="text-[18px] font-bold text-slate-900 leading-none">
          Web POS
        </div>
        <div className="text-[10.5px] text-slate-500 uppercase tracking-[0.22em] mt-1.5 font-semibold">
          Central Hub
        </div>
      </div>
      <Monitor className="hidden" />
    </div>
  );
}

function NodeCard({ node }: { node: WorkflowNode }) {
  const isCenter = node.orientation === "center";
  const isLeft = node.orientation === "left"; // text sits to the LEFT of bubble

  return (
    <div
      style={{ position: "absolute", ...node.pos }}
      className="z-[7]"
    >
      <div
        className={`flex gap-4 ${
          isCenter
            ? "flex-col items-center text-center"
            : isLeft
              ? "flex-row-reverse items-center"
              : "flex-row items-center"
        }`}
      >
        {/* Logo bubble */}
        <div className="relative flex-shrink-0">
          {/* Step number badge */}
          <div className="absolute -top-1 -left-1 z-10 w-[30px] h-[30px] rounded-full bg-primary text-white text-[13px] font-bold flex items-center justify-center shadow-[0_4px_10px_-2px_rgba(1,139,143,0.5)] ring-[3px] ring-white">
            {node.num}
          </div>
          <div
            className="w-[112px] h-[112px] rounded-full bg-white flex items-center justify-center border border-primary/15"
            style={{
              boxShadow:
                "0 18px 45px rgba(0,0,0,0.08), 0 0 0 14px rgba(1,139,143,0.06)",
            }}
          >
            {node.logo}
          </div>
        </div>

        {/* Text block */}
        <div
          className={`max-w-[180px] ${
            isCenter
              ? "items-center"
              : isLeft
                ? "text-right items-end"
                : "text-left items-start"
          } flex flex-col`}
        >
          <h4 className="text-[15px] font-bold text-primary leading-tight">
            {node.title}
          </h4>
          <p className="text-[12px] text-slate-500 leading-[1.45] mt-1">
            {node.description}
          </p>
          {node.accessory}
        </div>
      </div>
    </div>
  );
}

function FloatingLabel({
  arrow,
  text,
  variant = "primary",
  style,
}: {
  arrow: "→" | "←";
  text: string;
  variant?: "primary" | "muted";
  style?: React.CSSProperties;
}) {
  const isPrimary = variant === "primary";
  return (
    <div
      className="absolute z-[6] pointer-events-none"
      style={style}
    >
      <span
        className={`inline-block text-[10px] font-semibold rounded-full px-2.5 py-[5px] shadow-[0_4px_12px_rgba(0,0,0,0.06)] whitespace-nowrap border ${
          isPrimary
            ? "text-primary bg-white/95 border-primary/15"
            : "text-slate-500 bg-white/95 border-slate-200"
        }`}
      >
        {arrow} {text}
      </span>
    </div>
  );
}
