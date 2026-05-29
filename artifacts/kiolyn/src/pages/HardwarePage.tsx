import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Smartphone,
  ShieldCheck,
  Plug,
  Layers,
  Headphones,
  CreditCard,
  Monitor,
  Printer,
  Archive,
  ScanLine,
  Check,
  ChevronDown,
  ChevronUp,
  Wrench,
  Settings,
  Award,
  Gauge,
  Star,
  Crown,
} from "lucide-react";
import posTerminalImg from "@assets/hw_pos_terminal_nb.png";
import receiptPrinterImg from "@assets/hw_receipt_printer_nb.png";
import cashDrawerImg from "@assets/hw_cash_drawer_nb.png";
import pcd428Img from "@assets/image_1780035004317.png";
import barcodeScannerImg from "@assets/hw_barcode_scanner_nb.png";
import paxA920Img from "@assets/pax_a920_nb.png";
import paxM11Img from "@assets/pax_m11_nb.png";
import paxE600Img from "@assets/pax_e600_nb.png";
import printerPrp300lImg from "@assets/printer_prp300l_nb.png";
import printerPrp500Img from "@assets/printer_prp500_nb.png";
import printerStarSp700Img from "@assets/printer_star_sp700_nb.png";
import printerEpsonTmu220Img from "@assets/printer_epson_tmu220_nb.png";
import kitMiniPcImg from "@assets/kit_mini_pc_nb.png";
import kitCustomerDisplayImg from "@assets/kit_customer_display_nb.png";
import kitPaperRollImg from "@assets/kit_paper_roll_nb.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

const products = [
  {
    title: "POS Terminals",
    desc: "High-performance terminals built for speed and reliability.",
    img: posTerminalImg,
    tint: "from-[#018B8F]/10 to-[#018B8F]/0",
    accent: "text-[#018B8F]",
  },
  {
    title: "Receipt Printers",
    desc: "Fast, quiet, and compatible with all major POS systems.",
    img: receiptPrinterImg,
    tint: "from-orange-100 to-orange-50/0",
    accent: "text-orange-600",
  },
  {
    title: "Cash Drawers",
    desc: "Durable, secure, and built to handle every transaction.",
    img: cashDrawerImg,
    tint: "from-purple-100 to-purple-50/0",
    accent: "text-purple-600",
  },
  {
    title: "Barcode Scanners",
    desc: "Accurate scanning for faster checkouts and better inventory.",
    img: barcodeScannerImg,
    tint: "from-blue-100 to-blue-50/0",
    accent: "text-blue-600",
  },
];

const benefits = [
  { Icon: ShieldCheck, title: "Enterprise Grade", desc: "Built for reliability and long-term use." },
  { Icon: Plug, title: "Plug & Play", desc: "Easy to set up and ready to use." },
  { Icon: Layers, title: "Wide Compatibility", desc: "Works seamlessly with Kiolyn POS." },
  { Icon: Headphones, title: "Local Support", desc: "Dedicated support when you need it." },
];

type TabKey = "payment" | "pos" | "printers" | "drawers" | "scanners";

const lineupTabs: { key: TabKey; label: string; Icon: typeof CreditCard }[] = [
  { key: "payment", label: "Payment Devices", Icon: CreditCard },
  { key: "pos", label: "POS Terminals", Icon: Monitor },
  { key: "printers", label: "Receipt Printers", Icon: Printer },
  { key: "drawers", label: "Cash Drawers", Icon: Archive },
  { key: "scanners", label: "Barcode Scanners", Icon: ScanLine },
];

type CategoryMeta = {
  key: TabKey;
  title: string;
  desc: string;
  features: string[];
  cta: string;
  Icon: typeof Monitor;
  accent: string;
  accentBg: string;
  checkColor: string;
};

const categories: CategoryMeta[] = [
  {
    key: "payment",
    title: "Payment Devices",
    desc: "Accept payments anywhere, anytime.",
    features: ["Android POS", "Tap / Chip / Swipe", "Portable & Reliable"],
    cta: "View compatible models",
    Icon: CreditCard,
    accent: "text-[#018B8F]",
    accentBg: "bg-[#018B8F]/10 text-[#018B8F]",
    checkColor: "text-[#018B8F]",
  },
  {
    key: "pos",
    title: "POS Terminals",
    desc: "Reliable terminals for every business environment.",
    features: [
      "Compatible with Windows 11",
      "Multiple screen sizes available",
      "Powerful performance for retail & hospitality",
    ],
    cta: "View compatible models",
    Icon: Monitor,
    accent: "text-emerald-600",
    accentBg: "bg-emerald-100 text-emerald-600",
    checkColor: "text-emerald-500",
  },
  {
    key: "printers",
    title: "Receipt Printers",
    desc: "Fast, reliable printing for every transaction.",
    features: [
      "ESC/POS compatible",
      "Fast, high-quality printing",
      "Print speed: fast, acceptable",
      "Recommended: PRP xxx",
    ],
    cta: "View all printer models",
    Icon: Printer,
    accent: "text-orange-600",
    accentBg: "bg-orange-100 text-orange-600",
    checkColor: "text-orange-500",
  },
  {
    key: "drawers",
    title: "Cash Drawers",
    desc: "Keep your cash secure and organized.",
    features: [
      "Works with any cash drawer",
      "Multiple sizes available",
      "Easy to connect (plug to printer)",
    ],
    cta: "View sizes & models",
    Icon: Archive,
    accent: "text-purple-600",
    accentBg: "bg-purple-100 text-purple-600",
    checkColor: "text-purple-500",
  },
  {
    key: "scanners",
    title: "Barcode Scanners",
    desc: "Accurate scanning for faster checkout and inventory.",
    features: [
      "1D / 2D scanning",
      "USB / Wired connection",
    ],
    cta: "View scanner models",
    Icon: ScanLine,
    accent: "text-blue-600",
    accentBg: "bg-blue-100 text-blue-600",
    checkColor: "text-blue-500",
  },
];

type Product = {
  name: string;
  image: string;
  features: string[];
  subtitle?: string;
  specs?: { label: string; value: string }[];
};

const categoryProducts: Record<TabKey, Product[]> = {
  payment: [
    {
      name: "PAX A920",
      image: paxA920Img,
      features: ["Android POS", '5.5" Touchscreen', "4G / Wi-Fi / Bluetooth", "Contactless Payments"],
    },
    {
      name: "PAX M11",
      image: paxM11Img,
      features: ["Android OS", "Large Touchscreen", "4G / Wi-Fi / BT", "Built-in Printer"],
    },
    {
      name: "PAX E600 Mini",
      image: paxE600Img,
      features: ["Android App", "QR / Tap / Card", "Customer-facing Display", "Lightweight"],
    },
  ],
  pos: [
    {
      name: 'Standard POS 15"',
      image: posTerminalImg,
      features: ["Windows 11 Ready", "Intel Processor", "Capacitive Touchscreen", "Multiple Ports"],
    },
    {
      name: 'Compact POS 12"',
      image: posTerminalImg,
      features: ["Windows 11 Ready", "Space-saving Design", "Fast Performance", "Plug & Play"],
    },
    {
      name: 'Pro POS 17"',
      image: posTerminalImg,
      features: ["Windows 11 Ready", "High-end Specs", "Large Touchscreen", "Built for Volume"],
    },
  ],
  printers: [
    {
      name: "PRP 300L",
      image: printerPrp300lImg,
      features: ["80mm", "300mm/s", "Auto Cutter", "ESC/POS Compatible"],
    },
    {
      name: "PRP 500",
      image: printerPrp500Img,
      features: ["80mm", "250mm/s", "Auto Cutter", "ESC/POS Compatible"],
    },
    {
      name: "Star SP700",
      image: printerStarSp700Img,
      features: ["8.9 lines/sec", "Kitchen & Bar Ready", "USB, Ethernet, Bluetooth"],
    },
    {
      name: "Epson TM-U220",
      image: printerEpsonTmu220Img,
      features: ["Multi-part Receipt Support", "Reliable Kitchen Printing", "ESC/POS Compatible"],
    },
  ],
  drawers: [
    {
      name: "PCD-428",
      subtitle: "Slide Open Cash Drawer",
      image: pcd428Img,
      features: [
        "4 or 5 Bill, 8 Coin Compartments",
        "1 Media Slot",
        "Electronic Open, Manual Lock / Unlock",
        "Open / Lock Status",
        "RJ-12 Interface",
        "RS-232 DB9 / USB Type-A by Converter (optional)",
        "Steel Body, ABS Tray",
      ],
      specs: [
        { label: "Opening Type", value: "Slide Open" },
        { label: "Bill / Coin Compartments", value: "4 or 5 Bill, 8 Coin" },
        { label: "Media Slot", value: "1" },
        { label: "Lock", value: "Electronic Open, Manual Lock / Unlock" },
        { label: "Key Lock", value: "Open / Lock" },
        { label: "Status Detection", value: "Yes" },
        { label: "Interface", value: "RJ-12" },
        { label: "Optional Interface", value: "RS-232 DB9 / USB Type-A by Converter" },
        { label: "Material", value: "Body: Steel, Tray: ABS" },
        { label: "Net Weight", value: "8.3 kg" },
        { label: "Gross Weight", value: "7.2 kg" },
        { label: "Dimensions (W x D x H)", value: "410 x 420 x 100 mm" },
      ],
    },
  ],
  scanners: [
    {
      name: "Wired 1D Scanner",
      image: barcodeScannerImg,
      features: ["1D Barcode Support", "USB Plug & Play", "Fast Scan Rate", "Keystroke Output"],
    },
    {
      name: "Wired 2D Scanner",
      image: barcodeScannerImg,
      features: ["1D / 2D / QR Support", "USB Plug & Play", "Omnidirectional", "Keystroke Output"],
    },
    {
      name: "Hands-free Scanner",
      image: barcodeScannerImg,
      features: ["1D / 2D Support", "Stand Included", "Auto-trigger", "Keystroke Output"],
    },
  ],
};

export default function HardwarePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("payment");

  return (
    <div
      className="min-h-screen bg-white text-[#1a1a2e]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 md:pt-40 pb-20 md:pb-28 bg-gradient-to-b from-[#eff7f8] via-white to-white">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <svg className="absolute top-24 left-[6%]" width="160" height="100" viewBox="0 0 160 100">
            {Array.from({ length: 7 }).map((_, r) =>
              Array.from({ length: 12 }).map((_, c) => (
                <circle key={`${r}-${c}`} cx={c * 12 + 4} cy={r * 12 + 4} r="1.4" fill="#018B8F" opacity="0.18" />
              )),
            )}
          </svg>
          <svg className="absolute bottom-10 left-[2%]" width="220" height="80" viewBox="0 0 220 80" fill="none">
            <path d="M0 40 Q 55 0 110 40 T 220 40" stroke="#018B8F" strokeOpacity="0.16" strokeWidth="1.5" />
            <path d="M0 55 Q 55 15 110 55 T 220 55" stroke="#018B8F" strokeOpacity="0.10" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: heading */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-block px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-5"
              >
                Hardware
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="text-4xl md:text-5xl lg:text-[3.6rem] leading-[1.05] font-bold tracking-tight text-[#1a1a2e]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Powerful Hardware.
                <br />
                Seamless <span className="text-[#018B8F]">Experiences.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mt-5 text-base md:text-lg text-slate-600 max-w-[540px] mx-auto lg:mx-0"
              >
                Reliable, modern, and purpose-built devices that elevate every transaction.
              </motion.p>
            </div>

            {/* Right: hero visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              {/* Teal glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full bg-[#018B8F]/15 blur-3xl" />
              </div>

              {/* Device illustration */}
              <div className="relative">
                <div className="w-[230px] h-[360px] md:w-[270px] md:h-[420px] rounded-[36px] bg-gradient-to-br from-[#1a1a2e] to-[#0f1424] shadow-[0_30px_60px_-20px_rgba(1,139,143,0.45)] p-3">
                  <div className="w-full h-full rounded-[28px] bg-gradient-to-br from-[#018B8F] via-[#02a0a4] to-[#017a7d] flex flex-col items-center justify-center text-white p-6">
                    <Smartphone size={48} className="mb-4 opacity-90" />
                    <div className="text-[11px] uppercase tracking-[0.2em] opacity-80 mb-1">Kiolyn</div>
                    <div className="text-2xl font-bold mb-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      A920Pro
                    </div>
                    <div className="w-full bg-white/15 rounded-xl p-3 backdrop-blur-sm">
                      <div className="text-[10px] uppercase tracking-wider opacity-75">Total</div>
                      <div className="text-xl font-semibold">$248.50</div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1.5 w-full">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="aspect-square bg-white/12 rounded-md" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating product card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="hidden sm:block absolute -left-10 md:-left-20 bottom-10 w-[230px] bg-white rounded-2xl border border-slate-200/80 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.25)] p-4"
                >
                  <div className="text-sm font-bold text-[#1a1a2e]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Kiolyn A920Pro
                  </div>
                  <div className="text-[11px] text-[#018B8F] font-semibold uppercase tracking-wider mt-0.5">
                    Smart Android POS
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    All-in-one performance for any business.
                  </p>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-[#018B8F] hover:gap-1.5 transition-all"
                  >
                    View details <ArrowRight size={12} />
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product cards grid */}
      <section id="products" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-12 md:mb-16">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1a1a2e]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Built for every counter.
            </h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">
              A complete ecosystem of devices engineered to work flawlessly together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={p.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className="group relative bg-white rounded-3xl border border-slate-200/80 p-6 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.18)] hover:shadow-[0_20px_50px_-20px_rgba(1,139,143,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-48 rounded-t-3xl bg-gradient-to-b ${p.tint} pointer-events-none`} />
                <div className="relative w-full h-[180px] flex items-center justify-center mb-6">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    style={{
                      display: "block",
                      maxWidth: "82%",
                      maxHeight: "150px",
                      width: "auto",
                      height: "auto",
                      objectFit: "contain",
                      objectPosition: "center center",
                      margin: "0 auto",
                    }}
                    className="drop-shadow-[0_14px_18px_rgba(15,23,42,0.18)]"
                  />
                </div>
                <div className="relative mt-auto">
                  <h3 className={`text-lg font-bold ${p.accent}`} style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom benefits strip */}
          <div className="mt-12 md:mt-16">
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_14px_44px_-22px_rgba(15,23,42,0.18)] p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-slate-200/70">
                {benefits.map((b) => {
                  const Icon = b.Icon;
                  return (
                    <div
                      key={b.title}
                      className="flex items-start gap-4 md:px-6 first:md:pl-0 last:md:pr-0"
                    >
                      <div className="shrink-0 w-11 h-11 rounded-full bg-[#018B8F]/10 text-[#018B8F] flex items-center justify-center">
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-[15px] font-bold text-[#1a1a2e]"
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {b.title}
                        </div>
                        <p className="text-[13px] text-slate-500 mt-0.5 leading-snug">{b.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware Details / Lineup */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-[#f7fbfb] to-white">
        <div className="container mx-auto px-6 md:px-12 max-w-[1480px]">
          <div className="text-center mb-10 md:mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
              Hardware Details
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1a1a2e]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Explore Our Hardware Lineup
            </h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">
              Find the right devices for your business needs.
            </p>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_36px_-20px_rgba(15,23,42,0.18)] p-2 mb-8 overflow-x-auto">
            <div className="flex items-stretch min-w-max md:min-w-0 md:grid md:grid-cols-5 gap-1">
              {lineupTabs.map((tab) => {
                const Icon = tab.Icon;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                      active ? "text-[#018B8F] bg-[#018B8F]/[0.06]" : "text-slate-500 hover:text-[#018B8F] hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.7} />
                    <span>{tab.label}</span>
                    {active && (
                      <span className="absolute left-4 right-4 -bottom-[1px] h-[3px] rounded-full bg-[#018B8F]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stacked accordion: all categories in order, active expands inline */}
          <div className="bg-white rounded-[22px] border border-slate-200/80 shadow-[0_14px_44px_-22px_rgba(15,23,42,0.10)] divide-y divide-slate-100 overflow-hidden">
            {categories.map((cat) => {
              const Icon = cat.Icon;
              const isActive = activeTab === cat.key;
              const products = categoryProducts[cat.key];
              const colsClass =
                products.length >= 4
                  ? "md:grid-cols-2 lg:grid-cols-4"
                  : "md:grid-cols-2 lg:grid-cols-3";
              return (
                <div key={cat.key}>
                  {/* Row header (always visible, click to toggle/expand) */}
                  <button
                    onClick={() => setActiveTab(cat.key)}
                    className="w-full text-left grid grid-cols-1 md:grid-cols-[1.1fr_2fr_1fr_auto] items-center gap-4 md:gap-6 px-5 md:px-7 py-5 hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`shrink-0 w-10 h-10 rounded-xl ${cat.accentBg} flex items-center justify-center`}>
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-[15px] font-bold text-[#1a1a2e]"
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {cat.title}
                        </div>
                        <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">{cat.desc}</p>
                      </div>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5">
                      {cat.features.map((f) => (
                        <li key={f} className="flex items-start gap-1.5 text-[12.5px] text-slate-600">
                          <Check size={13} className={`${cat.checkColor} mt-0.5 shrink-0`} strokeWidth={2.6} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <span className={`hidden md:inline-flex items-center gap-1 text-xs font-semibold ${cat.accent}`}>
                      {cat.cta} <ArrowRight size={12} />
                    </span>
                    {isActive ? (
                      <ChevronUp size={18} className={`justify-self-end ${cat.accent}`} />
                    ) : (
                      <ChevronDown size={18} className={`justify-self-end ${cat.accent}`} />
                    )}
                  </button>

                  {/* Expanded product cards */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden bg-slate-50/40"
                      >
                        <div className={`px-5 md:px-7 py-6 grid grid-cols-1 sm:grid-cols-2 ${colsClass} gap-4 md:gap-5`}>
                          {products.map((p) => (
                            <ProductCard key={p.name} product={p} accent={cat.accent} checkColor={cat.checkColor} />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete POS Hardware Kits */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-12 max-w-[1480px]">
          <div className="text-center mb-12 md:mb-16">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1a1a2e] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Complete POS Hardware Kits
            </h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">
              Everything you need to run your business, right out of the box.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {kits.map((kit, i) => (
              <motion.div
                key={kit.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_14px_44px_-22px_rgba(15,23,42,0.16)] p-6 md:p-8 flex flex-col"
              >
                {/* Kit header */}
                <div className="flex items-center justify-between gap-3 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div
                      className="shrink-0 px-4 py-2.5 rounded-xl text-white font-extrabold text-base shadow-sm"
                      style={{ background: kit.badgeColor, fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {kit.tag}
                    </div>
                    <div>
                      <div
                        className="text-lg md:text-xl font-bold text-[#1a1a2e]"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {kit.name}
                      </div>
                      <p className="text-[12.5px] text-slate-500 mt-0.5">{kit.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-white text-[11px] font-bold tracking-wide whitespace-nowrap"
                    style={{ background: kit.badgeColor }}
                  >
                    <kit.PillIcon size={13} /> {kit.pill}
                  </span>
                </div>

                {/* Items grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-7 py-7 flex-1">
                  {kit.items.map((it) => (
                    <div key={it.label} className="flex flex-col items-center text-center">
                      <div className="h-[120px] w-full flex items-center justify-center">
                        <img
                          src={it.img}
                          alt={it.label}
                          loading="lazy"
                          className="max-h-[110px] max-w-full object-contain"
                        />
                      </div>
                      <div
                        className="mt-3 text-[13px] font-bold text-[#1a1a2e]"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {it.label}
                      </div>
                      <div className="mt-0.5 text-[11.5px] font-semibold" style={{ color: kit.accentText }}>
                        {it.sub}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Benefits strip */}
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl p-5 mt-auto"
                  style={{ background: kit.stripBg }}
                >
                  {kit.benefits.map((b) => (
                    <div key={b.label} className="flex items-center gap-2.5">
                      <b.Icon size={20} strokeWidth={1.8} style={{ color: kit.accentText }} className="shrink-0" />
                      <span className="text-[12px] text-slate-600 leading-tight">{b.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const kits = [
  {
    tag: "KIT 1",
    name: "STANDARD KIT",
    subtitle: "Reliable & Cost-effective for Small Businesses",
    pill: "STANDARD",
    PillIcon: Star,
    badgeColor: "#018B8F",
    accentText: "#018B8F",
    stripBg: "#f1f7f7",
    items: [
      { img: posTerminalImg, label: "POS Terminal", sub: '15.6" Touch Screen' },
      { img: printerPrp300lImg, label: "Receipt Printer", sub: "PRP 300L" },
      { img: kitMiniPcImg, label: "Mini PC", sub: "POS Box" },
      { img: kitPaperRollImg, label: "Thermal Paper Roll", sub: "80mm x 80mm" },
    ],
    benefits: [
      { Icon: ShieldCheck, label: "Reliable Performance" },
      { Icon: Wrench, label: "Easy to Set Up" },
      { Icon: Settings, label: "All-in-One Solution" },
      { Icon: Award, label: "1 Year Warranty" },
    ],
  },
  {
    tag: "KIT 2",
    name: "ADVANCED KIT",
    subtitle: "High Performance for Growing Businesses",
    pill: "PREMIUM CHOICE",
    PillIcon: Crown,
    badgeColor: "#2563eb",
    accentText: "#2563eb",
    stripBg: "#eff5ff",
    items: [
      { img: posTerminalImg, label: "POS Terminal", sub: '15.6" Touch Screen' },
      { img: printerStarSp700Img, label: "Receipt Printer", sub: "Star SP700" },
      { img: pcd428Img, label: "Cash Drawer", sub: "PCD-428" },
      { img: barcodeScannerImg, label: "Barcode Scanner", sub: "BS-2100" },
      { img: kitCustomerDisplayImg, label: "Customer Display", sub: "VFD-220" },
      { img: kitMiniPcImg, label: "Mini PC", sub: "POS Box" },
      { img: kitPaperRollImg, label: "Thermal Paper Roll", sub: "80mm x 80mm" },
    ],
    benefits: [
      { Icon: Gauge, label: "High Speed Performance" },
      { Icon: ShieldCheck, label: "Stable & Secure" },
      { Icon: Settings, label: "Scalable Solution" },
      { Icon: Headphones, label: "1 Year Warranty" },
    ],
  },
];

function ProductCard({
  product,
  accent,
  checkColor,
}: {
  product: Product;
  accent: string;
  checkColor: string;
}) {
  void accent;
  if (product.specs && product.specs.length > 0) {
    return (
      <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.18)] p-5 md:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr_1.2fr] gap-5 md:gap-7 items-start">
          {/* Image */}
          <div className="flex items-center justify-center bg-gradient-to-b from-slate-50 to-white rounded-xl p-4 min-h-[220px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-[280px] object-contain"
            />
          </div>
          {/* Name + subtitle + features */}
          <div>
            <div
              className="text-[20px] font-bold text-[#1a1a2e]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {product.name}
            </div>
            {product.subtitle && (
              <p className="text-[13px] text-slate-500 mt-1">{product.subtitle}</p>
            )}
            <ul className="mt-4 space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[13px] text-slate-700 leading-snug">
                  <Check size={14} className={`${checkColor} mt-0.5 shrink-0`} strokeWidth={2.6} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Spec table */}
          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-[12.5px]">
              <tbody>
                {product.specs.map((s, i) => (
                  <tr key={s.label} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                    <td className="px-3 py-2 text-slate-500 align-top w-[45%]">{s.label}</td>
                    <td className="px-3 py-2 text-slate-800">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.18)] p-5 flex flex-col">
      <div
        className="text-center text-[15px] font-bold text-[#1a1a2e]"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {product.name}
      </div>
      <div className="mt-3 grid grid-cols-[1.3fr_1fr] gap-3 items-center flex-1">
        <div className="flex items-center justify-center bg-gradient-to-b from-slate-50 to-white rounded-xl p-2 min-h-[160px]">
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full max-h-[150px] object-contain"
          />
        </div>
        <ul className="space-y-1.5">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-1.5 text-[11.5px] text-slate-600 leading-snug">
              <Check size={12} className={`${checkColor} mt-0.5 shrink-0`} strokeWidth={2.6} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
