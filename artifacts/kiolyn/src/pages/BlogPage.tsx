import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
  ArrowRight,
  LayoutGrid,
  Monitor,
  TrendingUp,
  Package,
  PieChart,
  Users,
  Send,
  Lightbulb,
  Rocket,
  Flame,
  ShieldCheck,
  Quote,
  Star,
  Play,
  Sparkles,
} from "lucide-react";
import blogPosCafeImg from "@assets/blog/blog_pos_cafe.png";
import blogOwnersTabletImg from "@assets/blog/blog_owners_tablet.png";
import blogDashboardPhoneImg from "@assets/blog/blog_dashboard_phone.png";
import blogHeroCardImg from "@assets/blog/blog_hero_card.png";

type TopicKey =
  | "all"
  | "pos-tips"
  | "business-growth"
  | "product-updates"
  | "industry-insights"
  | "success-stories";

const topics: { key: TopicKey; label: string; Icon: typeof LayoutGrid }[] = [
  { key: "all", label: "All Topics", Icon: LayoutGrid },
  { key: "pos-tips", label: "POS Tips", Icon: Monitor },
  { key: "business-growth", label: "Business Growth", Icon: TrendingUp },
  { key: "product-updates", label: "Product Updates", Icon: Package },
  { key: "industry-insights", label: "Industry Insights", Icon: PieChart },
  { key: "success-stories", label: "Success Stories", Icon: Users },
];

type Article = {
  title: string;
  excerpt: string;
  image: string;
  topic: TopicKey;
  topicLabel: string;
  topicColor: string;
  readTime: string;
  author: string;
  date: string;
};

const articles: Article[] = [
  {
    title: "10 Ways a Modern POS System Can Grow Your Business",
    excerpt:
      "Discover how the right POS system can streamline operations, improve customer experience, and boost your bottom line.",
    image: blogPosCafeImg,
    topic: "pos-tips",
    topicLabel: "POS Tips",
    topicColor: "bg-[#018B8F]",
    readTime: "6 min read",
    author: "Kiolyn Team",
    date: "May 12, 2024",
  },
  {
    title: "How to Increase Retail Sales with Smarter Checkout",
    excerpt:
      "Learn proven strategies to optimize your checkout process and turn more shoppers into loyal customers.",
    image: blogOwnersTabletImg,
    topic: "business-growth",
    topicLabel: "Business Growth",
    topicColor: "bg-emerald-600",
    readTime: "7 min read",
    author: "Kiolyn Team",
    date: "Apr 28, 2024",
  },
  {
    title: "What's New in Kiolyn: Product Update Spring 2024",
    excerpt:
      "Explore the latest features and improvements designed to help you run your business even better.",
    image: blogDashboardPhoneImg,
    topic: "product-updates",
    topicLabel: "Product Updates",
    topicColor: "bg-purple-600",
    readTime: "4 min read",
    author: "Kiolyn Team",
    date: "Apr 16, 2024",
  },
  {
    title: "How Owners Monitor Sales Remotely Without Being On-Site",
    excerpt:
      "Use real-time dashboards and mobile reports to make smarter decisions from anywhere, anytime.",
    image: blogDashboardPhoneImg,
    topic: "industry-insights",
    topicLabel: "Industry Insights",
    topicColor: "bg-amber-500",
    readTime: "5 min read",
    author: "Kiolyn Team",
    date: "Apr 8, 2024",
  },
  {
    title: "POS Hardware Setup Checklist for Opening Week",
    excerpt:
      "A step-by-step checklist to get your POS hardware ready for a smooth, stress-free opening.",
    image: blogPosCafeImg,
    topic: "pos-tips",
    topicLabel: "POS Tips",
    topicColor: "bg-[#018B8F]",
    readTime: "6 min read",
    author: "Kiolyn Team",
    date: "Mar 30, 2024",
  },
  {
    title: "Sushi Kai Reduced Order Errors by 32% with Kiolyn",
    excerpt:
      "See how a busy restaurant cut mistakes and served more customers during peak hours.",
    image: blogOwnersTabletImg,
    topic: "success-stories",
    topicLabel: "Success Stories",
    topicColor: "bg-rose-500",
    readTime: "4 min read",
    author: "Kiolyn Team",
    date: "Mar 18, 2024",
  },
];

type Resource = {
  tag: string;
  title: string;
  desc: string;
  cta: string;
  Icon: typeof Rocket;
  accent: string;
  iconBg: string;
};

const featuredResources: Resource[] = [
  {
    tag: "Start here",
    title: "New to Kiolyn?",
    desc: "Essential guides to help you get set up, run smoother, and grow faster.",
    cta: "Start reading",
    Icon: Rocket,
    accent: "text-[#018B8F]",
    iconBg: "bg-[#018B8F]/10",
  },
  {
    tag: "Most popular",
    title: "What operators are reading",
    desc: "Top articles helping businesses improve operations and boost profits.",
    cta: "Explore popular articles",
    Icon: Flame,
    accent: "text-amber-600",
    iconBg: "bg-amber-500/10",
  },
  {
    tag: "Migration & setup",
    title: "Make the switch with confidence",
    desc: "Step-by-step resources for a smooth migration and successful launch.",
    cta: "View migration guides",
    Icon: ShieldCheck,
    accent: "text-emerald-600",
    iconBg: "bg-emerald-500/10",
  },
];

type Story = {
  quote: string;
  name: string;
  role: string;
  image: string;
  metric: string;
};

const customerStories: Story[] = [
  {
    quote:
      "Kiolyn helped us reduce order errors by 32% and serve more customers during peak hours.",
    name: "Sushi Kai",
    role: "Japanese Restaurant · 3 locations",
    image: blogOwnersTabletImg,
    metric: "32% fewer errors",
  },
  {
    quote:
      "We increased repeat sales by 18% with online ordering and built-in loyalty tools.",
    name: "Pepper & Co.",
    role: "Retail Store · 6 locations",
    image: blogPosCafeImg,
    metric: "+18% repeat sales",
  },
  {
    quote:
      "Scheduling and no-shows dropped by 40% once our whole team moved onto Kiolyn.",
    name: "Glow Salon",
    role: "Beauty & Wellness · 2 locations",
    image: blogDashboardPhoneImg,
    metric: "40% fewer no-shows",
  },
];

type Update = {
  version: string;
  date: string;
  desc: string;
};

const productUpdates: Update[] = [
  {
    version: "Kiolyn POS v2.6",
    date: "Apr 29, 2024",
    desc: "Smoother performance, new reporting widgets, and UI improvements.",
  },
  {
    version: "New PAX A920 Pro integration",
    date: "Apr 20, 2024",
    desc: "Faster payments, better connectivity, and an extended device support.",
  },
  {
    version: "Online Ordering v3 update",
    date: "Apr 10, 2024",
    desc: "Menu groups, modifiers, and a refreshed customer experience.",
  },
];

export default function BlogPage() {
  const [activeTopic, setActiveTopic] = useState<TopicKey>("all");

  const filteredArticles =
    activeTopic === "all"
      ? articles
      : articles.filter((a) => a.topic === activeTopic);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 pb-10 md:pb-12 overflow-hidden bg-gradient-to-b from-[#f3faf9] to-white">
        <div className="absolute top-20 right-[8%] w-64 h-64 rounded-full bg-[#018B8F]/[0.06] blur-3xl" />
        <div className="relative w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center lg:items-start">
            <div className="text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl lg:text-[4.4rem] leading-[0.95] uppercase tracking-[0.01em] text-[#1a1a2e]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Ideas. <span className="text-[#018B8F]">Insights.</span>
                <br />
                Impact.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-5 text-base md:text-lg text-slate-600 max-w-[480px] mx-auto lg:mx-0"
              >
                Practical perspectives and expert tips to help you run a smarter,
                more profitable business.
              </motion.p>
              <motion.a
                href="#articles"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1a2e] text-white text-sm font-semibold hover:bg-[#018B8F] transition-colors"
              >
                Explore Articles
                <ArrowRight size={16} />
              </motion.a>
            </div>

            {/* Right: floating preview cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative hidden lg:block h-[280px]"
            >
              {/* Stats card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-0 top-8 w-52 bg-white rounded-2xl border border-slate-100 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.25)] p-5"
              >
                <div className="text-[11px] font-semibold text-slate-400">
                  Sales Growth
                </div>
                <div className="mt-1 flex items-center gap-1 text-2xl font-bold text-emerald-600">
                  <TrendingUp size={18} />
                  32.4%
                </div>
                <svg viewBox="0 0 120 40" className="mt-3 w-full h-10">
                  <polyline
                    points="0,32 20,28 40,30 60,18 80,20 100,8 120,4"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>

              {/* Main article card */}
              <motion.div
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-4 top-0 w-72 bg-white rounded-2xl border border-slate-100 shadow-[0_30px_60px_-28px_rgba(1,139,143,0.4)] overflow-hidden"
              >
                <img
                  src={blogHeroCardImg}
                  alt="Featured article"
                  className="w-full h-32 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-[#1a1a2e] leading-snug">
                    How to Increase Retail Sales with Smarter Checkout
                  </h3>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-semibold text-[#018B8F]">
                      Business Growth
                    </span>
                    <span>5 min read</span>
                  </div>
                </div>
              </motion.div>

              {/* New features card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-6 bottom-0 w-48 bg-white rounded-2xl border border-slate-100 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.25)] p-4"
              >
                <div className="text-[11px] font-semibold text-slate-400">
                  New Features
                </div>
                <p className="mt-1 text-[13px] font-semibold text-[#1a1a2e] leading-snug">
                  Kiolyn POS v2.5 is here!
                </p>
                <div className="mt-3 w-8 h-8 rounded-full bg-[#018B8F] flex items-center justify-center">
                  <ArrowRight size={15} className="text-white" />
                </div>
              </motion.div>

              {/* Idea bubble */}
              <div className="absolute right-6 top-[-10px] w-14 h-14 rounded-full bg-white border border-slate-100 shadow-lg flex items-center justify-center">
                <Lightbulb size={22} className="text-[#018B8F]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Browse by Topic */}
      <section className="py-8 border-y border-slate-100 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-[#1a1a2e]">Browse by Topic</h2>
            <a
              href="#articles"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
            >
              View all topics <ArrowRight size={14} />
            </a>
          </div>
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {topics.map((t) => {
              const Icon = t.Icon;
              const active = activeTopic === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setActiveTopic(t.key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap border transition-all ${
                    active
                      ? "border-[#018B8F] bg-[#018B8F]/[0.07] text-[#018B8F]"
                      : "border-slate-200 text-slate-600 hover:border-[#018B8F]/50 hover:text-[#018B8F]"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-14 md:py-20 bg-gradient-to-b from-white to-[#f7fbfb]">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-xl font-bold text-[#1a1a2e]">
              Featured resources
            </h2>
            <a
              href="#articles"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
            >
              View all <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredResources.map((r) => {
              const Icon = r.Icon;
              return (
                <a
                  key={r.title}
                  href="#articles"
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-22px_rgba(15,23,42,0.18)] p-6 hover:shadow-[0_20px_44px_-22px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${r.iconBg} flex items-center justify-center mb-4`}
                  >
                    <Icon size={22} className={r.accent} strokeWidth={1.8} />
                  </div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-slate-400">
                    {r.tag}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#1a1a2e]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-slate-500 leading-relaxed">
                    {r.desc}
                  </p>
                  <span
                    className={`mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold ${r.accent} group-hover:gap-2.5 transition-all`}
                  >
                    {r.cta} <ArrowRight size={14} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section id="articles" className="py-14 md:py-20 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <h2 className="text-xl font-bold text-[#1a1a2e] mb-8">
            Latest Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredArticles.map((a) => (
              <ArticleCard key={a.title} article={a} />
            ))}
            {filteredArticles.length === 0 && (
              <p className="text-slate-500">No articles in this topic yet.</p>
            )}

            {/* Newsletter */}
            <div className="bg-[#f3faf9] rounded-2xl border border-slate-100 p-6 flex flex-col">
              <div className="w-11 h-11 rounded-full bg-[#018B8F]/10 flex items-center justify-center mb-4">
                <Send size={18} className="text-[#018B8F]" />
              </div>
              <h3 className="text-lg font-bold text-[#1a1a2e]">Stay inspired</h3>
              <p className="mt-2 text-[13px] text-slate-500 leading-relaxed">
                Get the latest tips, insights, and product updates straight to
                your inbox.
              </p>
              <form
                className="mt-5 space-y-3"
                onSubmit={(e) => e.preventDefault()}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#018B8F]"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a2e] text-white text-sm font-semibold hover:bg-[#018B8F] transition-colors"
                >
                  Subscribe
                </button>
              </form>
              <p className="mt-3 text-[11px] text-slate-400">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section className="py-14 md:py-20 bg-gradient-to-b from-[#f7fbfb] to-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[11px] font-semibold tracking-[0.16em] uppercase mb-3">
                Customer Stories
              </span>
              <h2 className="text-xl font-bold text-[#1a1a2e]">
                Loved by businesses like yours
              </h2>
            </div>
            <a
              href="#articles"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
            >
              View all stories <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {customerStories.map((s) => (
              <article
                key={s.name}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-22px_rgba(15,23,42,0.18)] overflow-hidden hover:shadow-[0_20px_44px_-22px_rgba(15,23,42,0.22)] transition-shadow flex flex-col"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-white/90 text-[#018B8F] backdrop-blur">
                    {s.metric}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <Quote size={22} className="text-[#018B8F]/30" />
                  <p className="mt-2 text-[14px] text-slate-700 leading-relaxed flex-1">
                    "{s.quote}"
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-0.5 mb-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          className="fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <div className="text-[13px] font-bold text-[#1a1a2e]">
                      {s.name}
                    </div>
                    <div className="text-[12px] text-slate-400">{s.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Walkthroughs + Product Updates */}
      <section className="py-14 md:py-20 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Video walkthroughs */}
            <div className="relative overflow-hidden rounded-[22px] bg-[#1a1a2e] p-8 md:p-10 flex flex-col justify-between">
              <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-[#018B8F]/30 blur-3xl" />
              <div className="relative">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/80 text-[11px] font-semibold tracking-[0.16em] uppercase mb-4">
                  Video & Tutorials
                </span>
                <h2
                  className="text-3xl md:text-4xl uppercase tracking-[0.01em] text-white"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Need product walkthroughs?
                </h2>
                <p className="mt-3 text-[14px] text-white/70 leading-relaxed max-w-md">
                  Step-by-step videos to help you master Kiolyn POS, from setup
                  to advanced features.
                </p>
              </div>
              <div className="relative mt-8 flex items-center gap-5">
                <a
                  href="#articles"
                  aria-label="Play Kiolyn tutorial video"
                  className="w-14 h-14 rounded-full bg-[#018B8F] flex items-center justify-center shrink-0 hover:scale-105 transition-transform shadow-lg shadow-[#018B8F]/30"
                >
                  <Play
                    size={22}
                    className="text-white fill-white ml-0.5"
                    aria-hidden
                  />
                </a>
                <a
                  href="#articles"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1a1a2e] text-sm font-semibold hover:bg-[#018B8F] hover:text-white transition-colors"
                >
                  Browse Tutorials <ArrowRight size={16} />
                </a>
              </div>
            </div>

            {/* Latest product updates */}
            <div className="rounded-[22px] border border-slate-200/80 shadow-[0_14px_44px_-24px_rgba(15,23,42,0.12)] p-8 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#1a1a2e]">
                  Latest product updates
                </h2>
                <a
                  href="#articles"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                >
                  View all <ArrowRight size={14} />
                </a>
              </div>
              <ul className="divide-y divide-slate-100">
                {productUpdates.map((u) => (
                  <li key={u.version}>
                    <a
                      href="#articles"
                      className="group flex items-start gap-4 py-4 hover:bg-slate-50/60 -mx-3 px-3 rounded-xl transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#018B8F]/10 flex items-center justify-center shrink-0">
                        <Sparkles size={18} className="text-[#018B8F]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[14px] font-bold text-[#1a1a2e] group-hover:text-[#018B8F] transition-colors">
                            {u.version}
                          </div>
                          <span className="text-[11px] text-slate-400 shrink-0">
                            {u.date}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] text-slate-500 leading-snug">
                          {u.desc}
                        </p>
                      </div>
                      <ArrowRight
                        size={16}
                        className="text-slate-300 group-hover:text-[#018B8F] mt-1 shrink-0 transition-colors"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-22px_rgba(15,23,42,0.18)] overflow-hidden hover:shadow-[0_20px_44px_-22px_rgba(15,23,42,0.22)] transition-shadow flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-44 object-cover group-hover:scale-[1.04] transition-transform duration-500"
        />
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide text-white ${article.topicColor}`}
        >
          {article.topicLabel}
        </span>
        <span className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-[10px] font-semibold bg-white/90 text-slate-600 backdrop-blur">
          {article.readTime}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-[16px] font-bold text-[#1a1a2e] leading-snug group-hover:text-[#018B8F] transition-colors">
          {article.title}
        </h3>
        <p className="mt-2 text-[13px] text-slate-500 leading-relaxed flex-1">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-2.5 pt-4 border-t border-slate-100">
          <div className="w-8 h-8 rounded-full bg-[#018B8F]/10 flex items-center justify-center text-[11px] font-bold text-[#018B8F]">
            K
          </div>
          <div className="leading-tight">
            <div className="text-[12px] font-semibold text-[#1a1a2e]">
              {article.author}
            </div>
            <div className="text-[11px] text-slate-400">{article.date}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
