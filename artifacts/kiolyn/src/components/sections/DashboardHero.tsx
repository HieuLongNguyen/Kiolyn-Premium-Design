import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  ChevronDown,
  CreditCard,
  Banknote,
  Smartphone,
  Wifi,
  CheckCircle2,
  Clock,
  Utensils,
  ShoppingBag,
  Sparkles,
  Briefcase,
} from "lucide-react";

type IndustryKey = "food" | "retail" | "beauty" | "services";

interface IndustryData {
  label: string;
  icon: React.ReactNode;
  metrics: { label: string; value: string; change: string; up: boolean }[];
  chart: { name: string; revenue: number; orders: number }[];
  activity: { text: string; time: string }[];
  payments: { method: string; percent: number; icon: React.ReactNode }[];
  status: { label: string; ok: boolean }[];
}

const industryData: Record<IndustryKey, IndustryData> = {
  food: {
    label: "Food & Beverage",
    icon: <Utensils size={16} />,
    metrics: [
      { label: "Revenue", value: "$48,290", change: "+12.5%", up: true },
      { label: "Orders", value: "1,847", change: "+8.3%", up: true },
      { label: "Customers", value: "923", change: "+15.2%", up: true },
      { label: "Avg. Ticket", value: "$26.15", change: "+3.1%", up: true },
    ],
    chart: [
      { name: "Mon", revenue: 4200, orders: 165 },
      { name: "Tue", revenue: 5800, orders: 210 },
      { name: "Wed", revenue: 6100, orders: 245 },
      { name: "Thu", revenue: 7400, orders: 290 },
      { name: "Fri", revenue: 9200, orders: 380 },
      { name: "Sat", revenue: 11500, orders: 450 },
      { name: "Sun", revenue: 8900, orders: 340 },
    ],
    activity: [
      { text: "Table 12 — Order #4821 completed", time: "2m ago" },
      { text: "New reservation — Party of 6", time: "5m ago" },
      { text: "Kitchen alert — Low stock: Salmon", time: "8m ago" },
      { text: "Delivery order #4819 dispatched", time: "12m ago" },
    ],
    payments: [
      { method: "Card", percent: 62, icon: <CreditCard size={14} /> },
      { method: "Cash", percent: 18, icon: <Banknote size={14} /> },
      { method: "Mobile", percent: 15, icon: <Smartphone size={14} /> },
      { method: "Online", percent: 5, icon: <Wifi size={14} /> },
    ],
    status: [
      { label: "POS Terminal", ok: true },
      { label: "Kitchen Display", ok: true },
      { label: "Online Orders", ok: true },
      { label: "Printer", ok: false },
    ],
  },
  retail: {
    label: "Retail",
    icon: <ShoppingBag size={16} />,
    metrics: [
      { label: "Revenue", value: "$72,140", change: "+9.8%", up: true },
      { label: "Transactions", value: "3,215", change: "+5.6%", up: true },
      { label: "Customers", value: "2,108", change: "+11.4%", up: true },
      { label: "Avg. Basket", value: "$22.44", change: "-1.2%", up: false },
    ],
    chart: [
      { name: "Mon", revenue: 8200, orders: 380 },
      { name: "Tue", revenue: 7600, orders: 350 },
      { name: "Wed", revenue: 9100, orders: 420 },
      { name: "Thu", revenue: 10400, orders: 485 },
      { name: "Fri", revenue: 12800, orders: 590 },
      { name: "Sat", revenue: 15200, orders: 710 },
      { name: "Sun", revenue: 9800, orders: 450 },
    ],
    activity: [
      { text: "Checkout #3 — Sale $89.50 completed", time: "1m ago" },
      { text: "Inventory sync — 12 items updated", time: "4m ago" },
      { text: "Return processed — Order #3198", time: "7m ago" },
      { text: "New loyalty signup — Member #2109", time: "10m ago" },
    ],
    payments: [
      { method: "Card", percent: 71, icon: <CreditCard size={14} /> },
      { method: "Cash", percent: 12, icon: <Banknote size={14} /> },
      { method: "Mobile", percent: 14, icon: <Smartphone size={14} /> },
      { method: "Online", percent: 3, icon: <Wifi size={14} /> },
    ],
    status: [
      { label: "POS Terminal", ok: true },
      { label: "Barcode Scanner", ok: true },
      { label: "E-commerce Sync", ok: true },
      { label: "Label Printer", ok: true },
    ],
  },
  beauty: {
    label: "Beauty & Wellness",
    icon: <Sparkles size={16} />,
    metrics: [
      { label: "Revenue", value: "$31,580", change: "+18.2%", up: true },
      { label: "Appointments", value: "648", change: "+14.7%", up: true },
      { label: "Clients", value: "412", change: "+22.1%", up: true },
      { label: "Avg. Service", value: "$48.73", change: "+6.5%", up: true },
    ],
    chart: [
      { name: "Mon", revenue: 3200, orders: 62 },
      { name: "Tue", revenue: 4100, orders: 78 },
      { name: "Wed", revenue: 4800, orders: 92 },
      { name: "Thu", revenue: 5200, orders: 105 },
      { name: "Fri", revenue: 6400, orders: 128 },
      { name: "Sat", revenue: 7800, orders: 152 },
      { name: "Sun", revenue: 2600, orders: 48 },
    ],
    activity: [
      { text: "Booking confirmed — Lash Extension", time: "1m ago" },
      { text: "Walk-in check-in — Nail Art service", time: "3m ago" },
      { text: "Product sold — Keratin Treatment Kit", time: "6m ago" },
      { text: "Review received — 5 stars ★★★★★", time: "9m ago" },
    ],
    payments: [
      { method: "Card", percent: 58, icon: <CreditCard size={14} /> },
      { method: "Cash", percent: 22, icon: <Banknote size={14} /> },
      { method: "Mobile", percent: 12, icon: <Smartphone size={14} /> },
      { method: "Online", percent: 8, icon: <Wifi size={14} /> },
    ],
    status: [
      { label: "POS Terminal", ok: true },
      { label: "Booking System", ok: true },
      { label: "Loyalty Program", ok: true },
      { label: "SMS Reminders", ok: true },
    ],
  },
  services: {
    label: "Services",
    icon: <Briefcase size={16} />,
    metrics: [
      { label: "Revenue", value: "$56,820", change: "+7.4%", up: true },
      { label: "Jobs", value: "394", change: "+10.1%", up: true },
      { label: "Clients", value: "187", change: "+5.8%", up: true },
      { label: "Avg. Invoice", value: "$144.21", change: "+4.2%", up: true },
    ],
    chart: [
      { name: "Mon", revenue: 7200, orders: 52 },
      { name: "Tue", revenue: 8400, orders: 58 },
      { name: "Wed", revenue: 9100, orders: 64 },
      { name: "Thu", revenue: 8800, orders: 60 },
      { name: "Fri", revenue: 10200, orders: 72 },
      { name: "Sat", revenue: 6800, orders: 45 },
      { name: "Sun", revenue: 3200, orders: 22 },
    ],
    activity: [
      { text: "Invoice #1042 paid — $320.00", time: "2m ago" },
      { text: "New project estimate sent — Client #187", time: "5m ago" },
      { text: "Appointment scheduled — Consultation", time: "8m ago" },
      { text: "Contract signed — Service agreement", time: "14m ago" },
    ],
    payments: [
      { method: "Card", percent: 45, icon: <CreditCard size={14} /> },
      { method: "Cash", percent: 10, icon: <Banknote size={14} /> },
      { method: "Mobile", percent: 8, icon: <Smartphone size={14} /> },
      { method: "Online", percent: 37, icon: <Wifi size={14} /> },
    ],
    status: [
      { label: "POS Terminal", ok: true },
      { label: "Invoicing", ok: true },
      { label: "Scheduling", ok: true },
      { label: "Client Portal", ok: true },
    ],
  },
};

const tabs: { key: IndustryKey; label: string; icon: React.ReactNode }[] = [
  { key: "food", label: "Food & Beverage", icon: <Utensils size={16} /> },
  { key: "retail", label: "Retail", icon: <ShoppingBag size={16} /> },
  { key: "beauty", label: "Beauty & Wellness", icon: <Sparkles size={16} /> },
  { key: "services", label: "Services", icon: <Briefcase size={16} /> },
];

const metricIcons = [
  <DollarSign size={18} />,
  <ShoppingCart size={18} />,
  <Users size={18} />,
  <TrendingUp size={18} />,
];

const dateRanges = ["Last 7 days", "Last 30 days", "This quarter", "This year"];

const fadeVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export function DashboardHero() {
  const [active, setActive] = useState<IndustryKey>("food");
  const [dateRange, setDateRange] = useState(0);
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [kpiMode, setKpiMode] = useState<"revenue" | "orders">("revenue");

  const data = industryData[active];

  return (
    <section className="relative py-20 lg:py-28 bg-[#f7f8fa] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(1,139,143,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(1,139,143,0.04),transparent_50%)]" />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[480px_1fr] gap-12 lg:gap-16 items-start">
          <div className="pt-4 lg:pt-8 flex flex-col gap-8">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl leading-[1.15] text-foreground mb-5">
                Your business,<br />
                <em className="italic text-primary">at a glance.</em>
              </h2>
              <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-sm">
                Manage and sell across multiple channels with a smart POS system optimized for any business model.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl shadow-black/[0.08] border border-black/[0.04] bg-black">
              <video
                className="w-full h-auto block object-cover aspect-video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src={`${import.meta.env.BASE_URL}videos/pos-demo.mp4`} type="video/mp4" />
              </video>
            </div>

            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                    active === tab.key
                      ? "bg-white text-foreground shadow-md shadow-black/[0.06] border border-black/[0.04]"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/60"
                  }`}
                >
                  <span className={active === tab.key ? "text-primary" : "text-muted-foreground/60"}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                variants={fadeVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                  <div className="relative">
                    <button
                      onClick={() => setShowDateDropdown(!showDateDropdown)}
                      className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-black/[0.06] text-xs font-medium text-foreground shadow-sm hover:shadow transition-shadow"
                    >
                      {dateRanges[dateRange]}
                      <ChevronDown size={14} className="text-muted-foreground" />
                    </button>
                    {showDateDropdown && (
                      <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-black/[0.06] shadow-lg z-20 py-1 min-w-[160px]">
                        {dateRanges.map((dr, i) => (
                          <button
                            key={i}
                            onClick={() => { setDateRange(i); setShowDateDropdown(false); }}
                            className={`block w-full text-left px-4 py-2 text-xs font-medium transition-colors ${
                              i === dateRange ? "text-primary bg-primary/5" : "text-foreground hover:bg-muted"
                            }`}
                          >
                            {dr}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex bg-white rounded-lg border border-black/[0.06] p-0.5 shadow-sm">
                    <button
                      onClick={() => setKpiMode("revenue")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                        kpiMode === "revenue" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Revenue
                    </button>
                    <button
                      onClick={() => setKpiMode("orders")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                        kpiMode === "orders" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Orders
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                  {data.metrics.map((m, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl p-4 border border-black/[0.04] shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-muted-foreground/60">{metricIcons[i]}</span>
                        <span className={`text-[11px] font-semibold ${m.up ? "text-emerald-500" : "text-red-400"}`}>
                          {m.change}
                        </span>
                      </div>
                      <p className="text-xl font-bold text-foreground leading-none mb-1">{m.value}</p>
                      <p className="text-[11px] text-muted-foreground font-medium">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl border border-black/[0.04] shadow-sm p-5 mb-5">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-foreground">
                      {kpiMode === "revenue" ? "Revenue Trend" : "Order Volume"}
                    </h4>
                    <span className="text-[11px] text-muted-foreground font-medium">{dateRanges[dateRange]}</span>
                  </div>
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data.chart} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id={`grad-${active}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#018B8F" stopOpacity={0.2} />
                            <stop offset="100%" stopColor="#018B8F" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 11, fill: "#999" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fontSize: 11, fill: "#999" }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(v) => kpiMode === "revenue" ? `$${(v / 1000).toFixed(0)}k` : v}
                        />
                        <Tooltip
                          contentStyle={{
                            fontSize: 12,
                            borderRadius: 8,
                            border: "1px solid #eee",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                          }}
                          formatter={(value: number) =>
                            kpiMode === "revenue"
                              ? [`$${value.toLocaleString()}`, "Revenue"]
                              : [value, "Orders"]
                          }
                        />
                        <Area
                          type="monotone"
                          dataKey={kpiMode === "revenue" ? "revenue" : "orders"}
                          stroke="#018B8F"
                          strokeWidth={2}
                          fill={`url(#grad-${active})`}
                          animationDuration={800}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-white rounded-xl border border-black/[0.04] shadow-sm p-5">
                    <h4 className="text-sm font-semibold text-foreground mb-4">Activity</h4>
                    <div className="space-y-3">
                      {data.activity.map((a, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs text-foreground leading-snug truncate">{a.text}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-black/[0.04] shadow-sm p-5">
                    <h4 className="text-sm font-semibold text-foreground mb-4">Payments</h4>
                    <div className="space-y-3">
                      {data.payments.map((p, i) => (
                        <div key={i}>
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2 text-xs text-foreground font-medium">
                              <span className="text-muted-foreground/60">{p.icon}</span>
                              {p.method}
                            </div>
                            <span className="text-xs text-muted-foreground">{p.percent}%</span>
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-primary rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${p.percent}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-black/[0.04] shadow-sm p-5">
                    <h4 className="text-sm font-semibold text-foreground mb-4">Status</h4>
                    <div className="space-y-3">
                      {data.status.map((s, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-xs text-foreground font-medium">{s.label}</span>
                          {s.ok ? (
                            <div className="flex items-center gap-1.5 text-emerald-500">
                              <CheckCircle2 size={14} />
                              <span className="text-[10px] font-semibold">Online</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 text-amber-500">
                              <Clock size={14} />
                              <span className="text-[10px] font-semibold">Issue</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
