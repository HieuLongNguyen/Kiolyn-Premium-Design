import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Monitor,
  Printer,
  Archive,
  ScanLine,
  Check,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import pcd428Img from "@assets/image_1780035004317.png";
import barcodeScannerImg from "@assets/hw_barcode_scanner_nb.png";
import paxA920Img from "@assets/pax_a920_white_nb.png";
import paxM11Img from "@assets/image_1780472040357.png";
import paxE600Img from "@assets/image_1780472218523.png";
import printerPrp300lImg from "@assets/printer_prp300l_nb.png";
import printerPrp500Img from "@assets/printer_prp500_nb.png";
import printerStarSp700Img from "@assets/printer_star_sp700_nb.png";
import printerEpsonTmu220Img from "@assets/printer_epson_tmu220_nb.png";
import heroPaxImg from "@assets/hardware_hero_nobg.png";
import posTysoFrontImg from "@assets/pos_tyso_front_nb.png";
import { KitAdvisor } from "@/components/sections/KitAdvisor";
import { HardwareFaq } from "@/components/sections/HardwareFaq";
import { useI18n } from "@/lib/i18n";

type TabKey = "payment" | "pos" | "printers" | "drawers" | "scanners";

const lineupTabs: { key: TabKey; Icon: typeof CreditCard }[] = [
  { key: "payment", Icon: CreditCard },
  { key: "pos", Icon: Monitor },
  { key: "printers", Icon: Printer },
  { key: "drawers", Icon: Archive },
  { key: "scanners", Icon: ScanLine },
];

type CategoryMeta = {
  key: TabKey;
  Icon: typeof Monitor;
  accent: string;
  accentBg: string;
  checkColor: string;
};

const categories: CategoryMeta[] = [
  {
    key: "payment",
    Icon: CreditCard,
    accent: "text-[#018B8F]",
    accentBg: "bg-[#018B8F]/10 text-[#018B8F]",
    checkColor: "text-[#018B8F]",
  },
  {
    key: "pos",
    Icon: Monitor,
    accent: "text-emerald-600",
    accentBg: "bg-emerald-100 text-emerald-600",
    checkColor: "text-emerald-500",
  },
  {
    key: "printers",
    Icon: Printer,
    accent: "text-orange-600",
    accentBg: "bg-orange-100 text-orange-600",
    checkColor: "text-orange-500",
  },
  {
    key: "drawers",
    Icon: Archive,
    accent: "text-purple-600",
    accentBg: "bg-purple-100 text-purple-600",
    checkColor: "text-purple-500",
  },
  {
    key: "scanners",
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
  badge?: string;
  badgeClass?: string;
  specs?: { label: string; value: string }[];
  gallery?: string[];
  detail?: boolean;
};

type RawProduct = {
  id: string;
  badge?: string;
  subtitle?: string;
  features?: string[];
  specs?: { label: string; value: string }[];
};

const PRODUCT_IMAGES: Record<string, string> = {
  "pax-a920": paxA920Img,
  "pax-m11": paxM11Img,
  "pax-e600": paxE600Img,
  "pos-terminal": posTysoFrontImg,
  "prp-300l": printerPrp300lImg,
  "prp-500": printerPrp500Img,
  "star-sp700": printerStarSp700Img,
  "epson-tmu220": printerEpsonTmu220Img,
  "pcd-428": pcd428Img,
  "barcode-scanner": barcodeScannerImg,
};

const PRODUCT_GALLERY: Record<string, string[]> = {};

const DETAIL_PRODUCTS = new Set<string>(["pos-terminal"]);

const DEFAULT_BADGE = "bg-[#018B8F]/10 text-[#018B8F]";

const BADGE_STYLES: Record<string, string> = {
  "pax-a920": "bg-green-100 text-green-600",
  "pax-m11": "bg-red-100 text-red-600",
  "pax-e600": "bg-purple-100 text-purple-500",
};

export default function HardwarePage() {
  const { t, tList, tRaw } = useI18n();
  const [activeTab, setActiveTab] = useState<TabKey>("payment");

  const buildProducts = (cat: TabKey): Product[] =>
    (tRaw<RawProduct[]>(`hardware.products.${cat}`) ?? []).map((r) => ({
      name: t(`hardware.productNames.${r.id}`),
      image: PRODUCT_IMAGES[r.id],
      gallery: PRODUCT_GALLERY[r.id],
      badge: r.badge,
      badgeClass: BADGE_STYLES[r.id],
      subtitle: r.subtitle,
      features: r.features ?? [],
      specs: r.specs,
      detail: DETAIL_PRODUCTS.has(r.id),
    }));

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

        <div className="relative w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: heading */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-block px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-5"
              >
                {t("hardware.hero.badge")}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="app-hero-heading text-5xl md:text-6xl lg:text-[4.4rem] leading-[0.95] uppercase tracking-[0.01em] text-[#1a1a2e]"
                style={{ fontFamily: "var(--app-font-serif)" }}
              >
                {t("hardware.hero.titleLine1")}
                <br />
                {t("hardware.hero.titleLine2Prefix")}
                <span className="text-[#018B8F]">{t("hardware.hero.titleHighlight")}</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mt-5 text-base md:text-lg text-slate-600 max-w-[540px] mx-auto lg:mx-0"
              >
                {t("hardware.hero.subtitle")
                  .split(/\{\{(.+?)\}\}/)
                  .map((part, i) =>
                    i % 2 === 1 ? (
                      <span key={i} className="text-[#018B8F] font-semibold">
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )}
              </motion.p>
            </div>

            {/* Right: hero visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              {/* Radial glow behind the product */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[70%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,139,143,0.22),rgba(1,139,143,0)_70%)] blur-2xl"
              />
              <img
                src={heroPaxImg}
                alt="Kiolyn POS station with terminal, cash drawer, receipt printer, and PAX A920"
                className="relative w-full max-w-[640px] lg:max-w-[720px] xl:max-w-[780px] h-auto object-contain drop-shadow-[0_38px_45px_rgba(15,23,42,0.28)]"
              />
              {/* Soft ground reflection */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[60%] h-6 rounded-[50%] bg-black/15 blur-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hardware Details / Lineup */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-[#f7fbfb] to-white">
        <div className="container mx-auto px-6 md:px-12 max-w-[1480px]">
          <div className="text-center mb-10 md:mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
              {t("hardware.lineup.badge")}
            </span>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.01em] text-[#1a1a2e]"
              style={{ fontFamily: "var(--app-font-serif)" }}
            >
              {t("hardware.lineup.heading")}
            </h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">
              {t("hardware.lineup.subtitle")}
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
                    <span>{t(`hardware.tabs.${tab.key}`)}</span>
                    {active && (
                      <span className="absolute left-4 right-4 -bottom-[1px] h-[3px] rounded-full bg-[#018B8F]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stacked accordion: active category surfaces to the top, then the rest */}
          <div className="bg-white rounded-[22px] border border-slate-200/80 shadow-[0_14px_44px_-22px_rgba(15,23,42,0.10)] divide-y divide-slate-100 overflow-hidden">
            {[...categories].sort((a, b) => {
              if (a.key === activeTab) return -1;
              if (b.key === activeTab) return 1;
              return 0;
            }).map((cat) => {
              const Icon = cat.Icon;
              const isActive = activeTab === cat.key;
              const products = buildProducts(cat.key);
              const catFeatures = tList(`hardware.categories.${cat.key}.features`);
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
                          style={{ fontFamily: "var(--app-font-display)" }}
                        >
                          {t(`hardware.categories.${cat.key}.title`)}
                        </div>
                        <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">{t(`hardware.categories.${cat.key}.desc`)}</p>
                      </div>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5">
                      {catFeatures.map((f) => (
                        <li key={f} className="flex items-start gap-1.5 text-[12.5px] text-slate-600">
                          <Check size={13} className={`${cat.checkColor} mt-0.5 shrink-0`} strokeWidth={2.6} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <span aria-hidden className="hidden md:block" />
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

      <KitAdvisor />

      <HardwareFaq />

      <Footer />
    </div>
  );
}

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
  if (product.gallery && product.gallery.length > 0) {
    return (
      <div className="col-span-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.18)] p-5 md:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 items-center">
          {/* Images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
            {product.gallery.map((src, i) => (
              <div
                key={i}
                className="flex items-center justify-center bg-white rounded-xl p-4 min-h-[260px]"
              >
                <img
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  className="max-w-full max-h-[320px] object-contain"
                />
              </div>
            ))}
          </div>
          {/* Info */}
          {product.features.length > 0 && (
            <div>
              {product.badge && (
                <span className={`inline-block rounded-full ${product.badgeClass ?? DEFAULT_BADGE} text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 mb-2`}>
                  {product.badge}
                </span>
              )}
              <div
                className="text-[22px] font-bold text-[#1a1a2e]"
                style={{ fontFamily: "var(--app-font-display)" }}
              >
                {product.name}
              </div>
              {product.subtitle && (
                <p className="text-[13px] text-slate-500 mt-1">{product.subtitle}</p>
              )}
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13.5px] text-slate-700 leading-snug">
                    <Check size={15} className={`${checkColor} mt-0.5 shrink-0`} strokeWidth={2.6} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }
  if (product.detail && product.specs && product.specs.length > 0) {
    const mid = Math.ceil(product.features.length / 2);
    const featureColumns = [product.features.slice(0, mid), product.features.slice(mid)];
    return (
      <div className="col-span-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.18)] p-5 md:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.45fr] gap-6 md:gap-8 items-start">
          {/* Image */}
          <div className="flex items-center justify-center bg-white rounded-xl p-4 min-h-[260px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-[330px] object-contain scale-110"
            />
          </div>
          {/* Details */}
          <div>
            {product.badge && (
              <span className={`inline-block rounded-full ${product.badgeClass ?? DEFAULT_BADGE} text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 mb-2`}>
                {product.badge}
              </span>
            )}
            <div
              className="text-[22px] font-bold text-[#1a1a2e]"
              style={{ fontFamily: "var(--app-font-display)" }}
            >
              {product.name}
            </div>
            {product.subtitle && (
              <p className="text-[13px] text-slate-500 mt-1">{product.subtitle}</p>
            )}
            {/* Feature list — 2 columns */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3.5">
              {featureColumns.map((col, ci) => (
                <div key={ci} className="flex flex-col gap-3.5">
                  {col.map((f) => (
                    <div
                      key={f}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#1f2a44]"
                    >
                      <Check size={15} className={`${checkColor} mt-0.5 shrink-0`} strokeWidth={2.6} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            {/* Spec table */}
            <div className="mt-6 rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-[12.5px]">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr key={s.label} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                      <td className="px-3.5 py-2.5 text-slate-500 align-top w-[42%]">{s.label}</td>
                      <td className="px-3.5 py-2.5 text-slate-800">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (product.specs && product.specs.length > 0) {
    return (
      <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.18)] p-5 md:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr_1.2fr] gap-5 md:gap-7 items-start">
          {/* Image */}
          <div className="flex items-center justify-center bg-white rounded-xl p-4 min-h-[240px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-[300px] object-contain scale-110"
            />
          </div>
          {/* Name + subtitle + features */}
          <div>
            {product.badge && (
              <span className={`inline-block rounded-full ${product.badgeClass ?? DEFAULT_BADGE} text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 mb-2`}>
                {product.badge}
              </span>
            )}
            <div
              className="text-[20px] font-bold text-[#1a1a2e]"
              style={{ fontFamily: "var(--app-font-display)" }}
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
      {product.badge && (
        <div className="flex justify-center mb-2">
          <span className={`inline-block rounded-full ${product.badgeClass ?? DEFAULT_BADGE} text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1`}>
            {product.badge}
          </span>
        </div>
      )}
      <div
        className="text-center text-[15px] font-bold text-[#1a1a2e]"
        style={{ fontFamily: "var(--app-font-display)" }}
      >
        {product.name}
      </div>
      <div className="mt-3 grid grid-cols-[1.3fr_1fr] gap-3 items-center flex-1">
        <div className="flex items-center justify-center bg-white rounded-xl p-2 min-h-[180px]">
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full max-h-[190px] object-contain scale-110"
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
