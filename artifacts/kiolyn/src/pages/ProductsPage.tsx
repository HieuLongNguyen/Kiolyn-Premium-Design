import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
  Smartphone,
  CalendarCheck,
  Monitor,
  Users,
  BarChart3,
  ArrowRight,
  Check,
  Rocket,
  TrendingUp,
  Building2,
  Plug,
  Zap,
  Globe,
  ShieldCheck,
  Layers,
  RefreshCw,
  Gauge,
  Palette,
} from "lucide-react";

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
    icon: <Smartphone size={28} />,
    title: "Mobile Apps (iOS & Android)",
    description:
      "Run your business from anywhere with fast, intuitive mobile apps built for real-time control and flexibility.",
  },
  {
    icon: <CalendarCheck size={28} />,
    title: "Online Booking System",
    description:
      "Let customers schedule appointments 24/7 with a seamless booking experience that reduces no-shows and saves time.",
  },
  {
    icon: <Monitor size={28} />,
    title: "Smart POS System",
    description:
      "Accept payments effortlessly with a modern POS system designed for both in-store and online transactions.",
  },
  {
    icon: <Users size={28} />,
    title: "Customer Management (CRM)",
    description:
      "Understand your customers better with detailed profiles, history tracking, and personalized engagement tools.",
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Analytics & Reporting",
    description:
      "Make smarter decisions with real-time insights into sales, performance, and business operations.",
  },
];

const stages = [
  {
    icon: <Rocket size={22} />,
    title: "Startups",
    description: "Launch quickly with essential tools",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Growing Businesses",
    description: "Scale operations without complexity",
  },
  {
    icon: <Building2 size={22} />,
    title: "Enterprises",
    description: "Advanced control and analytics",
  },
];

const integrations = [
  { name: "QuickBooks", category: "Accounting" },
  { name: "Xero", category: "Accounting" },
  { name: "Shopify", category: "E-commerce" },
  { name: "WooCommerce", category: "E-commerce" },
  { name: "Stripe", category: "Payments" },
  { name: "Square", category: "Payments" },
  { name: "DoorDash", category: "Delivery" },
  { name: "Uber Eats", category: "Delivery" },
  { name: "Mailchimp", category: "Marketing" },
  { name: "Google Analytics", category: "Analytics" },
  { name: "Slack", category: "Communication" },
  { name: "Zapier", category: "Automation" },
];

const whyUs = [
  {
    icon: <Layers size={20} />,
    text: "All-in-one platform",
  },
  {
    icon: <Gauge size={20} />,
    text: "Easy to use, powerful under the hood",
  },
  {
    icon: <Zap size={20} />,
    text: "Built for speed and scalability",
  },
  {
    icon: <Palette size={20} />,
    text: "Designed for modern businesses",
  },
];

const comparison = [
  { traditional: "Multiple disconnected systems", ours: "One unified platform" },
  { traditional: "Manual data syncing", ours: "Real-time data across all tools" },
  { traditional: "Complex, fragile workflows", ours: "Simple, built-in automation" },
  { traditional: "Separate billing & contracts", ours: "One subscription, everything included" },
];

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
              A powerful all-in-one platform designed to help you manage operations, serve customers, and scale with confidence.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex items-center justify-center gap-4 flex-wrap"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                Get Started
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-foreground text-sm font-semibold rounded-full border border-black/[0.08] hover:bg-muted/50 transition-colors"
              >
                Book a Demo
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
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="py-20 lg:py-28 bg-[#f7f8fa]">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Solutions</p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-5">
                  Built for every stage of{" "}
                  <em className="italic text-primary">your business</em>
                </h2>
                <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-md">
                  Whether you're just starting out or scaling fast, our platform adapts to your needs with flexible tools and seamless integrations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                {stages.map((stage, i) => (
                  <motion.div
                    key={stage.title}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="bg-white rounded-2xl p-6 border border-black/[0.04] hover:border-primary/20 hover:shadow-md transition-all duration-300 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      {stage.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground mb-1">{stage.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{stage.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="integrations" className="py-20 lg:py-28 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Integrations</p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-4">
                Connect everything{" "}
                <em className="italic text-primary">you already use</em>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Integrate with your favorite tools and services to streamline workflows and keep your business running smoothly.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
              {integrations.map((int, i) => (
                <motion.div
                  key={int.name}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="bg-[#f9fafa] rounded-xl p-4 border border-black/[0.04] hover:border-primary/20 hover:shadow-md transition-all duration-300 text-center"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Plug size={18} className="text-primary" />
                  </div>
                  <p className="text-xs font-semibold text-foreground leading-tight">{int.name}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{int.category}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Plug size={16} className="text-primary" />
                50+ integrations
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <RefreshCw size={16} className="text-primary" />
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
        </section>

        <section id="why-us" className="py-20 lg:py-28 bg-[#f7f8fa]">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">Why Kiolyn</p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-6">
                  A better way to{" "}
                  <em className="italic text-primary">run your business</em>
                </h2>
                <div className="space-y-4">
                  {whyUs.map((item, i) => (
                    <motion.div
                      key={item.text}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-40px" }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <span className="text-base font-medium text-foreground">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl border border-black/[0.04] shadow-sm overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-black/[0.04] bg-[#f9fafa]">
                  <h3 className="text-sm font-bold text-foreground">Why not just use multiple tools?</h3>
                </div>
                <div className="divide-y divide-black/[0.04]">
                  <div className="grid grid-cols-2">
                    <div className="px-6 py-3 bg-[#f9fafa]">
                      <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Traditional Tools</span>
                    </div>
                    <div className="px-6 py-3 bg-primary/5">
                      <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Kiolyn</span>
                    </div>
                  </div>
                  {comparison.map((row, i) => (
                    <div key={i} className="grid grid-cols-2">
                      <div className="px-6 py-4 flex items-start gap-2">
                        <span className="text-red-400 mt-0.5 shrink-0">&#10005;</span>
                        <span className="text-sm text-muted-foreground">{row.traditional}</span>
                      </div>
                      <div className="px-6 py-4 bg-primary/[0.02] flex items-start gap-2">
                        <Check size={16} className="text-primary mt-0.5 shrink-0" />
                        <span className="text-sm font-medium text-foreground">{row.ours}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-gradient-to-b from-[#0a1e1f] to-[#0d2a2b] text-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(1,139,143,0.15),transparent_70%)]" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 text-center max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.1] mb-5"
            >
              Start running your business{" "}
              <em className="italic text-[#4fd1c5]">smarter today</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-lg text-white/60 font-light leading-relaxed mb-8 max-w-lg mx-auto"
            >
              Join modern businesses that are scaling faster with our all-in-one platform.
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
                Contact Sales
              </a>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
