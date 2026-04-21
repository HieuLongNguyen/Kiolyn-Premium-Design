import { motion } from "framer-motion";

export function Hero() {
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

          <motion.div variants={fadeUp} className="mb-10 md:mb-14">
            <p className="text-[17px] md:text-[19px] leading-[1.55] text-black/70 font-medium max-w-[540px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Run your business smoothly with a smart POS system that is easy to use, fast to set up, and always backed by <span style={{ color: "#01898e" }} className="font-semibold">reliable support</span>.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <motion.a
              href="#contact"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-primary text-white font-semibold tracking-wide rounded-lg overflow-hidden shadow-lg shadow-primary/20"
              data-testid="btn-hero-start"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <span className="relative z-10">Request Demo</span>
              <motion.span
                className="relative z-10 text-lg"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.a>
            <motion.a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-[#F3F4F6] text-[#111827] font-semibold tracking-wide rounded-lg border border-[#D1D5DB] hover:bg-[#E5E7EB] transition-colors duration-200"
              data-testid="btn-hero-contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              Contact Sales
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
