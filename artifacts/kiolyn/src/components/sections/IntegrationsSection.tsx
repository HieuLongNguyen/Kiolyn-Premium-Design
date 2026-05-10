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
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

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
    brand: (
      <div className="text-right">
        <div className="text-[15px] font-bold tracking-tight text-slate-900">PAX</div>
        <div className="text-[11px] text-slate-500">paxtechnology.com</div>
      </div>
    ),
  },
  {
    icon: Truck,
    iconBg: "bg-red-50",
    iconColor: "text-red-500",
    title: "Automate Processes",
    description: "Streamline delivery and operations with DoorDash.",
    brand: (
      <div className="text-[15px] font-bold tracking-tight text-red-500">
        DoorDash
      </div>
    ),
  },
  {
    icon: Store,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Marketplace Integration",
    description: "Deliverect centralizes marketplace orders into your POS.",
    brand: (
      <div className="text-[15px] font-bold lowercase tracking-tight text-emerald-600">
        deliverect
      </div>
    ),
  },
  {
    icon: Globe,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    title: "Online Payments (NMI)",
    description: "Accept online payments via NMI with multiple payment methods.",
    brand: (
      <div className="flex flex-col items-end gap-1.5">
        <div className="text-[15px] font-bold tracking-tight text-purple-700">NMI</div>
        <div className="flex items-center gap-1">
          {["Visa", "MC", "PP", "Pay"].map((p) => (
            <span
              key={p}
              className="text-[9px] font-semibold text-slate-600 bg-white border border-slate-200 rounded px-1.5 py-0.5"
            >
              {p}
            </span>
          ))}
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
      <div className="text-right">
        <div className="text-[13px] font-semibold tracking-tight text-slate-800">
          EPSON · Star
        </div>
        <div className="text-[11px] text-slate-500">and more...</div>
      </div>
    ),
  },
];

type Node = {
  icon: typeof CreditCard;
  label: string;
  sub: string;
  color: string;
  bg: string;
};

const nodes: Node[] = [
  {
    icon: CreditCard,
    label: "PAX Terminal",
    sub: "In-person card payments",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Globe,
    label: "NMI Online",
    sub: "Online payments, multiple methods",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Truck,
    label: "DoorDash",
    sub: "Delivery orders flow to POS",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: Store,
    label: "Deliverect",
    sub: "Marketplace orders centralized",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Printer,
    label: "Printers",
    sub: "Receipt & kitchen printing",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
];

const benefits = [
  { icon: ShieldCheck, label: "Secure & Reliable" },
  { icon: Workflow, label: "Automated Workflows" },
  { icon: RefreshCw, label: "Real-time Sync" },
  { icon: Gauge, label: "Operational Efficiency" },
  { icon: Smile, label: "Better Customer Experience" },
];

export function IntegrationsSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-[#f4f7fb] via-[#f7f9fc] to-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-[2rem] md:text-[2.5rem] lg:text-[2.85rem] font-bold tracking-[-0.02em] leading-[1.1] text-[#1a1a2e]">
              Powerful Integrations.{" "}
              <span className="text-primary">Seamless Operations.</span>
            </h2>
            <p className="mt-5 text-[16px] md:text-[17px] text-black/60 leading-[1.6]">
              Connect your Web POS with trusted partners and tools to automate
              operations, accept payments, manage orders, and grow your business.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="bg-white rounded-[28px] border border-slate-200/70 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.15),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-6 md:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
              {/* Left: Integration cards */}
              <div className="space-y-4">
                {integrations.map((it, i) => {
                  const Icon = it.icon;
                  return (
                    <FadeIn key={it.title} delay={i * 60}>
                      <div className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.12)] hover:border-slate-300/80 transition-all duration-300">
                        <div
                          className={`flex-shrink-0 w-12 h-12 rounded-xl ${it.iconBg} flex items-center justify-center`}
                        >
                          <Icon className={it.iconColor} size={22} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-[15px] font-semibold text-slate-900 tracking-[-0.005em]">
                            {it.title}
                          </h3>
                          <p className="text-[13.5px] text-slate-500 leading-[1.5] mt-0.5">
                            {it.description}
                          </p>
                        </div>
                        <div className="flex-shrink-0 pl-2">{it.brand}</div>
                      </div>
                    </FadeIn>
                  );
                })}
              </div>

              {/* Right: Workflow diagram */}
              <div className="flex flex-col">
                <div className="mb-6">
                  <h3 className="text-[1.35rem] md:text-[1.5rem] font-bold text-[#1a1a2e] tracking-[-0.01em]">
                    How It All Works Together
                  </h3>
                  <p className="text-[14px] text-slate-500 mt-1.5">
                    A simple workflow powered by seamless integrations.
                  </p>
                </div>

                <div className="relative flex-1 bg-gradient-to-br from-[#f8fbff] to-[#f1f6fb] rounded-2xl border border-slate-200/60 p-6 md:p-8 min-h-[440px]">
                  <WorkflowDiagram />
                </div>
              </div>
            </div>

            {/* Bottom benefits bar */}
            <FadeIn delay={120}>
              <div className="mt-10 lg:mt-12 bg-gradient-to-r from-[#f0f7fa] via-white to-[#f0f7fa] rounded-2xl border border-slate-200/60 px-4 md:px-8 py-5">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-2">
                  {benefits.map((b, i) => {
                    const Icon = b.icon;
                    return (
                      <div
                        key={b.label}
                        className={`flex items-center gap-2.5 justify-center md:justify-start lg:justify-center px-2 ${
                          i !== 0 ? "lg:border-l lg:border-slate-200/70" : ""
                        }`}
                      >
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="text-primary" size={18} />
                        </div>
                        <span className="text-[13px] font-medium text-slate-700 leading-tight">
                          {b.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function WorkflowDiagram() {
  // 5 nodes positioned around a central hub on a 2-col responsive grid
  // Use absolute SVG dotted lines on lg, simple stacked layout on mobile
  return (
    <div className="relative w-full h-full min-h-[400px]">
      {/* SVG dotted connectors (visible on md+) */}
      <svg
        className="absolute inset-0 w-full h-full hidden md:block pointer-events-none"
        viewBox="0 0 400 440"
        preserveAspectRatio="none"
      >
        {[
          { x: 80, y: 70 },
          { x: 320, y: 70 },
          { x: 50, y: 220 },
          { x: 350, y: 220 },
          { x: 200, y: 380 },
        ].map((p, i) => (
          <line
            key={i}
            x1={p.x}
            y1={p.y}
            x2="200"
            y2="220"
            stroke="#018B8F"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
        ))}
      </svg>

      {/* Nodes layout */}
      <div className="relative w-full h-full grid grid-cols-3 grid-rows-3 gap-3 items-center justify-items-center">
        {/* Top-left: PAX */}
        <NodeChip node={nodes[0]} className="col-start-1 row-start-1" />
        {/* Top-right: NMI */}
        <NodeChip node={nodes[1]} className="col-start-3 row-start-1" />

        {/* Center hub */}
        <div className="col-start-2 row-start-2 flex flex-col items-center">
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary to-[#015F62] shadow-[0_12px_30px_-8px_rgba(1,139,143,0.5)] flex items-center justify-center">
            <Monitor className="text-white" size={34} strokeWidth={1.8} />
            <div className="absolute -inset-2 rounded-full border border-primary/20" />
          </div>
          <div className="mt-3 text-center">
            <div className="text-[14px] font-bold text-slate-900">Web POS</div>
            <div className="text-[11px] text-slate-500 uppercase tracking-wider">
              Central Hub
            </div>
          </div>
        </div>

        {/* Mid-left: Deliverect (visual swap to balance) */}
        <NodeChip node={nodes[3]} className="col-start-1 row-start-2" />
        {/* Mid-right: DoorDash */}
        <NodeChip node={nodes[2]} className="col-start-3 row-start-2" />

        {/* Bottom center: Printers */}
        <NodeChip node={nodes[4]} className="col-start-2 row-start-3" />
      </div>
    </div>
  );
}

function NodeChip({ node, className = "" }: { node: Node; className?: string }) {
  const Icon = node.icon;
  return (
    <div
      className={`relative z-10 w-full max-w-[140px] bg-white rounded-xl border border-slate-200/80 shadow-[0_4px_14px_-4px_rgba(15,23,42,0.08)] px-3 py-2.5 flex flex-col items-center text-center ${className}`}
    >
      <div
        className={`w-9 h-9 rounded-lg ${node.bg} flex items-center justify-center mb-1.5`}
      >
        <Icon className={node.color} size={18} />
      </div>
      <div className="text-[12px] font-semibold text-slate-900 leading-tight">
        {node.label}
      </div>
      <div className="text-[10.5px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
        {node.sub}
      </div>
    </div>
  );
}
