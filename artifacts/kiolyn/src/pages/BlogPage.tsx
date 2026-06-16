import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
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
  Settings,
  BarChart3,
  X,
  Clock,
  Calendar,
  CheckCircle2,
  Utensils,
  Coffee,
  ShoppingBag,
  Briefcase,
  Building2,
  Scissors,
  Calculator,
  Cpu,
  Scale,
  ClipboardCheck,
  FileText,
  Download,
  Headphones,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import blogPosCafeImg from "@assets/blog/blog_pos_cafe.png";
import blogOwnersTabletImg from "@assets/blog/blog_owners_tablet.png";
import blogDashboardPhoneImg from "@assets/blog/blog_dashboard_phone.png";
import supportAgentImg from "@assets/faq_support_agent.png";

type TopicKey =
  | "all"
  | "pos-tips"
  | "business-growth"
  | "product-updates"
  | "industry-insights"
  | "success-stories";

const TOPIC_ORDER: TopicKey[] = [
  "all",
  "pos-tips",
  "business-growth",
  "product-updates",
  "industry-insights",
  "success-stories",
];

const TOPIC_ICONS: Record<TopicKey, typeof LayoutGrid> = {
  all: LayoutGrid,
  "pos-tips": Monitor,
  "business-growth": TrendingUp,
  "product-updates": Package,
  "industry-insights": PieChart,
  "success-stories": Users,
};

type ArticleSection = { heading: string; paragraphs: string[] };

type Article = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  topic: TopicKey;
  topicLabel: string;
  topicColor: string;
  readTime: string;
  author: string;
  date: string;
  fullContent?: boolean;
};

type RawArticle = {
  id: string;
  image: string;
  topic: TopicKey;
  topicColor: string;
  author: string;
  date: string;
  fullContent?: boolean;
};

const ARTICLE_CONFIG: RawArticle[] = [
  {
    id: "tenWays",
    image: blogPosCafeImg,
    topic: "pos-tips",
    topicColor: "bg-[#018B8F]",
    author: "Kiolyn Team",
    date: "May 12, 2024",
    fullContent: true,
  },
  {
    id: "retailCheckout",
    image: blogOwnersTabletImg,
    topic: "business-growth",
    topicColor: "bg-emerald-600",
    author: "Kiolyn Team",
    date: "Apr 28, 2024",
  },
  {
    id: "springUpdate",
    image: blogDashboardPhoneImg,
    topic: "product-updates",
    topicColor: "bg-purple-600",
    author: "Kiolyn Team",
    date: "Apr 16, 2024",
  },
  {
    id: "remoteMonitor",
    image: blogDashboardPhoneImg,
    topic: "industry-insights",
    topicColor: "bg-amber-500",
    author: "Kiolyn Team",
    date: "Apr 8, 2024",
  },
  {
    id: "hardwareChecklist",
    image: blogPosCafeImg,
    topic: "pos-tips",
    topicColor: "bg-[#018B8F]",
    author: "Kiolyn Team",
    date: "Mar 30, 2024",
  },
  {
    id: "sushiKai",
    image: blogOwnersTabletImg,
    topic: "success-stories",
    topicColor: "bg-rose-500",
    author: "Kiolyn Team",
    date: "Mar 18, 2024",
  },
];

const WHATS_NEW_CONFIG: RawArticle = {
  id: "whatsNew",
  image: blogDashboardPhoneImg,
  topic: "product-updates",
  topicColor: "bg-purple-600",
  author: "Kiolyn Team",
  date: "Apr 29, 2024",
};

const VIEW_DATA_CONFIG: RawArticle = {
  id: "viewData",
  image: blogOwnersTabletImg,
  topic: "industry-insights",
  topicColor: "bg-amber-500",
  author: "Kiolyn Team",
  date: "Apr 22, 2024",
  fullContent: true,
};

const STORY_CONFIG: { id: string; name: string; image: string }[] = [
  { id: "sushiKai", name: "Sushi Kai", image: blogOwnersTabletImg },
  { id: "pepperCo", name: "Pepper & Co.", image: blogPosCafeImg },
  { id: "glowSalon", name: "Glow Salon", image: blogDashboardPhoneImg },
];

const UPDATE_CONFIG: { date: string }[] = [
  { date: "Apr 29, 2024" },
  { date: "Apr 20, 2024" },
  { date: "Apr 10, 2024" },
];

const BUSINESS_TYPES: { id: string; Icon: typeof Utensils }[] = [
  { id: "restaurants", Icon: Utensils },
  { id: "cafes", Icon: Coffee },
  { id: "retail", Icon: ShoppingBag },
  { id: "service", Icon: Briefcase },
  { id: "multiLocation", Icon: Building2 },
  { id: "beauty", Icon: Scissors },
];

const TIMELINE_CONFIG: { version: string; date: string }[] = [
  { version: "v2.3", date: "Jan 12, 2024" },
  { version: "v2.4", date: "Feb 20, 2024" },
  { version: "v2.5", date: "Mar 30, 2024" },
  { version: "v2.6", date: "Apr 29, 2024" },
];

const TOOLS_CONFIG: { Icon: typeof Calculator }[] = [
  { Icon: Calculator },
  { Icon: Cpu },
  { Icon: Scale },
  { Icon: ClipboardCheck },
];

const DOWNLOAD_CONFIG: { type: string }[] = [
  { type: "PDF" },
  { type: "PDF" },
  { type: "XLS" },
  { type: "PDF" },
  { type: "PDF" },
];

export default function BlogPage() {
  const { t } = useI18n();
  const [activeTopic, setActiveTopic] = useState<TopicKey>("all");
  const [selected, setSelected] = useState<Article | null>(null);

  const buildArticle = (cfg: RawArticle): Article => ({
    id: cfg.id,
    image: cfg.image,
    topic: cfg.topic,
    topicColor: cfg.topicColor,
    author: cfg.author,
    date: cfg.date,
    fullContent: cfg.fullContent,
    title: t(`blog.articles.${cfg.id}.title`),
    excerpt: t(`blog.articles.${cfg.id}.excerpt`),
    topicLabel: t(`blog.articles.${cfg.id}.topicLabel`),
    readTime: t(`blog.articles.${cfg.id}.readTime`),
  });

  const articles = ARTICLE_CONFIG.map(buildArticle);
  const featuredArticle = articles[0];
  const whatsNewArticle = buildArticle(WHATS_NEW_CONFIG);
  const viewDataArticle = buildArticle(VIEW_DATA_CONFIG);

  const filteredArticles = articles.filter(
    (a) => activeTopic === "all" || a.topic === activeTopic,
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden bg-gradient-to-br from-[#eef9f8] via-[#f5fbfa] to-white">
        {/* Dotted grid texture */}
        <div
          className="absolute inset-0 opacity-[0.5] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(1,139,143,0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black 35%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black 35%, transparent 75%)",
          }}
        />
        {/* Color accents */}
        <div className="absolute -top-10 right-[4%] w-80 h-80 rounded-full bg-[#018B8F]/[0.12] blur-3xl" />
        <div className="absolute top-1/2 -left-16 w-72 h-72 rounded-full bg-[#018B8F]/[0.08] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-amber-300/20 blur-3xl" />
        {/* Bottom hairline */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#018B8F]/30 to-transparent" />
        <div className="relative w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.4fr] gap-10 lg:gap-12 items-center">
            {/* Left: copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[12px] font-semibold">
                <BookOpen size={14} /> {t("blog.hero.badge")}
              </span>
              <h1
                className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.05] font-extrabold text-[#1a1a2e]"
                style={{ fontFamily: "var(--app-font-display)" }}
              >
                {t("blog.hero.titlePrefix")}
                <span className="text-[#018B8F]">
                  {t("blog.hero.titleHighlight")}
                </span>
              </h1>
              <p className="mt-5 text-base text-slate-600 max-w-[520px] mx-auto lg:mx-0 leading-relaxed">
                {t("blog.hero.subtitle")}
              </p>

            </motion.div>

            {/* Right: featured guide + side cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr] gap-4"
            >
              {/* Featured guide card */}
              <button
                type="button"
                onClick={() => setSelected(featuredArticle)}
                className="featured-article-card group relative rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] flex flex-col text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#018B8F]/50"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#018B8F] text-white text-[10px] font-bold uppercase tracking-wide">
                    {featuredArticle.topicLabel}
                  </span>
                  <span className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-[10px] font-semibold bg-white/90 text-slate-600 backdrop-blur">
                    {featuredArticle.readTime}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#1a1a2e] leading-snug group-hover:text-[#018B8F] transition-colors">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-slate-500 leading-relaxed flex-1">
                    {featuredArticle.excerpt}
                  </p>
                </div>
              </button>

              {/* Side cards */}
              <div className="flex flex-col gap-4">
                {/* Product update */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(whatsNewArticle)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(whatsNewArticle);
                    }
                  }}
                  className="side-insight-card cursor-pointer rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.25)] flex flex-col hover:shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#018B8F]/50">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {t("blog.sideCards.productUpdate")}
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-[#018B8F]/10 flex items-center justify-center">
                      <Settings size={16} className="text-[#018B8F]" />
                    </span>
                  </div>
                  <h4 className="mt-3 text-[15px] font-bold text-[#1a1a2e] leading-snug">
                    {t("blog.sideCards.whatsNewTitle")}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                    {t("blog.sideCards.whatsNewDesc")}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(whatsNewArticle);
                    }}
                    className="see-whats-new-link mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all cursor-pointer"
                  >
                    {t("blog.sideCards.seeWhatsNew")} <ArrowRight size={14} />
                  </button>
                </div>

                {/* Industry insight */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(viewDataArticle)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(viewDataArticle);
                    }
                  }}
                  className="side-insight-card cursor-pointer rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.25)] flex flex-col hover:shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#018B8F]/50">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {t("blog.sideCards.industryInsight")}
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-[#018B8F]/10 flex items-center justify-center">
                      <BarChart3 size={16} className="text-[#018B8F]" />
                    </span>
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-[#018B8F]">
                    23%
                  </div>
                  <p className="mt-1 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                    {t("blog.sideCards.salesLiftDesc")}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(viewDataArticle);
                    }}
                    className="view-data-link mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all cursor-pointer"
                  >
                    {t("blog.sideCards.viewData")} <ArrowRight size={14} />
                  </button>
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
            <h2 className="text-lg font-bold text-[#1a1a2e]">{t("blog.browse.heading")}</h2>
          </div>
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {TOPIC_ORDER.map((key) => {
              const Icon = TOPIC_ICONS[key];
              const active = activeTopic === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTopic(key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap border transition-all ${
                    active
                      ? "border-[#018B8F] bg-[#018B8F]/[0.07] text-[#018B8F]"
                      : "border-slate-200 text-slate-600 hover:border-[#018B8F]/50 hover:text-[#018B8F]"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  {t(`blog.topics.${key}`)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Browse by Business Type */}
      <section className="py-8 border-b border-slate-100 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="flex items-end justify-between mb-5 gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#1a1a2e]">
                {t("blog.businessTypes.heading")}
              </h2>
              <p className="mt-1 text-[13px] text-slate-500">
                {t("blog.businessTypes.subtitle")}
              </p>
            </div>
            <a
              href="#articles"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all whitespace-nowrap"
            >
              {t("blog.businessTypes.viewAll")} <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {BUSINESS_TYPES.map(({ id, Icon }) => (
              <a
                key={id}
                href="#articles"
                className="group flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border border-slate-200 hover:border-[#018B8F]/50 hover:bg-[#018B8F]/[0.03] transition-all"
              >
                <span className="w-9 h-9 rounded-xl bg-[#018B8F]/10 flex items-center justify-center shrink-0 group-hover:bg-[#018B8F]/15 transition-colors">
                  <Icon size={17} className="text-[#018B8F]" strokeWidth={1.9} />
                </span>
                <span className="text-[13px] font-semibold text-[#1a1a2e] leading-tight">
                  {t(`blog.businessTypes.items.${id}`)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section id="articles" className="py-14 md:py-20 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <h2 className="text-xl font-bold text-[#1a1a2e] mb-8">
            {t("blog.latest.heading")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredArticles.map((a) => (
              <ArticleCard
                key={a.id}
                article={a}
                onOpen={() => setSelected(a)}
              />
            ))}
            {filteredArticles.length === 0 && (
              <p className="text-slate-500">
                {t("blog.latest.empty")}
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
                {t("blog.stories.badge")}
              </span>
              <h2 className="text-xl font-bold text-[#1a1a2e]">
                {t("blog.stories.heading")}
              </h2>
            </div>
            <a
              href="#articles"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
            >
              {t("blog.stories.viewAll")} <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STORY_CONFIG.map((s) => (
              <article
                key={s.id}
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
                    "{t(`blog.stories.items.${s.id}.quote`)}"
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
                    <div className="text-[12px] text-slate-400">{t(`blog.stories.items.${s.id}.role`)}</div>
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
                  {t("blog.walkthroughs.badge")}
                </span>
                <h2
                  className="text-3xl md:text-4xl uppercase tracking-[0.01em] text-white"
                  style={{ fontFamily: "var(--app-font-serif)" }}
                >
                  {t("blog.walkthroughs.heading")}
                </h2>
                <p className="mt-3 text-[14px] text-white/70 leading-relaxed max-w-md">
                  {t("blog.walkthroughs.desc")}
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
                  {t("blog.walkthroughs.browse")} <ArrowRight size={16} />
                </a>
              </div>
            </div>

            {/* Latest product updates */}
            <div className="rounded-[22px] border border-slate-200/80 shadow-[0_14px_44px_-24px_rgba(15,23,42,0.12)] p-8 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#1a1a2e]">
                  {t("blog.updates.heading")}
                </h2>
                <a
                  href="#articles"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                >
                  {t("blog.updates.viewAll")} <ArrowRight size={14} />
                </a>
              </div>
              <ul className="divide-y divide-slate-100">
                {UPDATE_CONFIG.map((u, i) => (
                  <li key={i}>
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
                            {t(`blog.updates.items.${i}.version`)}
                          </div>
                          <span className="text-[11px] text-slate-400 shrink-0">
                            {u.date}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] text-slate-500 leading-snug">
                          {t(`blog.updates.items.${i}.desc`)}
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

      {/* Product Updates Timeline */}
      <section className="py-14 md:py-20 bg-gradient-to-b from-white to-[#f7fbfb]">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="flex items-end justify-between mb-10 gap-4">
            <h2 className="text-xl font-bold text-[#1a1a2e]">
              {t("blog.timeline.heading")}
            </h2>
            <a
              href="#articles"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all whitespace-nowrap"
            >
              {t("blog.timeline.viewAll")} <ArrowRight size={14} />
            </a>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-2 left-0 right-0 h-px bg-gradient-to-r from-[#018B8F]/20 via-[#018B8F]/40 to-[#018B8F]/20" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {TIMELINE_CONFIG.map((u, i) => (
                <div key={u.version} className="relative">
                  <div className="hidden lg:block absolute top-0 left-0 w-4 h-4 rounded-full bg-white border-[3px] border-[#018B8F] shadow-[0_0_0_4px_rgba(1,139,143,0.08)]" />
                  <div className="lg:pt-9">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      {u.date}
                    </div>
                    <div className="mt-2 inline-flex items-center px-2.5 py-1 rounded-full bg-[#018B8F]/10 text-[#018B8F] text-[12px] font-bold">
                      {u.version}
                    </div>
                    <h3 className="mt-3 text-[15px] font-bold text-[#1a1a2e]">
                      {t(`blog.timeline.items.${i}.title`)}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">
                      {t(`blog.timeline.items.${i}.desc`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Tools + Downloads */}
      <section className="py-14 md:py-20 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
            {/* Helpful Tools */}
            <div className="rounded-[22px] border border-slate-200/80 shadow-[0_14px_44px_-24px_rgba(15,23,42,0.12)] p-7 md:p-9">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#1a1a2e]">
                  {t("blog.tools.heading")}
                </h2>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                >
                  {t("blog.tools.viewAll")} <ArrowRight size={14} />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOOLS_CONFIG.map(({ Icon }, i) => (
                  <div
                    key={i}
                    className="group rounded-2xl border border-slate-200 p-5 hover:border-[#018B8F]/50 hover:shadow-[0_16px_40px_-26px_rgba(1,139,143,0.5)] transition-all flex flex-col"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#018B8F]/10 flex items-center justify-center mb-3">
                      <Icon size={20} className="text-[#018B8F]" strokeWidth={1.9} />
                    </span>
                    <h3 className="text-[14px] font-bold text-[#1a1a2e]">
                      {t(`blog.tools.items.${i}.name`)}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                      {t(`blog.tools.items.${i}.desc`)}
                    </p>
                    <a
                      href="/#contact"
                      className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                    >
                      {t(`blog.tools.items.${i}.cta`)} <ArrowRight size={14} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Downloads */}
            <div className="rounded-[22px] border border-slate-200/80 shadow-[0_14px_44px_-24px_rgba(15,23,42,0.12)] p-7 md:p-9">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#1a1a2e]">
                  {t("blog.downloads.heading")}
                </h2>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all"
                >
                  {t("blog.downloads.viewAll")} <ArrowRight size={14} />
                </a>
              </div>
              <ul className="divide-y divide-slate-100">
                {DOWNLOAD_CONFIG.map((d, i) => (
                  <li key={i}>
                    <a
                      href="/#contact"
                      className="group flex items-center gap-4 py-3.5 hover:bg-slate-50/60 -mx-3 px-3 rounded-xl transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#018B8F]/10 flex items-center justify-center shrink-0">
                        <FileText size={18} className="text-[#018B8F]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13.5px] font-bold text-[#1a1a2e] group-hover:text-[#018B8F] transition-colors">
                          {t(`blog.downloads.items.${i}.name`)}
                        </div>
                        <p className="mt-0.5 text-[12px] text-slate-500 leading-snug">
                          {t(`blog.downloads.items.${i}.desc`)}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 border border-slate-200 rounded px-1.5 py-0.5 shrink-0">
                        {d.type}
                      </span>
                      <Download
                        size={15}
                        className="text-slate-300 group-hover:text-[#018B8F] shrink-0 transition-colors"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Help CTA */}
      <section className="pb-16 md:pb-24 bg-white">
        <div className="w-full px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-12 xl:pr-16">
          <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#eef9f8] via-[#f5fbfa] to-white border border-[#018B8F]/15 px-8 md:px-12 py-10 md:py-12">
            <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-[#018B8F]/10 blur-3xl" />
            <div className="relative grid grid-cols-1 md:grid-cols-[1.4fr_auto] gap-8 items-center">
              <div>
                <h2
                  className="text-2xl md:text-3xl font-extrabold text-[#1a1a2e]"
                  style={{ fontFamily: "var(--app-font-display)" }}
                >
                  {t("blog.help.heading")}
                </h2>
                <p className="mt-2 text-[15px] text-slate-600 max-w-md">
                  {t("blog.help.desc")}
                </p>
                <a
                  href="/#contact"
                  className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#018B8F] text-white text-sm font-semibold hover:bg-[#017175] transition-colors"
                >
                  <Headphones size={17} /> {t("blog.help.cta")}
                </a>
              </div>
              <div className="hidden md:flex justify-end">
                <img
                  src={supportAgentImg}
                  alt=""
                  className="w-44 h-44 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ArticleModal
        article={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

function ArticleModal({
  article,
  onClose,
}: {
  article: Article | null;
  onClose: () => void;
}) {
  const { t, tList, tRaw } = useI18n();
  useEffect(() => {
    if (!article) return;
    const trigger = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove("modal-open");
      trigger?.focus?.();
    };
  }, [article, onClose]);

  const intro = article?.fullContent
    ? tRaw<string[]>(`blog.modal.${article.id}.intro`) ?? []
    : [];
  const sections = article?.fullContent
    ? tRaw<ArticleSection[]>(`blog.modal.${article.id}.sections`) ?? []
    : [];
  const keyPoints = tList("blog.modal.genericBody.keyPoints");

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-2.5 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#0b1220]/55 backdrop-blur-md"
            onClick={onClose}
            aria-hidden
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={article.title}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="article-modal relative w-[calc(100vw-20px)] md:w-[88vw] max-w-[1600px] max-h-[90vh] bg-white rounded-2xl md:rounded-3xl shadow-[0_40px_120px_-30px_rgba(15,23,42,0.6)] overflow-hidden flex flex-col"
          >
            {/* Close */}
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close article"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-[#1a1a2e] hover:bg-white transition-colors shadow-sm"
            >
              <X size={18} />
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto">
              {/* Cover */}
              <div className="relative h-[240px] md:h-[320px] lg:h-[460px] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="article-modal-image w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <span
                  className={`absolute top-5 left-6 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide text-white ${article.topicColor}`}
                >
                  {article.topicLabel}
                </span>
              </div>

              {/* Body */}
              <div className="article-modal-content max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16 py-10 md:py-14">
                <h2
                  className="text-3xl md:text-5xl lg:text-[48px] leading-[1.08] font-extrabold text-[#1a1a2e]"
                  style={{ fontFamily: "var(--app-font-display)" }}
                >
                  {article.title}
                </h2>

                {/* Meta */}
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-slate-500 pb-7 border-b border-slate-100">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#018B8F]/10 flex items-center justify-center text-[11px] font-bold text-[#018B8F]">
                      K
                    </span>
                    <span className="font-semibold text-[#1a1a2e]">
                      {article.author}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} /> {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} /> {article.readTime}
                  </span>
                </div>

                {/* Lead */}
                <p className="mt-8 text-[20px] md:text-[22px] leading-[1.8] text-slate-700 font-medium">
                  {article.excerpt}
                </p>

                {article.fullContent ? (
                  <>
                    {intro.map((p, i) => (
                      <p
                        key={i}
                        className="mt-6 text-[17px] md:text-[18px] leading-[1.9] text-slate-600"
                      >
                        {p}
                      </p>
                    ))}
                    {sections.map((section, si) => (
                      <div key={si}>
                        <h3 className="mt-12 text-2xl md:text-[30px] font-bold text-[#1a1a2e]">
                          {section.heading}
                        </h3>
                        {section.paragraphs.map((p, pi) => (
                          <p
                            key={pi}
                            className="mt-4 text-[17px] md:text-[18px] leading-[1.9] text-slate-600"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    <p className="mt-6 text-[17px] md:text-[18px] leading-[1.9] text-slate-600">
                      {t("blog.modal.genericBody.p1")}
                    </p>

                    <h3 className="mt-12 text-2xl md:text-[30px] font-bold text-[#1a1a2e]">
                      {t("blog.modal.genericBody.heading")}
                    </h3>
                    <p className="mt-4 text-[17px] md:text-[18px] leading-[1.9] text-slate-600">
                      {t("blog.modal.genericBody.p2")}
                    </p>

                    <ul className="mt-7 space-y-4">
                      {keyPoints.map((point, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2
                            size={22}
                            className="text-[#018B8F] mt-1 shrink-0"
                          />
                          <span className="text-[17px] md:text-[18px] leading-[1.8] text-slate-700">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-9 text-[17px] md:text-[18px] leading-[1.9] text-slate-600">
                      {t("blog.modal.genericBody.closing")}
                    </p>
                  </>
                )}

                {/* CTA */}
                <div className="mt-9 rounded-2xl bg-gradient-to-br from-[#eef9f8] to-white border border-[#018B8F]/15 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="text-[15px] font-bold text-[#1a1a2e]">
                      {t("blog.modal.cta.title")}
                    </div>
                    <p className="mt-1 text-[13px] text-slate-500">
                      {t("blog.modal.cta.desc")}
                    </p>
                  </div>
                  <a
                    href="/#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#018B8F] text-white text-sm font-semibold hover:bg-[#017175] transition-colors shrink-0"
                  >
                    {t("blog.modal.cta.button")} <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ArticleCard({
  article,
  onOpen,
}: {
  article: Article;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="latest-article-card cursor-pointer group bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-22px_rgba(15,23,42,0.18)] overflow-hidden hover:shadow-[0_20px_44px_-22px_rgba(15,23,42,0.22)] transition-shadow flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#018B8F]/50">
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
