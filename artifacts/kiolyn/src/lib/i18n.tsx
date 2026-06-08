import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "EN" | "VI" | "ZH" | "JA";

type Dict = Record<string, unknown>;

const en = {
  nav: {
    hardware: "Hardware",
    blog: "Blog",
    requestDemo: "Request a Demo",
  },
  hero: {
    title1: "More than a POS",
    title2: "Your {{Partner}} in Daily Operations",
    description:
      "Run your business smoothly with a smart POS system that is easy to use, fast to set up, and always backed by reliable support.",
    button: "Request a Demo",
  },
  trusted: {
    title: "Trusted by businesses and customers.",
    description:
      "Thousands of businesses trust Kiolyn to power their operations and deliver exceptional experiences.",
    restaurants: "Restaurants",
    uptime: "System Uptime",
    rating: "Customer Rating",
  },
  cta: {
    badge: "Get started",
    title: "Elevate your standard.",
    description:
      "Join the vanguard of businesses that demand more from their software. Experience Kiolyn today.",
    name: "Name",
    email: "Email",
    language: "Prefered language",
    button: "Request a Demo",
    note: "No credit card required · Setup in minutes",
  },
  footer: {
    tagline: "Your Partner in Daily Operations",
    contact: "Contact",
    rights: "© {year} Chacha POS Inc. All rights reserved.",
    location: "Crafted with care in California.",
  },
} satisfies Dict;

const vi = {
  nav: {
    hardware: "Phần cứng",
    blog: "Blog",
    requestDemo: "Yêu cầu Demo",
  },
  hero: {
    title1: "KHÔNG CHỈ LÀ POS",
    title2: "{{ĐỐI TÁC}} ĐỒNG HÀNH TRONG VẬN HÀNH HÀNG NGÀY",
    description:
      "Vận hành doanh nghiệp hiệu quả với hệ thống POS thông minh, dễ sử dụng, triển khai nhanh và luôn được hỗ trợ tận tâm.",
    button: "Yêu cầu Demo",
  },
  trusted: {
    title: "ĐƯỢC DOANH NGHIỆP VÀ KHÁCH HÀNG TIN TƯỞNG",
    description:
      "Hàng nghìn doanh nghiệp tin tưởng Kiolyn để tối ưu vận hành và mang lại trải nghiệm vượt trội.",
    restaurants: "Nhà hàng",
    uptime: "Độ ổn định hệ thống",
    rating: "Đánh giá khách hàng",
  },
  cta: {
    badge: "BẮT ĐẦU NGAY",
    title: "NÂNG TẦM TIÊU CHUẨN CỦA BẠN.",
    description:
      "Gia nhập cộng đồng doanh nghiệp luôn đòi hỏi nhiều hơn từ phần mềm quản lý.",
    name: "Họ và tên",
    email: "Email",
    language: "Ngôn ngữ ưu tiên",
    button: "Yêu cầu Demo",
    note: "KHÔNG CẦN THẺ TÍN DỤNG • THIẾT LẬP TRONG VÀI PHÚT",
  },
  footer: {
    tagline: "Đối tác đồng hành trong vận hành hàng ngày",
    contact: "Liên hệ",
    rights: "© {year} Chacha POS Inc. Bảo lưu mọi quyền.",
    location: "Được phát triển tận tâm tại California.",
  },
} satisfies Dict;

const dictionaries: Record<Lang, Dict> = {
  EN: en,
  VI: vi,
  ZH: en,
  JA: en,
};

const STORAGE_KEY = "kiolyn-lang";

function resolve(dict: Dict, path: string): string | undefined {
  const value = path
    .split(".")
    .reduce<unknown>((acc, key) => (acc && typeof acc === "object" ? (acc as Dict)[key] : undefined), dict);
  return typeof value === "string" ? value : undefined;
}

type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "EN";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "VI" || stored === "ZH" || stored === "JA" ? stored : "EN";
  });

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let str = resolve(dictionaries[lang], key) ?? resolve(en, key) ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        }
      }
      return str;
    },
    [lang],
  );

  const value = useMemo<I18nContextValue>(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
