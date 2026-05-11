import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Sparkles,
  ShieldCheck,
  Zap,
  Headphones,
  TrendingUp,
  Activity,
  Star,
} from "lucide-react";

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

      {/* Decorative dotted matrix — top right */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-28 right-10 lg:right-20 xl:right-28 w-[160px] h-[64px] opacity-50 pointer-events-none z-[2]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(1,139,143,0.32) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Decorative dotted matrix — bottom left near content */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-44 left-10 xl:left-16 w-[120px] h-[48px] opacity-40 pointer-events-none z-[2]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(1,139,143,0.32) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Floating mini callout card — top right (live metric) */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex absolute top-[18%] right-[6%] xl:right-[8%] z-[5] flex-col gap-3 pointer-events-none"
      >
        <div className="bg-white/85 backdrop-blur-xl border border-white/60 rounded-2xl shadow-[0_18px_50px_-15px_rgba(1,139,143,0.25),0_4px_14px_-4px_rgba(0,0,0,0.08)] px-5 py-4 min-w-[240px]">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Activity size={16} className="text-emerald-600" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                Live Sales
              </div>
              <div className="text-[10.5px] text-black/50">Today · in-store</div>
            </div>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="text-[24px] font-bold text-foreground tracking-tight leading-none">
              $12,486
            </div>
            <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5">
              <TrendingUp size={11} strokeWidth={2.5} />
              +18%
            </div>
          </div>
        </div>

        {/* Mini secondary card — rating */}
        <div className="self-end bg-white/85 backdrop-blur-xl border border-white/60 rounded-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.12)] px-3.5 py-2.5 inline-flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                size={11}
                className="fill-amber-400 text-amber-400"
                strokeWidth={1.5}
              />
            ))}
          </div>
          <div className="text-[11px] font-semibold text-foreground">4.9</div>
          <div className="text-[10.5px] text-black/50">· 1,200+ businesses</div>
        </div>
      </motion.div>

      <div className="relative z-10 w-full px-6 md:px-12 lg:pl-16 xl:pl-24 pt-28 pb-16">
        <motion.div
          className="max-w-[520px] lg:max-w-[580px] xl:max-w-[640px]"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="mb-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur-md border border-primary/15 pl-2 pr-3 py-1 text-[12px] font-semibold text-primary shadow-[0_4px_14px_-4px_rgba(1,139,143,0.25)]">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/10">
                <Sparkles size={11} strokeWidth={2.4} className="text-primary" />
              </span>
              All-in-one platform
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 backdrop-blur-md border border-black/[0.08] px-3 py-1 text-[12px] font-medium text-black/70">
              POS
              <span className="text-black/25">·</span>
              Kiosk
              <span className="text-black/25">·</span>
              KDS
            </span>
          </motion.div>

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

          {/* Icon-based benefit list */}
          <motion.ul
            variants={fadeUp}
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
            data-testid="hero-benefit-list"
          >
            {[
              { icon: ShieldCheck, label: "PCI DSS compliant" },
              { icon: Zap, label: "Setup in 24 hours" },
              { icon: Headphones, label: "24/7 expert support" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-black/65"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary">
                  <Icon size={13} strokeWidth={2.2} />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>

        </motion.div>
      </div>

      {/* Bottom feature strip — trusted-by / quick badges */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block absolute bottom-10 lg:bottom-12 left-6 md:left-12 lg:left-16 xl:left-24 right-6 md:right-12 lg:right-16 z-[15] pointer-events-none"
      >
        <div className="bg-white/75 backdrop-blur-xl border border-white/60 rounded-2xl shadow-[0_10px_30px_-12px_rgba(0,0,0,0.10)] px-5 lg:px-7 py-3.5 inline-flex flex-wrap items-center gap-x-6 gap-y-2 max-w-full">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/40 pr-2 border-r border-black/10">
            Trusted by
          </div>
          {[
            { num: "1,200+", label: "businesses" },
            { num: "5M+", label: "transactions / mo" },
            { num: "99.9%", label: "uptime SLA" },
            { num: "EMV", label: "certified" },
          ].map((s) => (
            <div key={s.label} className="inline-flex items-baseline gap-1.5">
              <span className="text-[14px] font-bold text-foreground tracking-tight">
                {s.num}
              </span>
              <span className="text-[12px] text-black/55">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
}
