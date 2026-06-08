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
import posTerminalImg from "@assets/hw_pos_terminal_nb.png";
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

type Item = { id: string; img: string; label: string; sub: string };

const CATALOG: Item[] = [
  { id: "pos-terminal", img: posTerminalImg, label: "POS Terminal", sub: '15.6" Touch Screen' },
  { id: "pax-a920", img: paxA920Img, label: "PAX A920", sub: "Smart Terminal" },
  { id: "pax-m11", img: paxM11Img, label: "PAX M11", sub: "Android POS Tablet" },
  { id: "pax-e600", img: paxE600Img, label: "PAX E600 Mini", sub: "Mobile POS" },
  { id: "printer-prp300l", img: printerPrp300lImg, label: "Receipt Printer", sub: "PRP 300L" },
  { id: "printer-prp500", img: printerPrp500Img, label: "Receipt Printer", sub: "PRP 500" },
  { id: "printer-star-sp700", img: printerStarSp700Img, label: "Receipt Printer", sub: "Star SP700" },
  { id: "printer-epson", img: printerEpsonTmu220Img, label: "Kitchen Printer", sub: "Epson TM-U220" },
  { id: "cash-drawer", img: pcd428Img, label: "Cash Drawer", sub: "PCD-428" },
  { id: "barcode-scanner", img: barcodeScannerImg, label: "Barcode Scanner", sub: "BS-2100" },
  { id: "customer-display", img: kitCustomerDisplayImg, label: "Customer Display", sub: "VFD-220" },
  { id: "buzzer", img: kitBuzzerImg, label: "Buzzer", sub: "Guest Pager" },
  { id: "paper-roll", img: kitPaperRollImg, label: "Thermal Paper Roll", sub: "80mm x 80mm" },
];

const CATALOG_BY_ID: Record<string, Item> = Object.fromEntries(
  CATALOG.map((it) => [it.id, it])
);

type KitId = "standard" | "advanced";

type KitInfo = {
  id: KitId;
  name: string;
  tagline: string;
  why: string[];
  items: string[];
};

const KITS: Record<KitId, KitInfo> = {
  standard: {
    id: "standard",
    name: "Standard Kit",
    tagline:
      "Perfect for small businesses looking for a reliable and cost-effective POS solution.",
    why: [
      "Ideal for 1–2 checkout stations",
      "Supports dine-in, pickup & delivery",
      "Cost-effective and easy to set up",
      "Includes everything you need to get started",
    ],
    items: ["pos-terminal", "printer-prp300l", "buzzer", "paper-roll"],
  },
  advanced: {
    id: "advanced",
    name: "Advanced Kit",
    tagline:
      "Built for busy, growing businesses that need speed, scale and a complete checkout setup.",
    why: [
      "Handles 3+ high-volume checkout stations",
      "Customer display & barcode scanning included",
      "Fast, stable performance under heavy load",
      "Scalable foundation as your business grows",
    ],
    items: [
      "pos-terminal",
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

const QUESTIONS: Question[] = [
  {
    id: "type",
    prompt: "Hi! Let's find the perfect POS hardware kit for your business. To start, what type of business do you run?",
    options: [
      { label: "Retail Store", score: 1 },
      { label: "Restaurant / Café", score: 1 },
      { label: "Services", score: 0 },
      { label: "Other", score: 1 },
    ],
  },
  {
    id: "stations",
    prompt: "Great! How many checkout stations do you need?",
    options: [
      { label: "1", score: 0 },
      { label: "2", score: 1 },
      { label: "3 – 5", score: 2 },
      { label: "6+", score: 3 },
    ],
  },
  {
    id: "volume",
    prompt: "Roughly how many transactions do you handle per day?",
    options: [
      { label: "Under 50", score: 0 },
      { label: "50 – 200", score: 1 },
      { label: "200 – 500", score: 2 },
      { label: "500+", score: 3 },
    ],
  },
  {
    id: "display",
    prompt: "Do you need a customer-facing display at checkout?",
    options: [
      { label: "Yes", score: 2 },
      { label: "Not sure", score: 1 },
      { label: "No", score: 0 },
    ],
  },
  {
    id: "barcode",
    prompt: "Will you be scanning barcodes for products or inventory?",
    options: [
      { label: "Yes, often", score: 2 },
      { label: "Sometimes", score: 1 },
      { label: "No", score: 0 },
    ],
  },
  {
    id: "cash",
    prompt: "Do you accept cash and need a cash drawer?",
    options: [
      { label: "Yes", score: 1 },
      { label: "Rarely", score: 0 },
      { label: "Card only", score: 0 },
    ],
  },
  {
    id: "growth",
    prompt: "Are you planning to add more locations or stations soon?",
    options: [
      { label: "Yes, growing fast", score: 2 },
      { label: "Maybe later", score: 1 },
      { label: "No, staying small", score: 0 },
    ],
  },
  {
    id: "priority",
    prompt: "Last one — what matters most for your setup?",
    options: [
      { label: "Lowest cost", score: 0 },
      { label: "Balanced", score: 1 },
      { label: "Max performance", score: 2 },
    ],
  },
];

const STARTERS: Record<string, string[]> = {
  type: ["I run a retail store", "I own a restaurant / café", "I provide services"],
  stations: ["I just need 1 station", "Around 3 – 5 stations", "6+ stations"],
  volume: ["Under 50 a day", "About 50 – 200 daily", "Over 500+ a day"],
  display: ["Yes, I'd like a display", "I'm not sure yet", "No display needed"],
  barcode: ["Yes, often", "Just sometimes", "No, never"],
  cash: ["Yes, I take cash", "Card only"],
  growth: ["Yes, growing fast", "Maybe later", "Staying small for now"],
  priority: ["Keep it low cost", "A balanced setup", "Max performance"],
};

const ADVANCED_THRESHOLD = 8;

type ChatItem =
  | { role: "bot"; text: string }
  | { role: "user"; text: string };

type Answer = { label: string; score: number };

export function KitAdvisor() {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [input, setInput] = useState("");
  const [customIds, setCustomIds] = useState<string[] | null>(null);
  const [customizing, setCustomizing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const step = answers.length;
  const completed = step >= QUESTIONS.length;
  const score = answers.reduce((sum, a) => sum + a.score, 0);
  const recommended: KitInfo = score >= ADVANCED_THRESHOLD ? KITS.advanced : KITS.standard;

  const displayedIds = customIds ?? recommended.items;
  const displayedItems = displayedIds
    .map((id) => CATALOG_BY_ID[id])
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

  const progress = Math.round((Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100);

  const planSteps = [
    { Icon: Store, title: "Business Type", desc: "What type of business do you run?" },
    { Icon: LayoutGrid, title: "Store Size", desc: "How many locations or counters?" },
    { Icon: CreditCard, title: "Payment Needs", desc: "What payment methods do you accept?" },
    { Icon: Settings2, title: "Hardware Requirements", desc: "Any specific hardware needs?" },
  ];
  const perStep = QUESTIONS.length / planSteps.length;

  const history = useMemo<ChatItem[]>(() => {
    const items: ChatItem[] = [{ role: "bot", text: QUESTIONS[0].prompt }];
    answers.forEach((a, i) => {
      items.push({ role: "user", text: a.label });
      const nextStep = i + 1;
      items.push({
        role: "bot",
        text:
          nextStep < QUESTIONS.length
            ? QUESTIONS[nextStep].prompt
            : "Perfect — I've found the ideal kit for you. Take a look at your match on the right! 👉",
      });
    });
    return items;
  }, [answers]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [history]);

  const handleAnswer = (opt: Answer) => {
    setAnswers((prev) => (prev.length >= QUESTIONS.length ? prev : [...prev, opt]));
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

  const currentQuestion = completed ? null : QUESTIONS[step];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-[#f7fbfb]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1480px]">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
            <Sparkles size={13} /> AI Hardware Kit Advisor
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.01em] text-[#1a1a2e]"
            style={{ fontFamily: "var(--app-font-serif)" }}
          >
            Not sure which kit fits your business?
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Answer a few quick questions and let{" "}
            <span className="text-[#018B8F] font-semibold">Kiolyn</span> recommend the right hardware
            setup for you.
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
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Kiolyn AI Advisor
                  </div>
                  <p className="text-[12px] text-slate-500">
                    I'll help you find the perfect POS hardware kit for your business.
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-400 hover:text-[#018B8F] transition-colors shrink-0"
              >
                <RotateCcw size={13} /> Reset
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
                  Step {Math.min(step + 1, QUESTIONS.length)} of {QUESTIONS.length}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-[#018B8F]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
              {!completed && currentQuestion && STARTERS[currentQuestion.id] && (
                <div className="mb-3">
                  <div className="flex items-center gap-1.5 mb-2 text-[11px] font-semibold text-slate-400">
                    <Lightbulb size={12} className="text-[#018B8F]" />
                    Not sure what to say? Try one of these
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTERS[currentQuestion.id].map((s) => (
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
                  placeholder={completed ? "All done — see your match!" : "Type your answer..."}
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
              Recommended for you
            </div>

            <div className="flex items-start justify-between gap-4 mt-3">
              <div>
                <h3
                  className="text-2xl md:text-[28px] font-extrabold text-[#1a1a2e]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {recommended.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-[#018B8F] text-white text-[11px] font-bold tracking-wide">
                  <Sparkles size={12} /> {completed ? "BEST MATCH" : "TOP PICK SO FAR"}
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
                Why this kit?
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
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {customizing ? "Customize Your Hardware" : "Included Hardware"}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {displayedItems.length} Items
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
                  No devices selected — add hardware from the list below.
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
                          All Kiolyn Devices — tap to add or remove
                        </div>
                        {customIds && (
                          <button
                            onClick={resetToRecommended}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-[#018B8F] transition-colors shrink-0"
                          >
                            <RotateCcw size={12} /> Use recommended
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {CATALOG.map((it) => {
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
                Request This Setup <ArrowRight size={15} />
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
                    <Check size={15} /> Done
                  </>
                ) : (
                  <>
                    <Settings2 size={15} /> Customize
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
                  <Sparkles size={12} /> Powered by Kiolyn AI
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
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Building your <span className="text-[#018B8F]">perfect setup…</span>
              </h3>
              <p className="mt-2 text-center text-[13px] text-slate-600 leading-relaxed max-w-md mx-auto">
                Answer a few quick questions and our AI will recommend the best hardware kit tailored for your business.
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
                            <Check size={13} strokeWidth={3} /> Done
                          </span>
                        ) : active ? (
                          <span className="inline-flex items-center gap-1 text-[#018B8F]">
                            <Loader2 size={13} className="animate-spin" /> In progress
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            Pending <Loader2 size={12} className="opacity-50" />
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
                  <span className="font-semibold">Tip:</span> The more details you provide, the more accurate our recommendation.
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
