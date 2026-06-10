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
} from "lucide-react";
import blogPosCafeImg from "@assets/blog/blog_pos_cafe.png";
import blogOwnersTabletImg from "@assets/blog/blog_owners_tablet.png";
import blogDashboardPhoneImg from "@assets/blog/blog_dashboard_phone.png";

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

type ArticleSection = { heading: string; paragraphs: string[] };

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
  intro?: string[];
  sections?: ArticleSection[];
};

const tenWaysContent: Pick<Article, "intro" | "sections"> = {
  intro: [
    "In today's increasingly competitive business environment, a modern POS system is no longer just a tool for processing payments. It has become an operational hub that helps businesses manage sales, streamline workflows, improve the customer experience, and make smarter decisions.",
    "With a modern POS solution like Kiolyn, businesses can save time, reduce errors, and build a strong foundation for long-term growth. Here are 10 ways a modern POS system can help grow your business.",
  ],
  sections: [
    {
      heading: "1. Speed Up the Checkout Process",
      paragraphs: [
        "Customers always expect a fast and convenient purchasing experience. A modern POS system helps process orders, apply promotions, split bills, print receipts, and accept payments in just a few simple steps.",
        "This is especially important for restaurants, cafés, retail stores, and businesses that experience high customer traffic during peak hours. When checkout is faster, your business can serve more customers and reduce waiting times.",
      ],
    },
    {
      heading: "2. Manage Revenue More Accurately",
      paragraphs: [
        "Instead of manually calculating revenue, a modern POS system automatically records every transaction in real time. Business owners can track sales by day, week, month, employee, branch, or individual product.",
        "With accurate data, you can easily identify best-selling products, peak business hours, and which campaigns are delivering the best results.",
      ],
    },
    {
      heading: "3. Control Inventory More Effectively",
      paragraphs: [
        "Inventory management is one of the key factors in maintaining profitability. A modern POS system can automatically update stock levels after every transaction, helping you know when to restock and when certain products have been sitting in inventory for too long.",
        "This helps businesses reduce losses, avoid unexpected stockouts, and lower unnecessary storage costs.",
      ],
    },
    {
      heading: "4. Improve the Customer Experience",
      paragraphs: [
        "A good POS system helps staff serve customers faster, more accurately, and more professionally. For restaurants, staff can send orders directly to the kitchen. For retail businesses, customers can pay flexibly using cash, cards, digital wallets, or contactless payment methods.",
        "A smooth purchasing experience makes customers more satisfied, encourages repeat visits, and increases the likelihood that they will recommend your brand to others.",
      ],
    },
    {
      heading: "5. Support Customer Loyalty Programs",
      paragraphs: [
        "A modern POS system can integrate loyalty programs, member discounts, promo codes, and customer purchase history. This allows businesses to create more personalized customer engagement campaigns.",
        "For example, you can send special offers to frequent customers, birthday promotions, or product recommendations based on purchase history. This is an effective way to increase customer retention and average order value.",
      ],
    },
    {
      heading: "6. Reduce Operational Errors",
      paragraphs: [
        "When orders and reports are handled manually, mistakes can easily happen. A modern POS system helps automate many steps, such as calculating totals, applying taxes, updating inventory, and recording sales.",
        "Reducing errors not only saves time but also protects your profit margins and creates a more professional impression for customers.",
      ],
    },
    {
      heading: "7. Manage Employees More Easily",
      paragraphs: [
        "A modern POS system allows business owners to track each employee's performance, including the number of orders processed, revenue generated, working hours, and system access permissions.",
        "As a result, you can assign tasks more effectively, evaluate performance more transparently, and reduce operational risks.",
      ],
    },
    {
      heading: "8. Support Multi-Location Expansion",
      paragraphs: [
        "As your business grows, managing multiple locations becomes more complex. A modern POS system allows you to monitor the operations of several branches from one centralized platform.",
        "You can view revenue by location, check inventory, sync menus or products, and compare performance across branches. This creates an important foundation for scaling your business sustainably.",
      ],
    },
    {
      heading: "9. Provide Smart Reports and Analytics",
      paragraphs: [
        "Data plays an essential role in helping businesses make better decisions. A modern POS system provides detailed reports on revenue, best-selling products, customer traffic, employee performance, and purchasing trends.",
        "Instead of relying on guesswork, you can use real data to adjust pricing strategies, optimize menus, plan inventory, and build more effective promotions.",
      ],
    },
    {
      heading: "10. Integrate Flexibly with Other Tools",
      paragraphs: [
        "A modern POS system can integrate with various tools such as accounting software, online payments, online order management, delivery platforms, CRM systems, or e-commerce platforms.",
        "This helps your business operate more smoothly, reduces manual data entry, and creates a centralized management ecosystem.",
      ],
    },
    {
      heading: "Conclusion",
      paragraphs: [
        "A modern POS system does more than help businesses sell faster. It also supports comprehensive management across revenue, inventory, employees, and customer experience. Investing in the right POS solution is an important step toward efficient and sustainable growth.",
        "With Kiolyn, businesses can optimize operations, improve service quality, and make smarter use of business data. Whether you are managing a small store, restaurant, café, or multi-location chain, a modern POS system can be a powerful tool to help your business grow stronger in today's competitive market.",
      ],
    },
  ],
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
    ...tenWaysContent,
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

const featuredArticle: Article = {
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
  ...tenWaysContent,
};

const whatsNewArticle: Article = {
  title: "Kiolyn POS v2.5 is here!",
  excerpt:
    "Performance, reporting, and usability updates you'll love — designed to help you run a faster, smoother business.",
  image: blogDashboardPhoneImg,
  topic: "product-updates",
  topicLabel: "Product Update",
  topicColor: "bg-purple-600",
  readTime: "3 min read",
  author: "Kiolyn Team",
  date: "Apr 29, 2024",
};

const viewDataArticle: Article = {
  title: "Why Multi-Location Businesses See a 23% Sales Lift",
  excerpt:
    "Average sales lift reported by multi-location businesses using Kiolyn reporting — here's what's driving the numbers.",
  image: blogOwnersTabletImg,
  topic: "industry-insights",
  topicLabel: "Industry Insight",
  topicColor: "bg-amber-500",
  readTime: "5 min read",
  author: "Kiolyn Team",
  date: "Apr 22, 2024",
};

export default function BlogPage() {
  const [activeTopic, setActiveTopic] = useState<TopicKey>("all");
  const [selected, setSelected] = useState<Article | null>(null);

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
                <BookOpen size={14} /> Kiolyn Blog / Resource Hub
              </span>
              <h1
                className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.05] font-extrabold text-[#1a1a2e]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                The Playbook for{" "}
                <span className="text-[#018B8F]">
                  Modern Business Operations
                </span>
              </h1>
              <p className="mt-5 text-base text-slate-600 max-w-[520px] mx-auto lg:mx-0 leading-relaxed">
                Learn how successful merchants improve service, simplify
                workflows, increase sales, and stay in control with Kiolyn.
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
                    src={blogPosCafeImg}
                    alt="10 Ways a Modern POS System Can Grow Your Business"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#018B8F] text-white text-[10px] font-bold uppercase tracking-wide">
                    POS Tips
                  </span>
                  <span className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-[10px] font-semibold bg-white/90 text-slate-600 backdrop-blur">
                    6 min read
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#1a1a2e] leading-snug group-hover:text-[#018B8F] transition-colors">
                    10 Ways a Modern POS System Can Grow Your Business
                  </h3>
                  <p className="mt-2 text-[13px] text-slate-500 leading-relaxed flex-1">
                    Discover how the right POS system can streamline operations,
                    improve customer experience, and boost your bottom line.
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
                      Product Update
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-[#018B8F]/10 flex items-center justify-center">
                      <Settings size={16} className="text-[#018B8F]" />
                    </span>
                  </div>
                  <h4 className="mt-3 text-[15px] font-bold text-[#1a1a2e] leading-snug">
                    Kiolyn POS v2.5 is here!
                  </h4>
                  <p className="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                    Performance, reporting, and usability updates you'll love.
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(whatsNewArticle);
                    }}
                    className="see-whats-new-link mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all cursor-pointer"
                  >
                    See what's new <ArrowRight size={14} />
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
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(viewDataArticle);
                    }}
                    className="view-data-link mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#018B8F] hover:gap-2 transition-all cursor-pointer"
                  >
                    View the data <ArrowRight size={14} />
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
              <ArticleCard
                key={a.title}
                article={a}
                onOpen={() => setSelected(a)}
              />
            ))}
            {filteredArticles.length === 0 && (
              <p className="text-slate-500">
                No articles in this topic yet.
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
                  style={{ fontFamily: "var(--app-font-serif)" }}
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

  const keyPoints = [
    "Faster service and shorter wait times during peak hours.",
    "Real-time insight into sales, inventory, and staff performance.",
    "Fewer order errors thanks to a streamlined, connected workflow.",
    "A better experience that keeps customers coming back.",
  ];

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
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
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

                {article.sections ? (
                  <>
                    {article.intro?.map((p) => (
                      <p
                        key={p}
                        className="mt-6 text-[17px] md:text-[18px] leading-[1.9] text-slate-600"
                      >
                        {p}
                      </p>
                    ))}
                    {article.sections.map((section) => (
                      <div key={section.heading}>
                        <h3 className="mt-12 text-2xl md:text-[30px] font-bold text-[#1a1a2e]">
                          {section.heading}
                        </h3>
                        {section.paragraphs.map((p) => (
                          <p
                            key={p}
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
                      For growing businesses, the point of sale is more than a
                      checkout — it's the operational core that ties together
                      payments, inventory, staff, and customer relationships.
                      When every part of the business speaks the same language,
                      owners spend less time firefighting and more time growing.
                    </p>

                    <h3 className="mt-12 text-2xl md:text-[30px] font-bold text-[#1a1a2e]">
                      What this means for your business
                    </h3>
                    <p className="mt-4 text-[17px] md:text-[18px] leading-[1.9] text-slate-600">
                      Modern teams expect tools that are fast, reliable, and
                      intuitive. Kiolyn is built around that expectation, so your
                      staff can focus on customers instead of fighting the
                      system.
                    </p>

                    <ul className="mt-7 space-y-4">
                      {keyPoints.map((point) => (
                        <li key={point} className="flex items-start gap-3">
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
                      The businesses that win aren't always the biggest —
                      they're the ones that run the smartest. With the right
                      foundation in place, you can scale confidently, keep
                      margins healthy, and deliver an experience customers
                      remember.
                    </p>
                  </>
                )}

                {/* CTA */}
                <div className="mt-9 rounded-2xl bg-gradient-to-br from-[#eef9f8] to-white border border-[#018B8F]/15 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="text-[15px] font-bold text-[#1a1a2e]">
                      Ready to see Kiolyn in action?
                    </div>
                    <p className="mt-1 text-[13px] text-slate-500">
                      Book a quick demo and we'll tailor it to your business.
                    </p>
                  </div>
                  <a
                    href="/#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#018B8F] text-white text-sm font-semibold hover:bg-[#017175] transition-colors shrink-0"
                  >
                    Get a demo <ArrowRight size={16} />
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
