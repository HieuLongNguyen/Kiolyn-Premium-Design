import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { motion } from "framer-motion";
import {
  CreditCard,
  Package,
  Users,
  Monitor,
  BarChart3,
  CalendarCheck,
  ArrowRight,
  Check,
  ChevronDown,
  Plug,
  ShieldCheck,
  Zap,
  Globe,
  Layers,
} from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const products = [
  {
    icon: <Monitor size={28} />,
    title: "Point of Sale",
    description:
      "Fast, intuitive POS that works on any device. Accept payments, manage orders, and keep your floor running smoothly.",
    features: ["Touch-optimized interface", "Offline mode", "Split payments", "Custom receipts"],
  },
  {
    icon: <CreditCard size={28} />,
    title: "Payments",
    description:
      "Accept every payment method your customers prefer — cards, tap, mobile wallets, and online — with transparent pricing.",
    features: ["All major cards", "Contactless & NFC", "Online checkout", "Next-day deposits"],
  },
  {
    icon: <Package size={28} />,
    title: "Inventory",
    description:
      "Real-time stock tracking across every location and channel. Automate reorders and never miss a sale due to stockouts.",
    features: ["Multi-location sync", "Low-stock alerts", "Barcode scanning", "Purchase orders"],
  },
  {
    icon: <Users size={28} />,
    title: "Workforce",
    description:
      "Schedule shifts, track hours, and manage your team from one place. Built-in payroll integrations save hours every week.",
    features: ["Shift scheduling", "Time clock", "Role permissions", "Payroll export"],
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Analytics",
    description:
      "Understand what drives your business with real-time dashboards, sales trends, and customer insights you can act on.",
    features: ["Live dashboards", "Sales reports", "Customer insights", "Export & API"],
  },
  {
    icon: <CalendarCheck size={28} />,
    title: "Appointments",
    description:
      "Online booking, automated reminders, and calendar management designed for service-based businesses.",
    features: ["Online booking page", "SMS reminders", "Staff calendars", "Deposit collection"],
  },
];

const solutions = [
  {
    title: "Restaurants & Cafés",
    description: "Table management, kitchen display, online ordering, and delivery integrations.",
    icon: "🍽️",
  },
  {
    title: "Retail Stores",
    description: "Inventory, barcode scanning, e-commerce sync, and customer loyalty programs.",
    icon: "🛍️",
  },
  {
    title: "Salons & Spas",
    description: "Appointment booking, client profiles, memberships, and product sales.",
    icon: "💇",
  },
  {
    title: "Professional Services",
    description: "Invoicing, project tracking, client portal, and recurring billing.",
    icon: "💼",
  },
];

const integrations = [
  { name: "QuickBooks", category: "Accounting" },
  { name: "Xero", category: "Accounting" },
  { name: "Shopify", category: "E-commerce" },
  { name: "WooCommerce", category: "E-commerce" },
  { name: "DoorDash", category: "Delivery" },
  { name: "Uber Eats", category: "Delivery" },
  { name: "Mailchimp", category: "Marketing" },
  { name: "Google Analytics", category: "Analytics" },
];

const faqs = [
  {
    q: "How does Kiolyn compare to Square or Toast?",
    a: "Kiolyn offers the same core POS and payment features with more flexible inventory, workforce management, and analytics — all in one platform with no hidden fees.",
  },
  {
    q: "Can I use Kiolyn for multiple locations?",
    a: "Yes. Kiolyn supports unlimited locations with real-time inventory sync, consolidated reporting, and per-location staff management.",
  },
  {
    q: "What hardware do I need?",
    a: "Kiolyn runs on iPads, Android tablets, and desktop browsers. We also offer our own terminal and card reader hardware.",
  },
  {
    q: "Is there a contract or cancellation fee?",
    a: "No long-term contracts. You can upgrade, downgrade, or cancel your plan at any time without penalties.",
  },
  {
    q: "How fast are deposits?",
    a: "Standard deposits arrive next business day. Instant deposits are available for a small additional fee.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/[0.06] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="text-base font-semibold text-foreground">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-40 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-gradient-to-b from-[#f0fafa] via-[#f7f8fa] to-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(1,139,143,0.08),transparent_60%)]" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 text-center max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-primary text-sm font-semibold tracking-widest uppercase mb-4"
            >
              Products
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-foreground mb-6"
            >
              Everything you need to{" "}
              <em className="italic text-primary">run your business</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl mx-auto mb-8"
            >
              One platform for payments, inventory, workforce, and analytics. Built for businesses that want to move fast and stay in control.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex items-center justify-center gap-4 flex-wrap"
            >
              <a
                href="#core-products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                Explore Products
                <ArrowRight size={16} />
              </a>
              <a
                href="#faq"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-foreground text-sm font-semibold rounded-full border border-black/[0.08] hover:bg-muted/50 transition-colors"
              >
                Compare Plans
              </a>
            </motion.div>
          </div>
        </section>

        <section id="core-products" className="py-20 lg:py-28 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Core Products</p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-4">
                Powerful tools, <em className="italic text-primary">beautifully simple</em>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Each product works on its own — and even better together.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, i) => (
                <motion.div
                  key={product.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="group bg-[#f9fafa] rounded-2xl p-7 border border-black/[0.04] hover:border-primary/20 hover:shadow-lg hover:shadow-primary/[0.04] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {product.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{product.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{product.description}</p>
                  <ul className="space-y-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-foreground font-medium">
                        <Check size={14} className="text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="py-20 lg:py-28 bg-[#f7f8fa]">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Solutions</p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-4">
                Built for <em className="italic text-primary">your industry</em>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Pre-configured workflows and features tailored to how your business actually operates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {solutions.map((sol, i) => (
                <motion.div
                  key={sol.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="bg-white rounded-2xl p-6 border border-black/[0.04] hover:border-primary/20 hover:shadow-md transition-all duration-300 text-center"
                >
                  <div className="text-4xl mb-4">{sol.icon}</div>
                  <h3 className="text-base font-bold text-foreground mb-2">{sol.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{sol.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="integrations" className="py-20 lg:py-28 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Integrations</p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-5">
                  Connects to the tools{" "}
                  <em className="italic text-primary">you already use</em>
                </h2>
                <p className="text-muted-foreground font-light leading-relaxed mb-8 max-w-md">
                  Sync data automatically with your accounting, e-commerce, delivery, and marketing platforms. No manual imports.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Plug size={16} className="text-primary" />
                    50+ integrations
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Zap size={16} className="text-primary" />
                    Real-time sync
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Globe size={16} className="text-primary" />
                    Open API
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <ShieldCheck size={16} className="text-primary" />
                    SOC 2 compliant
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {integrations.map((int, i) => (
                  <motion.div
                    key={int.name}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="bg-[#f9fafa] rounded-xl p-4 border border-black/[0.04] flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Layers size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{int.name}</p>
                      <p className="text-[11px] text-muted-foreground">{int.category}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 lg:py-28 bg-[#f7f8fa]">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">FAQ</p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground">
                  Common <em className="italic text-primary">questions</em>
                </h2>
              </div>
              <div className="bg-white rounded-2xl border border-black/[0.04] shadow-sm px-6 md:px-8">
                {faqs.map((faq) => (
                  <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
