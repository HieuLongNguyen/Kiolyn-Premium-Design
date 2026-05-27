import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Smartphone,
  ShieldCheck,
  Plug,
  Layers,
  Headphones,
} from "lucide-react";
import posTerminalImg from "@assets/hw_pos_terminal_nb.png";
import receiptPrinterImg from "@assets/hw_receipt_printer_nb.png";
import cashDrawerImg from "@assets/hw_cash_drawer_nb.png";
import barcodeScannerImg from "@assets/hw_barcode_scanner_nb.png";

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

export default function HardwarePage() {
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
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3"
              >
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#018B8F] text-white text-sm font-medium hover:bg-[#017a7d] transition-colors"
                >
                  Explore Hardware <ArrowRight size={16} />
                </a>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1a1a2e] text-sm font-medium border border-slate-200 hover:border-[#018B8F]/40 transition-colors"
                >
                  Request a Demo
                </a>
              </motion.div>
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
                  <a
                    href="/#contact"
                    className={`inline-flex items-center gap-1 mt-3 text-xs font-semibold ${p.accent} hover:gap-1.5 transition-all`}
                  >
                    View details <ArrowRight size={12} />
                  </a>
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

      <Footer />
    </div>
  );
}
