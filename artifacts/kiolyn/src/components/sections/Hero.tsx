import { motion } from "framer-motion";

function GlassCard({
  className,
  floatDuration,
  floatDelay,
  floatDistance,
  enterDelay,
  children,
}: {
  className: string;
  floatDuration: number;
  floatDelay: number;
  floatDistance: number;
  enterDelay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ y: [0, -floatDistance, 0] }}
      transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
    >
      <motion.div
        className="rounded-2xl backdrop-blur-xl bg-white/[0.04] border border-white/[0.08] shadow-2xl shadow-black/10"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: enterDelay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.02, borderColor: "rgba(255,255,255,0.12)" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function BackgroundPanels() {
  return (
    <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
      <div className="hidden lg:block absolute inset-0">
        <GlassCard
          className="top-[14%] right-[8%] w-[320px]"
          floatDuration={5.5}
          floatDelay={0}
          floatDistance={10}
          enterDelay={0.6}
        >
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#5ce0d6]/60" />
                <div className="h-2 w-16 rounded-full bg-white/[0.08]" />
              </div>
              <div className="h-2 w-10 rounded-full bg-[#5ce0d6]/10" />
            </div>
            <div className="h-3 w-24 rounded bg-white/[0.1] mb-4" />
            <div className="flex items-end gap-[4px] h-[72px]">
              {[32, 45, 38, 58, 72, 65, 80, 88, 75, 95].map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-[3px] bg-gradient-to-t from-[#018B8F]/50 to-[#5ce0d6]/40"
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.6, delay: 1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard
          className="top-[52%] right-[18%] w-[200px]"
          floatDuration={4.5}
          floatDelay={0.8}
          floatDistance={8}
          enterDelay={0.9}
        >
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg bg-[#5ce0d6]/10 flex items-center justify-center">
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-[#5ce0d6]/60"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div className="h-2 w-14 rounded-full bg-white/[0.07]" />
            </div>
            <div className="h-3 w-16 rounded bg-white/[0.1] mb-3" />
            <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#018B8F]/40 to-[#5ce0d6]/30"
                initial={{ width: "0%" }}
                animate={{ width: "68%" }}
                transition={{ duration: 1.4, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </GlassCard>

        <GlassCard
          className="top-[70%] right-[4%] w-[180px]"
          floatDuration={5}
          floatDelay={1.5}
          floatDistance={7}
          enterDelay={1.1}
        >
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded-md bg-white/[0.04]" />
              <div className="h-2 w-12 rounded-full bg-white/[0.07]" />
            </div>
            <div className="space-y-2">
              {[0.45, 0.30, 0.25].map((w, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: ["#5ce0d6", "#018B8F", "#017275"][i], opacity: 0.5 }}
                  />
                  <div className="flex-1 h-1 rounded-full bg-white/[0.05] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-white/[0.08]"
                      initial={{ width: "0%" }}
                      animate={{ width: `${w * 100}%` }}
                      transition={{ duration: 1, delay: 1.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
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
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-[#0a1e1f]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(155deg,#071a1b_0%,#0a2627_20%,#0d3132_40%,#0e3536_55%,#0b2c2d_75%,#081f20_100%)]" />

        <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_center,rgba(1,139,143,0.15),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[70%] h-[70%] bg-[radial-gradient(ellipse_at_center,rgba(1,100,103,0.12),transparent_60%)] blur-3xl" />
        <div className="absolute top-[25%] right-[25%] w-[50%] h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(92,224,214,0.06),transparent_55%)] blur-2xl" />

        <div className="absolute top-[30%] right-[20%] w-[35%] h-[40%] bg-[radial-gradient(ellipse_at_center,rgba(1,139,143,0.12),transparent_50%)] blur-[80px]" />

        <div className="absolute top-0 left-0 w-[40%] h-full bg-[linear-gradient(to_right,rgba(7,26,27,0.6),transparent)]" />
      </div>

      <div className="absolute inset-0 z-[1]">
        <div className="absolute bottom-0 left-0 right-0 h-[25%] bg-gradient-to-t from-white/[0.04] via-white/[0.02] to-transparent blur-sm" />
        <div className="absolute bottom-0 left-0 right-0 h-[15%] bg-gradient-to-t from-[#f5f5f5]/[0.06] to-transparent" />
      </div>

      <div className="absolute inset-0 z-[1] pointer-events-none" style={{
        background: "radial-gradient(ellipse at center, transparent 50%, rgba(7,26,27,0.4) 100%)"
      }} />

      <BackgroundPanels />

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
            <p className="text-base md:text-lg text-white/45 font-light leading-relaxed mb-10 max-w-md">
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
