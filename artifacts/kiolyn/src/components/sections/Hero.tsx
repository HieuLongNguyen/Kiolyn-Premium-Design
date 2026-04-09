import { motion } from "framer-motion";

export function Hero() {
  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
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
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-pos.png)` }}
      />

      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0a1e1f]/90 via-[#0a1e1f]/70 to-[#0a1e1f]/40" />

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0a1e1f]/50 via-transparent to-[#0a1e1f]/60" />

      <div className="absolute inset-0 z-[1]" style={{
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(10,30,31,0.5) 100%)"
      }} />

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-28 pb-16">
        <motion.div
          className="max-w-xl"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.4rem] xl:text-6xl text-white leading-[1.1] tracking-tight mb-5">
              Build faster. Scale smarter.
              <br />
              <em className="italic text-[#5ce0d6]">Grow without limits.</em>
            </h1>
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="text-base md:text-lg text-white/55 font-light leading-relaxed mb-10 max-w-md">
              A powerful digital platform that helps startups launch quickly,
              iterate efficiently, and scale with confidence.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <motion.a
              href="#contact"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-white text-[#0a1e1f] font-semibold tracking-wide rounded-lg overflow-hidden shadow-lg shadow-white/10"
              data-testid="btn-hero-start"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span className="relative z-10">Request Demo</span>
              <motion.span
                className="relative z-10 text-lg"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
