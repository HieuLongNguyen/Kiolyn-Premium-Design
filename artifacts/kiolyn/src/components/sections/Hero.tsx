import { motion } from "framer-motion";

function BarChart() {
  const bars = [38, 48, 35, 55, 70, 62, 78, 85, 72, 92];
  return (
    <div className="flex items-end gap-[5px] h-[100px] w-full">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t-[4px] bg-gradient-to-t from-[#018B8F] to-[#5ce0d6]"
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 0.7, delay: 0.8 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

function DashboardIllustration() {
  const cardEntrance = (delay: number) => ({
    initial: { opacity: 0, y: 25, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as number[] },
  });

  return (
    <div className="relative w-full max-w-[480px] h-[380px]">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute top-0 left-0 right-4 rounded-2xl p-5 backdrop-blur-xl bg-white/[0.07] border border-white/[0.1] shadow-2xl shadow-black/20"
          {...cardEntrance(0.3)}
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-white/50 text-[11px] font-medium tracking-wider uppercase">Total Revenue</span>
            <motion.span
              className="text-[10px] font-semibold text-[#5ce0d6] bg-[#5ce0d6]/10 px-2 py-0.5 rounded-full flex items-center gap-1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
            >
              <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M1 7L4 4L6 5.5L9 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              +24.5%
            </motion.span>
          </div>
          <motion.p
            className="text-2xl font-bold text-white tracking-tight mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            $2.4M
          </motion.p>
          <BarChart />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute top-[55%] -left-4 z-10"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <motion.div
          className="rounded-xl p-3.5 backdrop-blur-xl bg-white/[0.09] border border-white/[0.12] shadow-xl shadow-black/15 w-[165px]"
          {...cardEntrance(0.55)}
          whileHover={{ scale: 1.04, boxShadow: "0 20px 50px rgba(0,0,0,0.25)" }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded-md bg-[#5ce0d6]/15 flex items-center justify-center">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-[#5ce0d6]"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <span className="text-white/50 text-[10px] font-medium">Active Users</span>
          </div>
          <p className="text-lg font-bold text-white tracking-tight mb-2">45.2k</p>
          <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#018B8F] to-[#5ce0d6]"
              initial={{ width: "0%" }}
              animate={{ width: "72%" }}
              transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-2 right-0 z-10"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
      >
        <motion.div
          className="rounded-xl p-3.5 backdrop-blur-xl bg-white/[0.09] border border-white/[0.12] shadow-xl shadow-black/15 w-[185px]"
          {...cardEntrance(0.75)}
          whileHover={{ scale: 1.04, boxShadow: "0 20px 50px rgba(0,0,0,0.25)" }}
        >
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-5 h-5 rounded-md bg-white/[0.06] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="rgba(92,224,214,0.6)" strokeWidth="1.2"/><path d="M6 3V6L8 7.5" stroke="rgba(92,224,214,0.6)" strokeWidth="1" strokeLinecap="round"/></svg>
            </div>
            <span className="text-white/50 text-[10px] font-medium">Acquisition</span>
          </div>
          <div className="space-y-1.5">
            {[
              { label: "Organic", pct: 45, color: "#5ce0d6" },
              { label: "Direct", pct: 30, color: "#018B8F" },
              { label: "Referral", pct: 25, color: "#017275" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-white/55">{item.label}</span>
                </div>
                <span className="text-white/80 font-medium">{item.pct}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute top-[10%] right-[5%] w-[180px] h-[180px] bg-[radial-gradient(ellipse,rgba(1,139,143,0.15),transparent_70%)] blur-2xl pointer-events-none" />
      <div className="absolute bottom-[5%] left-[5%] w-[120px] h-[120px] bg-[radial-gradient(ellipse,rgba(92,224,214,0.08),transparent_70%)] blur-xl pointer-events-none" />
    </div>
  );
}

export function Hero() {
  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } },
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
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-[#0c1f20]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#0a2e2f_0%,#0e3a3b_30%,#103c3d_50%,#0d3334_70%,#0a2a2b_100%)]" />
        <div className="absolute top-[-15%] right-[-5%] w-[70%] h-[70%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.18),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[60%] h-[60%] bg-[radial-gradient(ellipse,rgba(1,139,143,0.12),transparent_65%)] blur-3xl" />
        <div className="absolute top-[30%] right-[20%] w-[40%] h-[40%] bg-[radial-gradient(ellipse,rgba(92,224,214,0.05),transparent_55%)] blur-2xl" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-28 pb-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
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
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-white text-[#0c1f20] font-semibold tracking-wide rounded-lg overflow-hidden shadow-lg shadow-white/10"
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
          className="flex-1 flex justify-center lg:justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <DashboardIllustration />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
