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
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-[#0a1e1f]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(155deg,#071a1b_0%,#0a2627_20%,#0d3132_40%,#0e3536_55%,#0b2c2d_75%,#081f20_100%)]" />
        <div className="absolute top-[-15%] right-[-5%] w-[70%] h-[70%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.15),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[60%] h-[60%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.1),transparent_60%)] blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-28 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <motion.div
          className="flex-1 max-w-xl text-center lg:text-left"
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
            <p className="text-base md:text-lg text-white/50 font-light leading-relaxed mb-10 max-w-md mx-auto lg:mx-0">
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

        <motion.div
          className="flex-1 w-full max-w-2xl"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/[0.08] bg-black/20">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#018B8F]/10 via-transparent to-[#5ce0d6]/5 pointer-events-none z-10" />
            <video
              className="w-full h-auto block"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src={`${import.meta.env.BASE_URL}videos/hero-pos.mp4`} type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
