import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function KioskHowItWorksPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 bg-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(1,139,143,0.05),transparent_60%)]" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 text-center max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-primary text-xs font-semibold tracking-widest uppercase mb-4"
            >
              Kiosk Operations
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.05] text-foreground mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              How it works
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl mx-auto"
            >
              Kiosk workflow content coming soon.
            </motion.p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
