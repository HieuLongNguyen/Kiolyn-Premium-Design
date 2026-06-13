import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useI18n } from "@/lib/i18n";

type FaqItem = { q: string; a: string };

export function HardwareFaq() {
  const { t, tRaw } = useI18n();
  const items = tRaw<FaqItem[]>("hardware.faq.items") ?? [];
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-[72px] px-6 md:py-[120px] md:px-12">
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-[0.35fr_0.65fr] gap-8 md:gap-20 items-start">
        {/* Heading */}
        <h2
          className="text-[56px] md:text-[clamp(64px,6vw,104px)] leading-[0.95] font-bold tracking-[-0.04em] text-[#111827]"
          style={{ fontFamily: "var(--app-font-serif)" }}
        >
          {t("hardware.faq.title")}
        </h2>

        {/* Accordion */}
        <div className="w-full">
          {items.map((item, i) => {
            const active = open === i;
            return (
              <div
                key={i}
                className="border-b border-[rgba(15,23,42,0.14)]"
              >
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  aria-expanded={active}
                  className="w-full flex items-center justify-between gap-5 md:gap-8 py-6 md:py-8 text-left"
                >
                  <span className="text-[18px] md:text-[24px] leading-[1.35] font-bold text-[#0f172a]">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-[#018B8F]">
                    {active ? (
                      <Minus size={32} strokeWidth={2} />
                    ) : (
                      <Plus size={32} strokeWidth={2} />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pr-0 md:pr-20 pb-7 md:pb-9 text-[16px] md:text-[20px] leading-[1.7] text-[#475569]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
