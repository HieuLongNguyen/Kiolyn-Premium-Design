import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Check, Plus, Minus, ArrowRight } from "lucide-react";

const essentialFeatures = [
  "Core POS functionality",
  "Mobile Apps on iOS & Android",
  "Online booking tools",
  "Basic inventory management",
  "Standard reporting",
  "2.6% + 10\u00a2 per swipe",
];

const premiumFeatures = [
  "Everything in Essential",
  "Advanced omnichannel routing",
  "Kiolyn AI Intelligence",
  "Workforce & payroll suite",
  "Advanced analytics and forecasting",
  "Dedicated success manager",
  "2.4% + 10\u00a2 per swipe",
];

interface ComparisonRow {
  feature: string;
  essential: string | boolean;
  premium: string | boolean;
}

interface ComparisonCategory {
  title: string;
  rows: ComparisonRow[];
}

const comparisonData: ComparisonCategory[] = [
  {
    title: "Payments & Checkout",
    rows: [
      { feature: "Tap, dip, or swipe payments", essential: true, premium: true },
      { feature: "Tap to Pay on iPhone and Android", essential: true, premium: true },
      { feature: "Manual card entry", essential: true, premium: true },
      { feature: "Split payments", essential: false, premium: true },
      { feature: "Discounts and refunds", essential: true, premium: true },
      { feature: "Custom checkout notes", essential: true, premium: true },
      { feature: "Digital receipts", essential: true, premium: true },
      { feature: "QR code payments", essential: false, premium: true },
    ],
  },
  {
    title: "Restaurant Operations",
    rows: [
      { feature: "Table management", essential: "Basic", premium: "Advanced" },
      { feature: "Order modifiers", essential: true, premium: true },
      { feature: "Kitchen ticket printing", essential: true, premium: true },
      { feature: "Course pacing", essential: false, premium: true },
      { feature: "Staff permissions", essential: "Basic", premium: "Advanced" },
      { feature: "Multi-device order management", essential: false, premium: true },
      { feature: "Shift tracking", essential: true, premium: true },
      { feature: "Tip management", essential: true, premium: true },
    ],
  },
  {
    title: "Bookings",
    rows: [
      { feature: "Online reservations", essential: true, premium: true },
      { feature: "Appointment scheduling", essential: true, premium: true },
      { feature: "Automated reminders", essential: "Email only", premium: "Email & SMS" },
      { feature: "No-show reduction tools", essential: false, premium: true },
      { feature: "Waitlist support", essential: false, premium: true },
      { feature: "Booking calendar sync", essential: true, premium: true },
      { feature: "Customer booking history", essential: true, premium: true },
    ],
  },
  {
    title: "Inventory & Catalog Management",
    rows: [
      { feature: "Item library", essential: true, premium: true },
      { feature: "Variant and modifier setup", essential: true, premium: true },
      { feature: "Stock tracking", essential: true, premium: true },
      { feature: "Low-stock alerts", essential: true, premium: true },
      { feature: "Supplier notes", essential: false, premium: true },
      { feature: "Multi-location inventory visibility", essential: false, premium: true },
      { feature: "Catalog import/export", essential: "CSV only", premium: "CSV & API" },
    ],
  },
  {
    title: "Reporting & Analytics",
    rows: [
      { feature: "Daily sales reports", essential: true, premium: true },
      { feature: "Product performance insights", essential: true, premium: true },
      { feature: "Staff performance tracking", essential: false, premium: true },
      { feature: "Customer behavior insights", essential: false, premium: true },
      { feature: "Advanced forecasting", essential: false, premium: true },
      { feature: "Multi-location reporting", essential: false, premium: true },
      { feature: "Custom report exports", essential: "Basic", premium: "Advanced" },
    ],
  },
];

function CellValue({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
          <Check size={12} className="text-primary" />
        </div>
      </div>
    );
  }
  if (value === false) {
    return (
      <div className="flex items-center justify-center">
        <span className="w-4 h-[1.5px] bg-black/10 rounded-full block" />
      </div>
    );
  }
  return (
    <span className="text-xs font-medium text-foreground text-center block">{value}</span>
  );
}

function ComparisonSection({ category }: { category: ComparisonCategory }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-black/[0.06]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 px-2 md:px-4 group text-left"
      >
        <span className="text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {category.title}
        </span>
        <div className="w-8 h-8 rounded-full border border-black/[0.08] flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-colors">
          {open ? (
            <Minus size={16} className="text-primary" />
          ) : (
            <Plus size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
          )}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-2 md:px-4">
              <div className="rounded-xl border border-black/[0.04] overflow-hidden">
                <div className="grid grid-cols-[1fr_100px_100px] md:grid-cols-[1fr_140px_140px] bg-[#f7f8fa] border-b border-black/[0.04]">
                  <div className="px-4 py-3">
                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Feature</span>
                  </div>
                  <div className="px-4 py-3 text-center">
                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Essential</span>
                  </div>
                  <div className="px-4 py-3 text-center border-l border-black/[0.04] bg-primary/[0.03]">
                    <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Premium</span>
                  </div>
                </div>
                {category.rows.map((row, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-[1fr_100px_100px] md:grid-cols-[1fr_140px_140px] ${
                      i < category.rows.length - 1 ? "border-b border-black/[0.04]" : ""
                    }`}
                  >
                    <div className="px-4 py-3.5">
                      <span className="text-sm text-foreground">{row.feature}</span>
                    </div>
                    <div className="px-4 py-3.5">
                      <CellValue value={row.essential} />
                    </div>
                    <div className="px-4 py-3.5 border-l border-black/[0.04] bg-primary/[0.02]">
                      <CellValue value={row.premium} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">

        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 bg-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(1,139,143,0.05),transparent_60%)]" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 text-center max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] text-foreground mb-6"
            >
              Simple. Transparent.
              <br />
              Uncompromising.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl mx-auto"
            >
              No hidden fees. No complicated tiers. Just powerful tools to run and grow your business.
            </motion.p>
          </div>
        </section>

        <section className="pb-20 lg:pb-28 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl border border-black/[0.06] p-8 md:p-10 flex flex-col bg-white hover:border-black/[0.12] hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-2xl font-serif mb-2">Essential</h3>
                <p className="text-muted-foreground font-light mb-8">For ambitious independent businesses.</p>
                <div className="mb-8">
                  <span className="text-5xl font-light text-foreground">$49</span>
                  <span className="text-muted-foreground text-lg">/mo</span>
                </div>
                <ul className="space-y-3.5 mb-10 flex-1">
                  {essentialFeatures.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-light text-foreground">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-primary" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl border border-black/[0.08] text-foreground font-semibold text-sm hover:bg-muted/50 transition-colors">
                  Start Free Trial
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="rounded-2xl bg-primary p-8 md:p-10 flex flex-col text-white relative hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
              >
                <div className="absolute -top-3 right-8 bg-white text-primary text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
                  Recommended
                </div>
                <h3 className="text-2xl font-serif mb-2">Premium</h3>
                <p className="text-white/70 font-light mb-8">For multi-location scaling brands.</p>
                <div className="mb-8">
                  <span className="text-5xl font-light">$129</span>
                  <span className="text-white/70 text-lg">/mo</span>
                </div>
                <ul className="space-y-3.5 mb-10 flex-1">
                  {premiumFeatures.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-light">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-white" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-primary font-semibold text-sm hover:bg-white/90 transition-colors">
                  Upgrade to Premium
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-[#f7f8fa]">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Compare Plans</p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-4">
                  Feature-by-feature <em className="italic text-primary">comparison</em>
                </h2>
                <p className="text-muted-foreground font-light leading-relaxed max-w-lg mx-auto">
                  Explore what's included in each plan. Every feature is built to help you operate smarter.
                </p>
              </motion.div>

              <div className="bg-white rounded-2xl border border-black/[0.04] shadow-sm overflow-hidden">
                {comparisonData.map((category) => (
                  <ComparisonSection key={category.title} category={category} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-gradient-to-b from-[#0a1e1f] to-[#0d2a2b] text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(1,139,143,0.15),transparent_70%)]" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 text-center max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.1] mb-5"
            >
              Choose the plan that fits your{" "}
              <em className="italic text-[#4fd1c5]">next stage of growth</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-lg text-white/60 font-light leading-relaxed mb-8 max-w-lg mx-auto"
            >
              Start with the essentials or unlock advanced tools for scale.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center justify-center gap-4 flex-wrap"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0a1e1f] text-sm font-semibold rounded-full hover:bg-white/90 transition-colors shadow-lg"
              >
                Get Started
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-white text-sm font-semibold rounded-full border border-white/20 hover:bg-white/10 transition-colors"
              >
                Talk to Sales
              </a>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
