import { useMemo, useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  RotateCcw,
  Check,
  Send,
  ArrowRight,
  Settings2,
  X,
  Plus,
  Store,
  LayoutGrid,
  CreditCard,
  Loader2,
  Lightbulb,
} from "lucide-react";
import hardwareHeroImg from "@assets/hardware_hero_nobg.png";
import posTysoFrontImg from "@assets/pos_tyso_front_nb.png";
import printerPrp300lImg from "@assets/printer_prp300l_nb.png";
import kitBuzzerImg from "@assets/kit_buzzer_nb.png";
import kitPaperRollImg from "@assets/kit_paper_roll_nb.png";
import printerStarSp700Img from "@assets/printer_star_sp700_nb.png";
import pcd428Img from "@assets/image_1780035004317.png";
import barcodeScannerImg from "@assets/hw_barcode_scanner_nb.png";
import kitCustomerDisplayImg from "@assets/kit_customer_display_nb.png";
import paxA920Img from "@assets/pax_a920_nb.png";
import paxM11Img from "@assets/pax_m11_nb.png";
import paxE600Img from "@assets/pax_e600_nb.png";
import printerPrp500Img from "@assets/printer_prp500_nb.png";
import printerEpsonTmu220Img from "@assets/printer_epson_tmu220_nb.png";

import { useI18n } from "@/lib/i18n";

type Item = { id: string; img: string; label: string; sub: string };

const CATALOG_ITEMS: { id: string; img: string }[] = [
  { id: "pos-terminal-156", img: posTysoFrontImg },
  { id: "pos-terminal-17", img: posTysoFrontImg },
  { id: "pax-a920", img: paxA920Img },
  { id: "pax-m11", img: paxM11Img },
  { id: "pax-e600", img: paxE600Img },
  { id: "printer-prp300l", img: printerPrp300lImg },
  { id: "printer-prp500", img: printerPrp500Img },
  { id: "printer-star-sp700", img: printerStarSp700Img },
  { id: "printer-epson", img: printerEpsonTmu220Img },
  { id: "cash-drawer", img: pcd428Img },
  { id: "barcode-scanner", img: barcodeScannerImg },
  { id: "customer-display", img: kitCustomerDisplayImg },
  { id: "buzzer", img: kitBuzzerImg },
  { id: "paper-roll", img: kitPaperRollImg },
];

type KitId = "standard" | "advanced";

type KitInfo = {
  id: KitId;
  name: string;
  tagline: string;
  why: string[];
  items: string[];
};

const KIT_CONFIG: Record<KitId, { id: KitId; items: string[] }> = {
  standard: {
    id: "standard",
    items: ["pos-terminal-156", "printer-prp300l", "buzzer", "paper-roll"],
  },
  advanced: {
    id: "advanced",
    items: [
      "pos-terminal-17",
      "printer-star-sp700",
      "cash-drawer",
      "barcode-scanner",
      "customer-display",
      "paper-roll",
    ],
  },
};

type Question = {
  id: string;
  prompt: string;
  options: { label: string; score: number }[];
};

const QUESTION_CONFIG: { id: string; scores: number[] }[] = [
  { id: "type", scores: [1, 1, 0, 1] },
  { id: "stations", scores: [0, 1, 2, 3] },
  { id: "volume", scores: [0, 1, 2, 3] },
  { id: "display", scores: [2, 1, 0] },
  { id: "barcode", scores: [2, 1, 0] },
  { id: "cash", scores: [1, 0, 0] },
  { id: "growth", scores: [2, 1, 0] },
  { id: "priority", scores: [0, 1, 2] },
];

const STEP_ICONS = [Store, LayoutGrid, CreditCard, Settings2];

const ADVANCED_THRESHOLD = 8;

type ChatItem =
  | { role: "bot"; text: string }
  | { role: "user"; text: string };

type Answer = { label: string; score: number };

export function KitAdvisor() {
  const { t, tList, tRaw } = useI18n();
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [input, setInput] = useState("");
  const [customIds, setCustomIds] = useState<string[] | null>(null);
  const [customizing, setCustomizing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const catalog: Item[] = CATALOG_ITEMS.map((it) => ({
    ...it,
    label: t(`kitAdvisor.catalog.${it.id}.label`),
    sub: t(`kitAdvisor.catalog.${it.id}.sub`),
  }));
  const catalogById: Record<string, Item> = Object.fromEntries(
    catalog.map((it) => [it.id, it])
  );

  const kits: Record<KitId, KitInfo> = {
    standard: {
      ...KIT_CONFIG.standard,
      name: t("kitAdvisor.kits.standard.name"),
      tagline: t("kitAdvisor.kits.standard.tagline"),
      why: tList("kitAdvisor.kits.standard.why"),
    },
    advanced: {
      ...KIT_CONFIG.advanced,
      name: t("kitAdvisor.kits.advanced.name"),
      tagline: t("kitAdvisor.kits.advanced.tagline"),
      why: tList("kitAdvisor.kits.advanced.why"),
    },
  };

  const questions: Question[] = QUESTION_CONFIG.map((q) => {
    const labels = tList(`kitAdvisor.questions.${q.id}.options`);
    return {
      id: q.id,
      prompt: t(`kitAdvisor.questions.${q.id}.prompt`),
      options: q.scores.map((score, i) => ({ label: labels[i] ?? "", score })),
    };
  });

  const starters: Record<string, string[]> = Object.fromEntries(
    QUESTION_CONFIG.map((q) => [q.id, tList(`kitAdvisor.questions.${q.id}.starters`)])
  );

  const step = answers.length;
  const completed = step >= questions.length;
  const score = answers.reduce((sum, a) => sum + a.score, 0);
  const recommended: KitInfo = score >= ADVANCED_THRESHOLD ? kits.advanced : kits.standard;

  const displayedIds = customIds ?? recommended.items;
  const displayedItems = displayedIds
    .map((id) => catalogById[id])
    .filter((it): it is Item => Boolean(it));

  const toggleCustomize = () => setCustomizing((c) => !c);
  const resetToRecommended = () => setCustomIds(null);
  const removeItem = (id: string) =>
    setCustomIds((prev) => (prev ?? recommended.items).filter((x) => x !== id));
  const toggleItem = (id: string) =>
    setCustomIds((prev) => {
      const base = prev ?? recommended.items;
      return base.includes(id) ? base.filter((x) => x !== id) : [...base, id];
    });

  const progress = Math.round((Math.min(step, questions.length) / questions.length) * 100);

  const planSteps = (tRaw<{ title: string; desc: string }[]>("kitAdvisor.building.steps") ?? []).map(
    (s, i) => ({ Icon: STEP_ICONS[i] ?? Settings2, title: s.title, desc: s.desc })
  );
  const perStep = questions.length / (planSteps.length || 1);

  const doneMessage = t("kitAdvisor.chat.doneMessage");
  const history = useMemo<ChatItem[]>(() => {
    const items: ChatItem[] = [{ role: "bot", text: questions[0].prompt }];
    answers.forEach((a, i) => {
      items.push({ role: "user", text: a.label });
      const nextStep = i + 1;
      items.push({
        role: "bot",
        text: nextStep < questions.length ? questions[nextStep].prompt : doneMessage,
      });
    });
    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, questions, doneMessage]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [history]);

  const handleAnswer = (opt: Answer) => {
    setAnswers((prev) => (prev.length >= questions.length ? prev : [...prev, opt]));
  };

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || completed || !currentQuestion) return;
    const lower = text.toLowerCase();
    const matched = currentQuestion.options.find(
      (o) => o.label.toLowerCase() === lower || o.label.toLowerCase().includes(lower) || lower.includes(o.label.toLowerCase())
    );
    handleAnswer({ label: text, score: matched ? matched.score : 0 });
    setInput("");
  };

  const handleReset = () => {
    setAnswers([]);
    setInput("");
    setCustomIds(null);
    setCustomizing(false);
  };

  const currentQuestion = completed ? null : questions[step];

  return (
    <section className="pt-10 md:pt-14 pb-20 md:pb-28 bg-gradient-to-b from-white to-[#f7fbfb]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1480px]">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
            <Sparkles size={13} /> {t("kitAdvisor.badge")}
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.01em] text-[#1a1a2e]"
            style={{ fontFamily: "var(--app-font-serif)" }}
          >
            {t("kitAdvisor.heading")}
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            {t("kitAdvisor.subtitlePrefix")}{" "}
            <span className="text-[#018B8F] font-semibold">Kiolyn</span>{" "}
            {t("kitAdvisor.subtitleSuffix")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* LEFT — AI chat */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_18px_50px_-26px_rgba(15,23,42,0.22)] p-5 md:p-6 flex flex-col">
            {/* Chat header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#018B8F] text-white flex items-center justify-center shadow-sm">
                  <Sparkles size={18} />
                </div>
                <div>
                  <div
                    className="text-[15px] font-bold text-[#1a1a2e]"
                    style={{ fontFamily: "var(--app-font-display)" }}
                  >
                    {t("kitAdvisor.chat.name")}
                  </div>
                  <p className="text-[12px] text-slate-500">
                    {t("kitAdvisor.chat.tagline")}
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-400 hover:text-[#018B8F] transition-colors shrink-0"
              >
                <RotateCcw size={13} /> {t("kitAdvisor.chat.reset")}
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 min-h-[360px] max-h-[480px] overflow-y-auto px-1 py-6 space-y-4"
            >
              {history.map((m, idx) =>
                m.role === "bot" ? (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="shrink-0 w-7 h-7 rounded-lg bg-[#018B8F]/10 text-[#018B8F] flex items-center justify-center mt-0.5">
                      <Sparkles size={14} />
                    </div>
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-slate-50 border border-slate-100 px-4 py-3 text-[13.5px] text-slate-700 leading-relaxed">
                      {m.text}
                    </div>
                  </div>
                ) : (
                  <div key={idx} className="flex justify-end">
                    <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-[#018B8F] text-white px-4 py-3 text-[13.5px] font-medium leading-relaxed shadow-sm">
                      {m.text}
                    </div>
                  </div>
                )
              )}

              {/* Current question options */}
              <AnimatePresence mode="wait">
                {currentQuestion && (
                  <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-wrap gap-2 pl-9"
                  >
                    {currentQuestion.options.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => handleAnswer(opt)}
                        className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-600 hover:border-[#018B8F] hover:text-[#018B8F] hover:bg-[#018B8F]/[0.04] transition-all"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Progress + input */}
            <div className="pt-3 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap">
                  {t("kitAdvisor.chat.stepLabel")} {Math.min(step + 1, questions.length)}{" "}
                  {t("kitAdvisor.chat.stepOf")} {questions.length}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-[#018B8F]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
              {!completed && currentQuestion && starters[currentQuestion.id]?.length > 0 && (
                <div className="mb-3">
                  <div className="flex items-center gap-1.5 mb-2 text-[11px] font-semibold text-slate-400">
                    <Lightbulb size={12} className="text-[#018B8F]" />
                    {t("kitAdvisor.chat.starterHint")}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {starters[currentQuestion.id].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          setInput(s);
                          inputRef.current?.focus();
                        }}
                        className="px-3 py-1.5 rounded-full border border-[#018B8F]/20 bg-[#018B8F]/[0.04] text-[12px] font-medium text-[#0a6c70] hover:bg-[#018B8F]/[0.1] hover:border-[#018B8F]/40 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <form
                onSubmit={handleSubmitText}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 focus-within:border-[#018B8F] focus-within:bg-white transition-colors"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={completed}
                  aria-label="Type your answer"
                  placeholder={completed ? t("kitAdvisor.chat.inputPlaceholderDone") : t("kitAdvisor.chat.inputPlaceholder")}
                  className="flex-1 bg-transparent text-[13px] text-slate-700 placeholder:text-slate-400 outline-none disabled:cursor-not-allowed"
                />
                <button
                  type="submit"
                  disabled={completed || !input.trim()}
                  aria-label="Send answer"
                  className="shrink-0 w-8 h-8 rounded-lg bg-[#018B8F] text-white flex items-center justify-center transition-opacity hover:bg-[#017074] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT — Recommendation / Building state */}
          <div className="rounded-3xl border border-[#018B8F]/25 bg-gradient-to-b from-[#f4fbfb] to-white shadow-[0_18px_50px_-26px_rgba(1,139,143,0.30)] p-5 md:p-7 flex flex-col relative overflow-hidden">
            {completed ? (
            <>
            <div className="flex items-center gap-2 text-[#018B8F] text-[11px] font-bold tracking-[0.16em] uppercase">
              <span className="w-5 h-5 rounded-full bg-[#018B8F] text-white flex items-center justify-center">
                <Check size={12} strokeWidth={3} />
              </span>
              {t("kitAdvisor.result.recommendedForYou")}
            </div>

            <div className="flex items-start justify-between gap-4 mt-3">
              <div>
                <h3
                  className="text-2xl md:text-[28px] font-extrabold text-[#1a1a2e]"
                  style={{ fontFamily: "var(--app-font-display)" }}
                >
                  {recommended.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-[#018B8F] text-white text-[11px] font-bold tracking-wide">
                  <Sparkles size={12} /> {completed ? t("kitAdvisor.result.bestMatch") : t("kitAdvisor.result.topPick")}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1 shrink-0 pt-1">
                {displayedItems.slice(0, 4).map((it) => (
                  <img
                    key={it.id}
                    src={it.img}
                    alt={it.label}
                    className="h-16 w-16 object-contain"
                  />
                ))}
              </div>
            </div>

            <p className="mt-3 text-[13.5px] text-slate-600 leading-relaxed max-w-md">
              {recommended.tagline}
            </p>

            {/* Why this kit */}
            <div className="mt-5">
              <div className="text-[12px] font-bold text-[#018B8F] uppercase tracking-wide mb-2.5">
                {t("kitAdvisor.result.whyThisKit")}
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                {recommended.why.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-[13px] text-slate-700 leading-snug">
                    <Check size={14} className="text-[#018B8F] mt-0.5 shrink-0" strokeWidth={2.8} />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Included hardware */}
            <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4">
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[13px] font-bold text-[#1a1a2e]"
                  style={{ fontFamily: "var(--app-font-display)" }}
                >
                  {customizing ? t("kitAdvisor.result.customizeTitle") : t("kitAdvisor.result.includedTitle")}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {displayedItems.length} {t("kitAdvisor.result.items")}
                </span>
              </div>

              {displayedItems.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-4">
                  {displayedItems.map((it) => (
                    <div key={it.id} className="relative flex flex-col items-center text-center">
                      {customizing && (
                        <button
                          onClick={() => removeItem(it.id)}
                          aria-label={`Remove ${it.label}`}
                          className="absolute -top-1.5 -right-1 z-10 w-5 h-5 rounded-full bg-white border border-slate-200 text-slate-400 shadow-sm flex items-center justify-center hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors"
                        >
                          <X size={11} strokeWidth={3} />
                        </button>
                      )}
                      <div className="h-[72px] w-full flex items-center justify-center">
                        <img src={it.img} alt={it.label} className="h-full w-full object-contain scale-[1.1]" />
                      </div>
                      <div className="mt-1.5 text-[11.5px] font-bold text-[#1a1a2e] leading-tight">
                        {it.label}
                      </div>
                      <div className="text-[10.5px] font-semibold text-[#018B8F]">{it.sub}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[12.5px] text-slate-400 text-center py-6">
                  {t("kitAdvisor.result.emptyState")}
                </p>
              )}

              {/* Add from full catalog */}
              <AnimatePresence initial={false}>
                {customizing && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-[11px] font-bold text-[#018B8F] uppercase tracking-wide">
                          {t("kitAdvisor.result.allDevices")}
                        </div>
                        {customIds && (
                          <button
                            onClick={resetToRecommended}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-[#018B8F] transition-colors shrink-0"
                          >
                            <RotateCcw size={12} /> {t("kitAdvisor.result.useRecommended")}
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {catalog.map((it) => {
                          const selected = displayedIds.includes(it.id);
                          return (
                            <button
                              key={it.id}
                              onClick={() => toggleItem(it.id)}
                              aria-pressed={selected}
                              className={`flex items-center gap-2 rounded-xl border p-2 text-left transition-all ${
                                selected
                                  ? "border-[#018B8F] bg-[#018B8F]/[0.06]"
                                  : "border-slate-200 bg-white hover:border-[#018B8F]/60"
                              }`}
                            >
                              <div className="shrink-0 w-9 h-9 flex items-center justify-center">
                                <img src={it.img} alt={it.label} className="max-w-full max-h-full object-contain" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-bold text-[#1a1a2e] leading-tight truncate">
                                  {it.label}
                                </div>
                                <div className="text-[10px] text-slate-500 truncate">{it.sub}</div>
                              </div>
                              <span
                                className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                                  selected ? "bg-[#018B8F] text-white" : "bg-slate-100 text-slate-400"
                                }`}
                              >
                                {selected ? <Check size={11} strokeWidth={3} /> : <Plus size={11} strokeWidth={3} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA buttons */}
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#018B8F] text-white text-sm font-bold hover:bg-[#017074] transition-colors"
              >
                {t("kitAdvisor.result.requestSetup")} <ArrowRight size={15} />
              </a>
              <button
                onClick={toggleCustomize}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border text-sm font-bold transition-colors ${
                  customizing
                    ? "border-[#018B8F] bg-[#018B8F]/[0.06] text-[#018B8F]"
                    : "border-slate-200 text-slate-600 hover:border-[#018B8F] hover:text-[#018B8F]"
                }`}
              >
                {customizing ? (
                  <>
                    <Check size={15} /> {t("kitAdvisor.result.done")}
                  </>
                ) : (
                  <>
                    <Settings2 size={15} /> {t("kitAdvisor.result.customize")}
                  </>
                )}
              </button>
            </div>
            </>
            ) : (
            <div className="flex flex-col">
              {/* Powered by */}
              <div className="flex justify-end">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#018B8F]">
                  <Sparkles size={12} /> {t("kitAdvisor.building.poweredBy")}
                </span>
              </div>

              {/* Floating product hero */}
              <div className="relative mt-1 flex items-center justify-center h-[200px]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] rounded-[50%] border border-dashed border-[#018B8F]/25"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[56%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,139,143,0.18),rgba(1,139,143,0)_70%)] blur-2xl"
                />
                <Sparkles aria-hidden size={14} className="absolute left-[14%] top-[18%] text-[#018B8F]/50" />
                <Sparkles aria-hidden size={11} className="absolute right-[16%] top-[26%] text-[#018B8F]/40" />
                <Sparkles aria-hidden size={12} className="absolute left-[22%] bottom-[16%] text-[#018B8F]/40" />
                <Sparkles aria-hidden size={13} className="absolute right-[18%] bottom-[20%] text-[#018B8F]/50" />
                <motion.img
                  src={hardwareHeroImg}
                  alt="Kiolyn POS hardware kit"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative max-h-[185px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(15,23,42,0.20)]"
                />
              </div>

              {/* Heading */}
              <h3
                className="mt-1 text-center text-2xl md:text-[28px] font-extrabold text-[#1a1a2e]"
                style={{ fontFamily: "var(--app-font-display)" }}
              >
                {t("kitAdvisor.building.titlePrefix")}<span className="text-[#018B8F]">{t("kitAdvisor.building.titleHighlight")}</span>
              </h3>
              <p className="mt-2 text-center text-[13px] text-slate-600 leading-relaxed max-w-md mx-auto">
                {t("kitAdvisor.building.subtitle")}
              </p>

              {/* Step checklist */}
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-2 space-y-1">
                {planSteps.map((s, i) => {
                  const Icon = s.Icon;
                  const done = step >= (i + 1) * perStep;
                  const active = !done && step >= i * perStep;
                  return (
                    <div
                      key={s.title}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        active ? "bg-[#018B8F]/[0.05]" : ""
                      }`}
                    >
                      <div
                        className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${
                          done ? "bg-[#018B8F] text-white" : "bg-[#018B8F]/10 text-[#018B8F]"
                        }`}
                      >
                        <Icon size={17} strokeWidth={1.9} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-bold text-[#1a1a2e] leading-tight">
                          {s.title}
                        </div>
                        <p className="text-[11.5px] text-slate-500 leading-snug truncate">
                          {s.desc}
                        </p>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold">
                        {done ? (
                          <span className="inline-flex items-center gap-1 text-[#018B8F]">
                            <Check size={13} strokeWidth={3} /> {t("kitAdvisor.building.stepDone")}
                          </span>
                        ) : active ? (
                          <span className="inline-flex items-center gap-1 text-[#018B8F]">
                            <Loader2 size={13} className="animate-spin" /> {t("kitAdvisor.building.stepInProgress")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            {t("kitAdvisor.building.stepPending")} <Loader2 size={12} className="opacity-50" />
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Tip */}
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#018B8F]/[0.06] px-4 py-3 text-[12.5px] text-slate-600">
                <Lightbulb size={15} className="text-[#018B8F] mt-0.5 shrink-0" />
                <span>
                  <span className="font-semibold">{t("kitAdvisor.building.tipLabel")}</span> {t("kitAdvisor.building.tip")}
                </span>
              </div>
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
