import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Globe } from "lucide-react";

export function Hero() {
  const [language, setLanguage] = useState("English");
  const languages = ["English", "日本語", "中文", "ไทย", "Tiếng Việt"];
  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-pos.png)`,
          filter: "brightness(1.04) contrast(1.18) saturate(1.22)",
        }}
      />

      <div className="absolute inset-0 z-[1] pointer-events-none" style={{
        background: "linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.88) 25%, rgba(255,255,255,0.65) 45%, rgba(255,255,255,0.3) 65%, rgba(255,255,255,0) 85%)"
      }} />

      <div className="absolute inset-0 z-[1] pointer-events-none" style={{
        background: "radial-gradient(ellipse at 78% 55%, rgba(1,139,143,0.05) 0%, transparent 55%)"
      }} />

      <div className="relative z-10 w-full px-6 md:px-12 lg:pl-16 xl:pl-24 pt-28 pb-16">
        <motion.div
          className="max-w-[520px] lg:max-w-[580px] xl:max-w-[640px]"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="mb-6 md:mb-8">
            <p
              className="text-[2rem] leading-[1.05] md:text-[2.8rem] lg:text-[3.2rem] xl:text-[3.6rem] text-[#0a1e1f]/70 uppercase tracking-[0.02em] mb-2 md:mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              More than a POS
            </p>
            <h1
              className="text-[3rem] leading-[1.02] md:text-[3.9rem] lg:text-[4.8rem] xl:text-[5.4rem] text-[#0a1e1f] uppercase tracking-[0.01em]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              your <span className="text-primary">partner</span> in daily operations
            </h1>
          </motion.div>

          <motion.div variants={fadeUp} className="mb-8 md:mb-10">
            <p className="text-[17px] md:text-[19px] leading-[1.55] text-black/70 font-medium max-w-[540px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Run your business smoothly with a smart POS system that is easy to use, fast to set up, and always backed by <span style={{ color: "#01898e" }} className="font-semibold">reliable support</span>.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mb-10 md:mb-14 flex flex-wrap items-center gap-x-5 gap-y-4"
            data-testid="hero-cta-row"
          >
            <a
              href="#contact"
              data-testid="button-hero-request-demo"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[14.5px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(1,139,143,0.45)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(1,139,143,0.45)]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Request a Demo
              <ArrowRight
                size={16}
                strokeWidth={2.5}
                className="transition-transform duration-250 group-hover:translate-x-0.5"
              />
            </a>

            <div
              className="inline-flex items-center gap-2.5"
              data-testid="hero-language-group"
            >
              <span
                className="text-[13px] text-black/55"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Demo available in
              </span>
              <div className="relative">
                <Globe
                  size={14}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-primary"
                />
                <ChevronDown
                  size={14}
                  strokeWidth={2.25}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-black/55"
                />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  data-testid="select-hero-language"
                  aria-label="Demo language"
                  className="h-10 appearance-none rounded-full border border-black/[0.12] bg-white/85 pl-9 pr-9 text-[14px] font-medium text-foreground shadow-[0_2px_8px_-4px_rgba(0,0,0,0.08)] backdrop-blur-md transition-colors duration-200 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {languages.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
