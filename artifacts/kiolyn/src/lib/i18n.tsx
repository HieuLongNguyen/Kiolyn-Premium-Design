import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import enPages from "./content/en.json";
import viPages from "./content/vi.json";
import zhPages from "./content/zh.json";
import jaPages from "./content/ja.json";
import thPages from "./content/th.json";

export type Lang = "EN" | "VI" | "ZH" | "JA" | "TH";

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
  industry: {
    heading: "{{Discover}} how our POS powers your business",
    benefits: {
      ui: "Intuitive UI/UX",
      offline: "Offline mode",
      support: "24/7 expert support",
    },
    tabs: {
      food: {
        label: "Food & Beverage",
        content:
          "Flexible tools for ordering, payments, kitchen operations, and delivery management for modern restaurants. Keep orders flowing automatically between online channels and the kitchen in one connected system.",
        bullets: [
          "Payments across multiple channels",
          "Online and in-store ordering",
          "Unified kitchen management and operation system",
        ],
      },
      beauty: {
        label: "Beauty & Wellness",
        content:
          "Let customers book services and appointments online with a simple and convenient experience. Stay on top of your salon's daily performance, staff activity, and service quality in one system.",
        bullets: [
          "Real-time appointment booking and scheduling",
          "Staff performance and service reporting",
          "Automatic time tracking, payroll, and tip calculations",
        ],
      },
      retail: {
        label: "Retail",
        content:
          "Support in-store sales, product inventory, and flexible payment options with tools built for modern retail businesses. Get real-time visibility into sales trends, stock levels, and everyday store activity.",
        bullets: [
          "Accepting payments in-store and remotely",
          "Managing inventory",
          "Generating sales reports",
        ],
      },
    },
  },
  integrations: {
    heading: "Integrations for {{Smoother Operations}}",
    subtitle:
      "Connect your POS with trusted partners and tools to automate operations, accept payments, manage orders, and grow your business.",
    benefits: [
      "Secure & Reliable Transactions",
      "Automated Workflows",
      "Real-time Sync",
      "Operational Efficiency",
      "Better Customer Experience",
    ],
    items: {
      creditCard: {
        title: "Credit Card Payments",
        description: "Secure and reliable payment integration with PAX.",
      },
      automate: {
        title: "Automate Processes",
        description: "Streamline delivery and operations with DoorDash.",
      },
      marketplace: {
        title: "Marketplace Integration",
        description: "Deliverect centralizes marketplace orders into your POS.",
      },
      onlinePayments: {
        title: "Online Payments",
        description: "Accept online payments via NMI with multiple payment methods.",
      },
      printer: {
        title: "Printer Integration",
        description: "Connect with leading receipt and kitchen printers.",
      },
    },
  },
  workflow: {
    heading: "How It All Works Together",
    hub: {
      pos: "POS",
      centralHub: "Central Hub",
    },
    cards: {
      doordash: {
        title: "DoorDash",
        description: "Delivery orders flow automatically to POS.",
      },
      marketplace: {
        title: "Marketplace Integration",
        description: "Marketplace orders centralized into POS.",
      },
      nmi: {
        title: "NMI",
        description: "Online payments via NMI with multiple methods.",
      },
      onlineOrdering: {
        title: "Online Ordering",
        description: "Online ordering platform for customers.",
      },
      pax: {
        title: "PAX Terminal",
        description: "In-person card payments processed securely.",
      },
      kiosk: {
        title: "Kiosk",
        description: "Self-service kiosks for fast in-store ordering.",
      },
      printer: {
        title: "Printer",
        description: "Orders sent to receipt and kitchen printers.",
      },
    },
  },
  trusted: {
    title: "{{Trusted}} by businesses and customers.",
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
      "Vận hành doanh nghiệp dễ dàng với hệ thống POS thông minh, dễ sử dụng, triển khai nhanh và luôn được hỗ trợ đáng tin cậy.",
    button: "Yêu cầu Demo",
  },
  industry: {
    heading: "{{KHÁM PHÁ}} CÁCH POS THÚC ĐẨY DOANH NGHIỆP CỦA BẠN",
    benefits: {
      ui: "Giao diện trực quan",
      offline: "Hoạt động ngoại tuyến",
      support: "Hỗ trợ chuyên gia 24/7",
    },
    tabs: {
      food: {
        label: "Nhà Hàng & F&B",
        content:
          "Bộ công cụ linh hoạt cho đặt món, thanh toán, vận hành bếp và quản lý giao hàng dành cho nhà hàng hiện đại. Đồng bộ đơn hàng tự động giữa các kênh trực tuyến, khu vực phục vụ và nhà bếp trong một hệ thống thống nhất.",
        bullets: [
          "Thanh toán trên nhiều kênh",
          "Đặt hàng trực tuyến và tại cửa hàng",
          "Hệ thống quản lý và vận hành bếp tập trung",
        ],
      },
      beauty: {
        label: "Làm Đẹp & Chăm Sóc Sức Khỏe",
      },
      retail: {
        label: "Bán Lẻ",
      },
    },
  },
  integrations: {
    heading: "TÍCH HỢP GIÚP VẬN HÀNH MƯỢT MÀ HƠN",
    subtitle:
      "Kết nối POS với các đối tác và công cụ đáng tin cậy để tự động hóa vận hành, xử lý thanh toán, quản lý đơn hàng và phát triển doanh nghiệp.",
    benefits: [
      "Giao Dịch An Toàn & Đáng Tin Cậy",
      "Tự Động Hóa Quy Trình",
      "Đồng Bộ Thời Gian Thực",
      "Hiệu Quả Vận Hành",
      "Trải Nghiệm Khách Hàng Tốt Hơn",
    ],
    items: {
      creditCard: {
        title: "Thanh Toán Thẻ",
        description: "Tích hợp thanh toán an toàn và đáng tin cậy với PAX.",
      },
      automate: {
        title: "Tự Động Hóa Quy Trình",
        description: "Tối ưu vận hành và giao hàng với DoorDash.",
      },
      marketplace: {
        title: "Tích Hợp Marketplace",
        description: "Deliverect đồng bộ đơn hàng từ các nền tảng giao đồ ăn vào POS.",
      },
      onlinePayments: {
        title: "Thanh Toán Trực Tuyến",
        description: "Chấp nhận thanh toán trực tuyến qua NMI với nhiều phương thức khác nhau.",
      },
      printer: {
        title: "Tích Hợp Máy In",
        description: "Kết nối với các dòng máy in hóa đơn và bếp hàng đầu.",
      },
    },
  },
  workflow: {
    heading: "MỌI THỨ HOẠT ĐỘNG CÙNG NHAU NHƯ THẾ NÀO",
    hub: {
      centralHub: "Trung Tâm Điều Hành",
    },
    cards: {
      doordash: {
        title: "DoorDash",
        description: "Đơn giao hàng tự động chuyển vào POS.",
      },
      marketplace: {
        title: "Tích Hợp Marketplace",
        description: "Đơn hàng từ các nền tảng giao đồ ăn được đồng bộ vào POS.",
      },
      nmi: {
        title: "Thanh Toán Trực Tuyến",
        description: "Hỗ trợ nhiều phương thức thanh toán trực tuyến.",
      },
      onlineOrdering: {
        title: "Đặt Hàng Trực Tuyến",
        description: "Nền tảng đặt hàng trực tuyến dành cho khách hàng.",
      },
      pax: {
        title: "Thiết Bị Thanh Toán",
        description: "Xử lý thanh toán thẻ trực tiếp an toàn tại cửa hàng.",
      },
      kiosk: {
        title: "Kiosk",
        description: "Kiosk tự phục vụ giúp khách hàng đặt món nhanh chóng tại cửa hàng.",
      },
      printer: {
        title: "Máy In",
        description: "Tự động gửi đơn hàng đến máy in hóa đơn và bếp.",
      },
    },
  },
  trusted: {
    title: "ĐƯỢC DOANH NGHIỆP VÀ KHÁCH HÀNG {{TIN TƯỞNG}}",
    description:
      "Hàng nghìn doanh nghiệp tin tưởng Kiolyn để tối ưu vận hành và mang lại trải nghiệm vượt trội cho khách hàng.",
    restaurants: "Nhà Hàng",
    uptime: "Độ Ổn Định Hệ Thống",
    rating: "Đánh Giá Khách Hàng",
  },
  cta: {
    badge: "BẮT ĐẦU NGAY",
    title: "NÂNG TẦM TIÊU CHUẨN CỦA BẠN.",
    description:
      "Gia nhập cộng đồng doanh nghiệp luôn đòi hỏi nhiều hơn từ phần mềm quản lý. Trải nghiệm Kiolyn ngay hôm nay.",
    name: "Họ và Tên",
    email: "Email",
    language: "Ngôn Ngữ Ưu Tiên",
    button: "Yêu Cầu Demo",
    note: "KHÔNG CẦN THẺ TÍN DỤNG • THIẾT LẬP TRONG VÀI PHÚT",
  },
  footer: {
    tagline: "ĐỐI TÁC ĐỒNG HÀNH TRONG VẬN HÀNH HÀNG NGÀY",
    contact: "LIÊN HỆ",
    rights: "© {year} Chacha POS Inc. Bảo lưu mọi quyền.",
    location: "Được phát triển tận tâm tại California.",
  },
} satisfies Dict;

const zh = {
  nav: {
    requestDemo: "申请演示",
  },
  hero: {
    title1: "不仅仅是 POS",
    title2: "您日常运营的可靠{{伙伴}}",
    description:
      "通过智能 POS 系统轻松管理业务，部署快速、操作简单，并获得持续可靠的支持。",
    button: "申请演示",
  },
  industry: {
    heading: "{{了解}}我们的 POS 如何助力您的业务增长",
    benefits: {
      ui: "直观易用的界面",
      offline: "离线模式",
      support: "7×24 小时专业支持",
    },
    tabs: {
      food: {
        label: "餐饮行业",
        content:
          "将点餐、支付、厨房运营和配送管理整合到一个平台中，实现线上线下业务无缝协同。",
        bullets: ["支持多渠道支付", "支持线上与门店点单", "统一厨房运营管理系统"],
      },
      beauty: {
        label: "美容与健康",
      },
      retail: {
        label: "零售行业",
      },
    },
  },
  integrations: {
    heading: "集成连接，让运营更高效",
    subtitle: "连接值得信赖的合作伙伴和工具，实现自动化运营、支付管理与订单管理。",
    benefits: [
      "安全可靠的交易",
      "自动化流程",
      "实时同步",
      "运营效率",
      "更佳的客户体验",
    ],
    items: {
      creditCard: { title: "信用卡支付" },
      automate: { title: "流程自动化" },
      marketplace: { title: "外卖平台集成" },
      onlinePayments: { title: "在线支付" },
      printer: { title: "打印机集成" },
    },
  },
  workflow: {
    heading: "一切如何协同运作",
    hub: {
      centralHub: "中央管理中心",
    },
    cards: {
      doordash: { description: "外卖订单自动同步到 POS。" },
      marketplace: { title: "外卖平台集成", description: "将外卖平台订单统一同步到 POS。" },
      nmi: { description: "通过 NMI 支持多种在线支付方式。" },
      onlineOrdering: { description: "面向顾客的在线点餐平台。" },
      pax: { description: "安全处理线下银行卡支付。" },
      kiosk: { title: "自助点餐终端", description: "提升门店点餐效率。" },
      printer: { description: "订单自动发送至小票打印机和厨房打印机。" },
    },
  },
  trusted: {
    title: "深受企业与客户{{信赖}}",
    description: "数千家企业选择 Kiolyn 来提升运营效率并打造卓越客户体验。",
    restaurants: "餐厅",
    uptime: "系统稳定运行",
    rating: "客户评分",
  },
  cta: {
    badge: "立即开始",
    title: "提升您的运营标准。",
    description: "加入那些对管理软件有更高要求的企业。",
    name: "姓名",
    email: "邮箱",
    language: "首选语言",
    button: "申请演示",
    note: "无需信用卡 • 几分钟即可完成设置",
  },
  footer: {
    tagline: "您日常运营的可靠伙伴",
    contact: "联系我们",
    location: "用心打造于加利福尼亚。",
  },
} satisfies Dict;

const ja = {
  nav: {
    requestDemo: "デモを申し込む",
  },
  hero: {
    title1: "単なるPOSではありません",
    title2: "日々の業務を支える{{パートナー}}",
    description:
      "使いやすく、導入もスピーディー。信頼できるサポート体制で、店舗運営をよりスムーズにします。",
    button: "デモを申し込む",
  },
  industry: {
    heading: "POSがビジネスをどのように支えるかを{{ご覧ください}}",
    benefits: {
      ui: "直感的なUI/UX",
      offline: "オフライン対応",
      support: "24時間365日のサポート",
    },
    tabs: {
      food: {
        label: "飲食業",
        content:
          "注文管理、決済、キッチン運営、デリバリー管理を一元化。店舗とオンラインをつなぎ、業務効率を向上させます。",
        bullets: [
          "複数チャネルでの決済対応",
          "オンライン注文・店頭注文対応",
          "統合キッチン管理システム",
        ],
      },
      beauty: {
        label: "美容・ウェルネス",
      },
      retail: {
        label: "小売業",
      },
    },
  },
  integrations: {
    heading: "よりスムーズな運営を実現する連携機能",
    subtitle:
      "信頼できるパートナーやツールと連携し、業務の自動化、決済管理、注文管理を効率化します。",
    benefits: [
      "安全で信頼性の高い取引",
      "業務の自動化",
      "リアルタイム同期",
      "業務効率の向上",
      "より良い顧客体験",
    ],
    items: {
      creditCard: {
        title: "クレジットカード決済",
        description: "PAXとの安全で信頼性の高い決済連携。",
      },
      automate: {
        title: "業務自動化",
        description: "DoorDashとの連携で配送業務を効率化します。",
      },
      marketplace: {
        title: "マーケットプレイス連携",
        description: "Deliverectが各マーケットプレイスの注文をPOSへ集約します。",
      },
      onlinePayments: {
        title: "オンライン決済",
        description: "NMIを通じて様々なオンライン決済に対応。",
      },
      printer: {
        title: "プリンター連携",
        description: "レシートプリンターやキッチンプリンターと連携。",
      },
    },
  },
  workflow: {
    heading: "すべてがどのように連携するのか",
    hub: {
      centralHub: "統合管理センター",
    },
    cards: {
      doordash: { description: "デリバリー注文が自動でPOSに反映。" },
      marketplace: { title: "マーケットプレイス連携", description: "マーケットプレイス注文をPOSへ集約。" },
      nmi: { description: "NMIを通じたオンライン決済。" },
      onlineOrdering: { description: "顧客向けオンライン注文プラットフォーム。" },
      pax: { description: "店舗でのカード決済を安全に処理。" },
      kiosk: { title: "セルフ注文キオスク", description: "店舗での注文をより迅速に。" },
      printer: { description: "注文をレシート・キッチンプリンターへ送信。" },
    },
  },
  trusted: {
    title: "企業と顧客から{{選ばれる}}POS",
    description:
      "多くの企業がKiolynを導入し、優れた運営効率と顧客体験を実現しています。",
    restaurants: "店舗",
    uptime: "稼働率",
    rating: "顧客評価",
  },
  cta: {
    badge: "はじめましょう",
    title: "より高い基準へ。",
    description:
      "より優れたソフトウェアを求める企業のために。今すぐKiolynをご体験ください。",
    name: "お名前",
    email: "メールアドレス",
    language: "希望言語",
    button: "デモを申し込む",
    note: "クレジットカード不要 • 数分でセットアップ完了",
  },
  footer: {
    tagline: "日々の業務を支えるパートナー",
    contact: "お問い合わせ",
    location: "カリフォルニアで丁寧に開発されています。",
  },
} satisfies Dict;

const th = {
  nav: {
    hardware: "ฮาร์ดแวร์",
    blog: "บล็อก",
    requestDemo: "ขอเดโม",
  },
  hero: {
    title1: "มากกว่าแค่ POS",
    title2: "{{พาร์ทเนอร์}}สำหรับการดำเนินงานประจำวันของคุณ",
    description:
      "บริหารธุรกิจได้อย่างราบรื่นด้วยระบบ POS อัจฉริยะที่ใช้งานง่าย ติดตั้งรวดเร็ว และมีทีมสนับสนุนที่เชื่อถือได้เสมอ",
    button: "ขอเดโม",
  },
  industry: {
    heading: "{{ค้นพบ}}ว่า POS ของเราช่วยขับเคลื่อนธุรกิจของคุณได้อย่างไร",
    benefits: {
      ui: "ใช้งานง่าย",
      offline: "ทำงานแบบออฟไลน์ได้",
      support: "ทีมสนับสนุน 24/7",
    },
    tabs: {
      food: {
        label: "ร้านอาหารและเครื่องดื่ม",
        content:
          "เครื่องมือที่ยืดหยุ่นสำหรับการสั่งอาหาร การชำระเงิน การจัดการครัว และการจัดส่งสำหรับร้านอาหารยุคใหม่ เชื่อมต่อคำสั่งซื้อจากทุกช่องทางเข้าสู่ระบบเดียวอย่างไร้รอยต่อ",
        bullets: [
          "รองรับการชำระเงินหลายช่องทาง",
          "สั่งซื้อออนไลน์และหน้าร้าน",
          "ระบบจัดการครัวแบบรวมศูนย์",
        ],
      },
      beauty: {
        label: "ความงามและสุขภาพ",
      },
      retail: {
        label: "ค้าปลีก",
      },
    },
  },
  integrations: {
    heading: "การเชื่อมต่อที่ช่วยให้การดำเนินงานราบรื่นยิ่งขึ้น",
    subtitle:
      "เชื่อมต่อ POS ของคุณกับพาร์ทเนอร์และเครื่องมือที่เชื่อถือได้ เพื่อทำให้การดำเนินงาน การชำระเงิน และการจัดการคำสั่งซื้อเป็นระบบอัตโนมัติ",
    benefits: [
      "ธุรกรรมที่ปลอดภัยและเชื่อถือได้",
      "ระบบงานอัตโนมัติ",
      "ซิงค์แบบเรียลไทม์",
      "ประสิทธิภาพการดำเนินงาน",
      "ประสบการณ์ลูกค้าที่ดีขึ้น",
    ],
    items: {
      creditCard: {
        title: "ชำระเงินด้วยบัตร",
        description: "เชื่อมต่อระบบชำระเงินที่ปลอดภัยผ่าน PAX",
      },
      automate: {
        title: "ระบบอัตโนมัติ",
        description: "เพิ่มประสิทธิภาพการจัดส่งและการดำเนินงานด้วย DoorDash",
      },
      marketplace: {
        title: "เชื่อมต่อ Marketplace",
        description: "Deliverect รวมคำสั่งซื้อจากทุกแพลตฟอร์มเข้าสู่ POS",
      },
      onlinePayments: {
        title: "ชำระเงินออนไลน์",
        description: "รับชำระเงินออนไลน์ผ่าน NMI ด้วยหลากหลายช่องทาง",
      },
      printer: {
        title: "เชื่อมต่อเครื่องพิมพ์",
        description: "รองรับเครื่องพิมพ์ใบเสร็จและครัวชั้นนำ",
      },
    },
  },
  workflow: {
    heading: "ทุกระบบทำงานร่วมกันอย่างไร",
    hub: {
      centralHub: "ศูนย์กลาง",
    },
    cards: {
      doordash: { description: "คำสั่งซื้อเดลิเวอรีเข้าสู่ POS โดยอัตโนมัติ" },
      marketplace: { title: "เชื่อมต่อ Marketplace", description: "รวมคำสั่งซื้อจากแพลตฟอร์มเข้าสู่ POS" },
      nmi: { title: "ชำระเงินออนไลน์", description: "รองรับการชำระเงินผ่าน NMI" },
      onlineOrdering: { title: "สั่งซื้อออนไลน์", description: "แพลตฟอร์มสั่งซื้อออนไลน์สำหรับลูกค้า" },
      pax: { title: "เครื่องชำระเงิน", description: "ประมวลผลการชำระเงินด้วยบัตรอย่างปลอดภัย" },
      kiosk: { title: "คีออสก์", description: "คีออสก์บริการตนเองสำหรับการสั่งซื้อที่รวดเร็ว" },
      printer: { title: "เครื่องพิมพ์", description: "ส่งคำสั่งซื้อไปยังเครื่องพิมพ์ใบเสร็จและครัว" },
    },
  },
  trusted: {
    title: "{{ได้รับความไว้วางใจ}}จากธุรกิจและลูกค้า",
    description:
      "ธุรกิจหลายพันแห่งไว้วางใจ Kiolyn เพื่อเพิ่มประสิทธิภาพการดำเนินงานและมอบประสบการณ์ที่ยอดเยี่ยมให้กับลูกค้า",
    restaurants: "ร้านอาหาร",
    uptime: "ความเสถียรของระบบ",
    rating: "คะแนนจากลูกค้า",
  },
  cta: {
    badge: "เริ่มต้นใช้งาน",
    title: "ยกระดับมาตรฐานของคุณ",
    description: "เข้าร่วมกับธุรกิจที่ต้องการมากกว่าซอฟต์แวร์บริหารจัดการทั่วไป",
    name: "ชื่อ",
    email: "อีเมล",
    language: "ภาษาที่ต้องการ",
    button: "ขอเดโม",
    note: "ไม่ต้องใช้บัตรเครดิต • ตั้งค่าเสร็จภายในไม่กี่นาที",
  },
  footer: {
    tagline: "พาร์ทเนอร์สำหรับการดำเนินงานประจำวัน",
    contact: "ติดต่อเรา",
    location: "พัฒนาอย่างพิถีพิถันในแคลิฟอร์เนีย",
  },
} satisfies Dict;

const dictionaries: Record<Lang, Dict> = {
  EN: { ...en, ...enPages },
  VI: { ...vi, ...viPages },
  ZH: { ...zh, ...zhPages },
  JA: { ...ja, ...jaPages },
  TH: { ...th, ...thPages },
};

const STORAGE_KEY = "kiolyn-lang";

function resolveRaw(dict: Dict, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>((acc, key) => (acc && typeof acc === "object" ? (acc as Dict)[key] : undefined), dict);
}

function resolve(dict: Dict, path: string): string | undefined {
  const value = resolveRaw(dict, path);
  return typeof value === "string" ? value : undefined;
}

function resolveList(dict: Dict, path: string): string[] | undefined {
  const value = resolveRaw(dict, path);
  return Array.isArray(value) ? value.map(String) : undefined;
}

type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  tList: (key: string) => string[];
  tRaw: <T = unknown>(key: string) => T | undefined;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "EN";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "VI" || stored === "ZH" || stored === "JA" || stored === "TH"
      ? stored
      : "EN";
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
      let str = resolve(dictionaries[lang], key) ?? resolve(dictionaries.EN, key) ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        }
      }
      return str;
    },
    [lang],
  );

  const tList = useCallback(
    (key: string) => resolveList(dictionaries[lang], key) ?? resolveList(dictionaries.EN, key) ?? [],
    [lang],
  );

  const tRaw = useCallback(
    <T,>(key: string): T | undefined => {
      const value = resolveRaw(dictionaries[lang], key);
      return (value !== undefined ? value : resolveRaw(dictionaries.EN, key)) as T | undefined;
    },
    [lang],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t, tList, tRaw }),
    [lang, setLang, t, tList, tRaw],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
