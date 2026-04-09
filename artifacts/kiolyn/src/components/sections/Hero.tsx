import { motion } from "framer-motion";

export function Hero() {
  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#0c1f20]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#0a2e2f_0%,#0e3a3b_30%,#103c3d_50%,#0d3334_70%,#0a2a2b_100%)]" />
        <div className="absolute top-[-15%] right-[-5%] w-[70%] h-[70%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.18),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[60%] h-[60%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.12),transparent_65%)] blur-3xl" />
        <div className="absolute top-[40%] left-[40%] w-[45%] h-[45%] bg-[radial-gradient(ellipse,rgba(92,224,214,0.06),transparent_55%)] blur-2xl" />
      </div>

      <motion.div
        className="container relative z-10 mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col items-center text-center"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="max-w-4xl">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight mb-8">
            Build faster. Scale smarter.
            <br />
            <em className="italic text-[#5ce0d6]">Grow without limits.</em>
          </h1>
        </motion.div>

        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="text-lg md:text-xl text-white/55 font-light leading-relaxed mb-12">
            A powerful digital platform that helps startups launch quickly,
            iterate efficiently, and scale with confidence.
          </p>
        </motion.div>

        <motion.div variants={fadeUp}>
          <motion.a
            href="#contact"
            className="group relative inline-flex items-center gap-2.5 px-9 py-4 bg-white text-[#0c1f20] font-semibold tracking-wide rounded-lg overflow-hidden shadow-lg shadow-white/10"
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

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
