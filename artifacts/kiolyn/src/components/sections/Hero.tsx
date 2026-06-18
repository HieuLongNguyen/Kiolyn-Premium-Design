import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const { t, lang } = useI18n();
  const isVi = lang === "VI";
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
    <section className="relative min-h-[100dvh] max-md:min-h-[760px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-no-repeat bg-center max-md:bg-[position:78%_center]"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-pos.png)`,
          filter: "brightness(1.04) contrast(1.18) saturate(1.22)",
        }}
      />

      {/* Desktop overlay */}
      <div className="absolute inset-0 z-[1] pointer-events-none hidden md:block" style={{
        background: "linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.88) 25%, rgba(255,255,255,0.65) 45%, rgba(255,255,255,0.3) 65%, rgba(255,255,255,0) 85%)"
      }} />

      {/* Mobile overlay — stronger white veil so text stays readable */}
      <div className="absolute inset-0 z-[1] pointer-events-none md:hidden" style={{
        background:
          "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 34%, rgba(255,255,255,0.52) 58%, rgba(255,255,255,0.12) 100%), linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.85) 100%)"
      }} />

      <div className="absolute inset-0 z-[1] pointer-events-none" style={{
        background: "radial-gradient(ellipse at 78% 55%, rgba(1,139,143,0.05) 0%, transparent 55%)"
      }} />

      <div className="relative z-10 w-full px-6 md:px-12 lg:pl-16 xl:pl-24 pt-28 pb-16">
        <motion.div
          className={
            isVi
              ? "max-w-[560px] md:max-w-[700px] lg:max-w-[820px] xl:max-w-[900px]"
              : "max-w-[520px] lg:max-w-[580px] xl:max-w-[640px]"
          }
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="mb-6 md:mb-8">
            <p
              className="app-hero-eyebrow text-[2rem] leading-[1.05] md:text-[2.8rem] lg:text-[3.2rem] xl:text-[3.6rem] text-[#0a1e1f]/70 uppercase tracking-[0.02em] mb-2 md:mb-4"
              style={{ fontFamily: "var(--app-font-serif)" }}
            >
              {t("hero.title1")}
            </p>
            <h1
              className="app-hero-heading text-[3rem] leading-[0.92] md:text-[3.9rem] lg:text-[4.8rem] xl:text-[5.4rem] text-[#0a1e1f] uppercase tracking-[0.01em]"
              style={{ fontFamily: "var(--app-font-serif)", fontWeight: 600 }}
            >
              {t("hero.title2")
                .split(/\{\{(.+?)\}\}/)
                .map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-primary">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
            </h1>
          </motion.div>

          <motion.div variants={fadeUp} className="mb-8 md:mb-10">
            <p className="text-[17px] md:text-[19px] leading-[1.55] text-black/70 font-medium max-w-[540px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              {t("hero.description")}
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
              {t("hero.button")}
              <ArrowRight
                size={16}
                strokeWidth={2.5}
                className="transition-transform duration-250 group-hover:translate-x-0.5"
              />
            </a>

          </motion.div>

        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
