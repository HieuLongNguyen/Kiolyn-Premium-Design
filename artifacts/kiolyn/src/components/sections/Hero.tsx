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
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.87]"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-pos.png)` }}
      />

      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(to right, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.75) 35%, rgba(255,255,255,0.3) 60%, rgba(255,255,255,0) 80%)"
      }} />

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-28 pb-16">
        <motion.div
          className="max-w-[520px] lg:max-w-[580px] xl:max-w-[640px]"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="mb-6 md:mb-8">
            <h1
              className="text-[2.6rem] leading-[1.02] md:text-[3.4rem] lg:text-[4.2rem] xl:text-[4.8rem] text-[#0a1e1f] uppercase tracking-[0.01em]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Driving your success with an{" "}
              <span className="text-primary">intelligent</span> POS solution
            </h1>
          </motion.div>

          <motion.div variants={fadeUp} className="mb-10 md:mb-14">
            <p className="text-base md:text-[17px] leading-[1.55] text-[#4A4A4A] font-light max-w-[500px]">
              We simplify sales and management processes, so you can focus on delivering value and growing your business every day.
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
