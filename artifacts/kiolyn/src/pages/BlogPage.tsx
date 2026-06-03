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
  Quote,
  Star,
  Play,
  Sparkles,
  BookOpen,
  Search,
  Gift,
  BarChart3,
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

type Story = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

const customerStories: Story[] = [
  {
    quote:
      "Kiolyn helped us reduce order errors by 32% and serve more customers during peak hours.",
    name: "Sushi Kai",
    role: "Japanese Restaurant · 3 locations",
    image: blogOwnersTabletImg,
  },
  {
    quote:
      "We increased repeat sales by 18% with online ordering and built-in loyalty tools.",
    name: "Pepper & Co.",
    role: "Retail Store · 6 locations",
    image: blogPosCafeImg,
  },
  {
    quote:
      "Scheduling and no-shows dropped by 40% once our whole team moved onto Kiolyn.",
    name: "Glow Salon",
    role: "Beauty & Wellness · 2 locations",
    image: blogDashboardPhoneImg,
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
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const filteredArticles = articles.filter((a) => {
    const matchTopic = activeTopic === "all" || a.topic === activeTopic;
    const matchQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.topicLabel.toLowerCase().includes(q);
    return matchTopic && matchQuery;
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden bg-gradient-to-b from-[#f3faf9] to-white">
        <div className="absolute top-24 right-[6%] w-72 h-72 rounded-full bg-[#018B8F]/[0.06] blur-3xl" />
        <div className="relative w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.4fr] gap-10 lg:gap-12 items-center">
            {/* Left: copy + search */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[12px] font-semibold">
                <BookOpen size={14} /> Kiolyn Blog / Resource Hub
              </span>
              <h1
                className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.05] font-extrabold text-[#1a1a2e]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Practical POS insights{" "}
                <span className="text-[#018B8F]">
                  for restaurants, retail, and service businesses
                </span>
              </h1>
              <p className="mt-5 text-base text-slate-600 max-w-[520px] mx-auto lg:mx-0 leading-relaxed">
                Guides, customer stories, product updates, and operational advice
                on payments, staffing, online ordering, reporting, hardware, and
                growth.
              </p>

              {/* Search bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("articles")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-7 flex items-center gap-2 p-1.5 rounded-full border border-slate-200 bg-white shadow-[0_14px_40px_-26px_rgba(15,23,42,0.25)] max-w-[520px] mx-auto lg:mx-0"
              >
                <Search size={18} className="text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search articles, guides, updates…"
                  aria-label="Search articles"
                  className="flex-1 min-w-0 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none py-2"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#018B8F] text-white text-sm font-semibold hover:bg-[#017074] transition-colors shrink-0"
                >
                  Explore Articles <ArrowRight size={15} />
                </button>
              </form>

              {/* Video demos languages */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-2 text-[13px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1a1a2e]">
                  <span className="w-5 h-5 rounded-full bg-[#018B8F] flex items-center justify-center">
                    <Play size={9} className="text-white fill-white ml-0.5" />
                  </span>
                  Video demos:
                </span>
                <div className="flex items-center gap-3 text-slate-500">
                  {["日本語", "中文", "ไทย", "Tiếng Việt"].map((lang) => (
                    <a
                      key={lang}
                      href="#articles"
                      className="hover:text-[#018B8F] transition-colors"
                    >
                      {lang}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: featured guide + side cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr] gap-4"
            >
              {/* Featured guide card */}
              <a
                href="#articles"
                className="group relative rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] flex flex-col"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={blogHeroCardImg}
                    alt="Featured guide"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#018B8F] text-white text-[10px] font-bold uppercase tracking-wide">
                    Featured Guide
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#1a1a2e] leading-snug group-hover:text-[#018B8F] transition-colors">
                    Increase Table Turnover Without Adding Staff
                  </h3>
                  <p className="mt-2 text-[13px] text-slate-500 leading-relaxed flex-1">
                    Proven strategies to streamline service, speed up orders, and
                    delight more customers.
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[12px]">
                      <span className="px-2.5 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] font-semibold">
                        Business Growth
                      </span>
                      <span className="text-slate-400">7 min read</span>
                    </div>
                    <span className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-[#018B8F] group-hover:bg-[#018B8F] group-hover:text-white group-hover:border-[#018B8F] transition-colors">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </a>

              {/* Side cards */}
              <div className="flex flex-col gap-4">
                {/* Product update */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.25)] flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Product Update
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-[#018B8F]/10 flex items-center justify-center">
                      <Gift size={16} className="text-[#018B8F]" />
                    </span>
                  </div>
                  <h4 className="mt-3 text-[15px] font-bold text-[#1a1a2e] leading-snug">
                    Kiolyn POS v2.5 is here!
                  </h4>
                  <p className="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                    Performance, reporting, and usability updates you'll love.
                  </p>
                  <a
                    href="#articles"
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                  >
                    See what's new <ArrowRight size={14} />
                  </a>
                </div>

                {/* Industry insight */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.25)] flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Industry Insight
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-[#018B8F]/10 flex items-center justify-center">
                      <BarChart3 size={16} className="text-[#018B8F]" />
                    </span>
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-[#018B8F]">
                    23%
                  </div>
                  <p className="mt-1 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                    Average sales lift reported by multi-location businesses using
                    Kiolyn reporting.
                  </p>
                  <a
                    href="#articles"
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                  >
                    View the data <ArrowRight size={14} />
                  </a>
                </div>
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
              <p className="text-slate-500">
                {q ? "No articles match your search." : "No articles in this topic yet."}
              </p>
            )}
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
