export type AnalyticsProvider = "none" | "umami" | "baidu";

export type SiteConfig = {
  name: string;
  description: string;
  siteUrl: string;
  ogImage: string;
  themeColor: string;
  keywords: string[];
  contactUrl: string;
  nav: {
    workspaceLabel: string;
    pricingLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
  workspace: {
    inputLabel: string;
    inputPlaceholder: string;
    outputLabel: string;
    emptyText: string;
    generateText: string;
    loadingText: string;
    errorText: string;
    copyText: string;
    copySuccessText: string;
    copyErrorText: string;
    mockResult: string;
  };
  pricing: {
    title: string;
    badge: string;
    promo: string;
    price: string;
    originalPrice: string;
    currency: string;
    period: string;
    features: string[];
    ctaText: string;
    payUrl: string;
  };
  footer: {
    contactLabel: string;
  };
  analytics: {
    provider: AnalyticsProvider;
    id: string;
    src: string;
  };
};

export const siteConfig = {
  name: "产品名称占位符",
  description: "一句话吸引人的产品副标题，一键解决你的高频痛点。",
  siteUrl: "https://example.com",
  ogImage: "",
  themeColor: "#3B82F6",
  keywords: ["AI 工具", "独立开发", "效率工具", "Web 产品模板"],
  contactUrl: "https://example.com/contact",

  nav: {
    workspaceLabel: "核心功能",
    pricingLabel: "赞助/付费",
  },

  // 配置替换区：复制新项目时，优先修改这里的标题、副标题和按钮文案。
  hero: {
    title: "用 AI 3 秒钟解决你的某个痛苦",
    subtitle: "免注册，打开即用，输入你的需求后直接生成最终结果。",
    ctaText: "立即开始体验",
  },

  // 核心功能区配置：后续接入真实 AI 时，可以同步替换占位文案和模拟结果。
  workspace: {
    inputLabel: "输入你的需求",
    inputPlaceholder: "例如：帮我生成一条适合小红书发布的产品种草文案，语气自然、有转化力。",
    outputLabel: "生成结果",
    emptyText: "生成后的内容会显示在这里。",
    generateText: "开始生成",
    loadingText: "生成中...",
    errorText: "生成失败，请稍后重试。",
    copyText: "一键复制",
    copySuccessText: "已复制",
    copyErrorText: "复制失败，请手动复制",
    mockResult:
      "这是一个模拟生成结果。你可以在 src/components/hero-workspace.tsx 中接入真实 AI API，把输入内容传给后端接口，再将返回内容写入结果区。",
  },

  pricing: {
    title: "极简付费，解锁全部威力",
    badge: "热门推荐",
    promo: "限时特惠",
    price: "9.9",
    originalPrice: "29.9",
    currency: "¥",
    period: "一次购买",
    features: ["无限次使用高级功能", "解锁独家爆款模板", "持续更新与技术支持"],
    ctaText: "立即购买",
    payUrl: "https://mianbaoduo.com/o/example",
  },

  footer: {
    contactLabel: "联系作者 / 反馈问题 / 进交流群",
  },

  analytics: {
    provider: (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER as AnalyticsProvider) || "none",
    id: process.env.NEXT_PUBLIC_ANALYTICS_ID || "",
    src: process.env.NEXT_PUBLIC_ANALYTICS_SRC || "",
  },
} satisfies SiteConfig;
