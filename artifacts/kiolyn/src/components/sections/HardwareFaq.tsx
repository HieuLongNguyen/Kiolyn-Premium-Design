import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Plus,
  Minus,
  Monitor,
  MessageSquare,
  Package,
  Store,
  BarChart3,
  Wrench,
  ShieldCheck,
  Settings,
  Headphones,
  Mail,
  Phone,
  Play,
  ArrowRight,
  BookOpen,
  PlayCircle,
  Users,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import supportAgentImg from "@assets/faq_support_agent.png";
import posTysoFrontImg from "@assets/pos_tyso_front_nb.png";
import printerPrp300lImg from "@assets/printer_prp300l_nb.png";
import cashDrawerImg from "@assets/image_1780035004317.png";
import paxA920Img from "@assets/pax_a920_white_nb.png";

type FaqItem = { q: string; a: string };
type Feature = { title: string; desc: string };
type KitProduct = { name: string; desc: string };

const ITEM_ICONS = [
  Monitor,
  MessageSquare,
  Package,
  Store,
  BarChart3,
  Wrench,
  ShieldCheck,
];

const FEATURE_ICONS = [Store, Settings, ShieldCheck, Headphones];

const RESOURCE_ICONS = [BookOpen, PlayCircle, Users, HelpCircle];

const KIT_IMAGES = [posTysoFrontImg, printerPrp300lImg, cashDrawerImg, paxA920Img];

const KIT_ITEM_INDEX = 2;

export function HardwareFaq() {
  const { t, tRaw } = useI18n();
  const items = tRaw<FaqItem[]>("hardware.faq.items") ?? [];
  const features = tRaw<Feature[]>("hardware.faq.features") ?? [];
  const kitProducts = tRaw<KitProduct[]>("hardware.faq.kit.products") ?? [];
  const resourceLinks = tRaw<string[]>("hardware.faq.resources.links") ?? [];
  const [open, setOpen] = useState(KIT_ITEM_INDEX);

  return (
    <section className="bg-white py-20 md:py-28 px-6 md:px-12">
      <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-[0.92fr_1.4fr] gap-10 lg:gap-16 items-start">
        {/* LEFT — info column */}
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-5">
            <HelpCircle size={13} /> {t("hardware.faq.badge")}
          </span>
          <h2
            className="text-[40px] md:text-[52px] leading-[1.02] font-extrabold tracking-[-0.02em] text-[#1a1a2e]"
            style={{ fontFamily: "var(--app-font-display)" }}
          >
            {t("hardware.faq.headingLine1")}
            <br />
            <span className="text-[#018B8F]">{t("hardware.faq.headingLine2")}</span>
          </h2>
          <p className="mt-4 text-[15px] text-slate-600 leading-relaxed max-w-md">
            {t("hardware.faq.subtitle")}
          </p>

          {/* Feature list */}
          <ul className="mt-8 space-y-5">
            {features.map((f, i) => {
              const Icon = FEATURE_ICONS[i] ?? Store;
              return (
                <li key={i} className="flex items-start gap-3.5">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-[#018B8F]/10 text-[#018B8F] flex items-center justify-center">
                    <Icon size={19} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-[14.5px] font-bold text-[#1a1a2e]">
                      {f.title}
                    </div>
                    <p className="text-[13px] text-slate-500 leading-snug mt-0.5">
                      {f.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Still need help card */}
          <div className="mt-8 relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="max-w-[60%]">
                <div
                  className="text-[16px] font-bold text-[#1a1a2e]"
                  style={{ fontFamily: "var(--app-font-display)" }}
                >
                  {t("hardware.faq.help.title")}
                </div>
                <p className="mt-1 text-[12.5px] text-slate-500 leading-snug">
                  {t("hardware.faq.help.desc")}
                </p>
                <a
                  href="#contact"
                  className="mt-3.5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#018B8F] text-white text-[13px] font-bold hover:bg-[#017074] transition-colors"
                >
                  {t("hardware.faq.help.cta")} <ArrowRight size={14} />
                </a>
              </div>
              <img
                src={supportAgentImg}
                alt=""
                aria-hidden
                className="absolute -bottom-1 right-2 w-[150px] h-auto object-contain pointer-events-none select-none"
              />
            </div>

            {/* Contact row */}
            <div className="mt-5 pt-4 border-t border-slate-200/70 grid grid-cols-3 gap-2">
              {[
                { Icon: Mail, label: t("hardware.faq.help.emailLabel"), value: t("hardware.faq.help.emailValue") },
                { Icon: Phone, label: t("hardware.faq.help.callLabel"), value: t("hardware.faq.help.callValue") },
                { Icon: Play, label: t("hardware.faq.help.watchLabel"), value: t("hardware.faq.help.watchValue") },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2 min-w-0">
                  <Icon size={15} className="text-[#018B8F] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-bold text-[#1a1a2e] leading-tight">
                      {label}
                    </div>
                    <div className="text-[10.5px] text-slate-500 truncate">
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — accordion */}
        <div className="space-y-3">
          {items.map((item, i) => {
            const active = open === i;
            const Icon = ITEM_ICONS[i] ?? HelpCircle;
            const isKit = i === KIT_ITEM_INDEX;
            return (
              <div
                key={i}
                className={`rounded-2xl border bg-white transition-colors ${
                  active
                    ? "border-[#018B8F]/30 shadow-[0_18px_50px_-30px_rgba(1,139,143,0.4)]"
                    : "border-slate-200/80"
                }`}
              >
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  aria-expanded={active}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  className="w-full flex items-center gap-4 px-5 md:px-6 py-5 text-left"
                >
                  <span
                    className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                      active
                        ? "bg-[#018B8F] text-white"
                        : "bg-[#018B8F]/10 text-[#018B8F]"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="flex-1 text-[15px] md:text-[16px] font-bold text-[#1a1a2e] leading-snug">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-[#018B8F]">
                    {active ? <Minus size={22} strokeWidth={2.2} /> : <Plus size={22} strokeWidth={2.2} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 md:px-6 pb-6 pl-[76px]">
                        {isKit ? (
                          <div className="rounded-xl bg-[#f4fbfb] border border-[#018B8F]/15 p-5">
                            <p className="text-[13.5px] text-slate-600 mb-4">
                              {t("hardware.faq.kit.intro")}
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                              {kitProducts.map((p, pi) => (
                                <div key={pi} className="flex flex-col items-center text-center">
                                  <div className="h-[88px] w-full flex items-center justify-center">
                                    <img
                                      src={KIT_IMAGES[pi]}
                                      alt={p.name}
                                      className="max-h-full max-w-full object-contain"
                                    />
                                  </div>
                                  <div className="mt-2 text-[12.5px] font-bold text-[#1a1a2e] leading-tight">
                                    {p.name}
                                  </div>
                                  <div className="text-[11px] text-slate-500 mt-0.5">
                                    {p.desc}
                                  </div>
                                </div>
                              ))}
                            </div>
                            <a
                              href="#contact"
                              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#018B8F] hover:gap-2.5 transition-all"
                            >
                              {t("hardware.faq.kit.viewAll")} <ArrowRight size={15} />
                            </a>
                          </div>
                        ) : (
                          <p className="text-[14px] text-slate-600 leading-relaxed pr-4">
                            {item.a}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom resources bar */}
      <div className="mx-auto max-w-[1380px] mt-10">
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-6 md:px-8 py-6 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <div className="flex items-center gap-4 lg:flex-1">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#018B8F]/10 text-[#018B8F] flex items-center justify-center">
              <BookOpen size={22} strokeWidth={1.8} />
            </div>
            <div>
              <div
                className="text-[16px] font-bold text-[#1a1a2e]"
                style={{ fontFamily: "var(--app-font-display)" }}
              >
                {t("hardware.faq.resources.title")}
              </div>
              <p className="text-[13px] text-slate-500 mt-0.5">
                {t("hardware.faq.resources.desc")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {resourceLinks.map((label, i) => {
              const Icon = RESOURCE_ICONS[i] ?? BookOpen;
              return (
                <a
                  key={label}
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-600 hover:border-[#018B8F] hover:text-[#018B8F] transition-colors whitespace-nowrap"
                >
                  <Icon size={15} className="text-[#018B8F]" /> {label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
