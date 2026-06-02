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
