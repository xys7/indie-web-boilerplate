# Indie Web Boilerplate

一套面向独立开发者的轻量级 Web 产品模板，适合快速复制出 AI 小工具、付费落地页、内容生成器、资料生成器、效率工具等短平快产品。

模板采用 `Next.js App Router + TypeScript + Tailwind CSS`，不依赖重型 UI 组件库。核心目标是配置驱动：产品名、品牌色、首页文案、支付链接、统计脚本、联系方式等都集中在 `src/config/site.ts`，后续复制新项目时优先改这个文件。

## 功能概览

- 单页式首页结构，包含导航栏、Hero、核心工作台、定价卡片和页脚。
- 全局配置文件驱动业务内容，方便一键换肤和批量复用。
- Mock AI 工作台，支持输入、服务端模拟输出、loading 状态和一键复制。
- 响应式布局，适配手机端、小红书内置浏览器和桌面端。
- 定价模块动态读取价格、原价、功能列表和支付链接。
- 支持 Umami / 百度统计脚本注入，也可以关闭统计。
- 完全使用 Tailwind CSS 原生类，不引入 Ant Design、Element UI 等重型库。

## 技术栈

- `Next.js` App Router
- `React`
- `TypeScript`
- `Tailwind CSS`
- `ESLint`

当前依赖版本以 `package.json` 和 `package-lock.json` 为准。

建议使用 Node.js LTS 版本，例如 Node 22.13+ 或 Node 24+。当前本机 Node 23.11.0 可以运行项目，但 npm 会对部分 ESLint 子依赖给出 engine warning。

## 目录结构

```txt
.
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── tsconfig.json
├── .env.example
└── src
    ├── app
    │   ├── api
    │   │   └── generate
    │   │       └── route.ts
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components
    │   ├── analytics.tsx
    │   ├── footer.tsx
    │   ├── hero-workspace.tsx
    │   ├── navbar.tsx
    │   └── pricing-section.tsx
    └── config
        └── site.ts
```

## 快速开始

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

打开本地页面：

```txt
http://localhost:3000
```

生产构建：

```bash
npm run build
```

启动生产服务：

```bash
npm run start
```

代码检查：

```bash
npm run lint
```

## 配置说明

主要配置文件是：

```txt
src/config/site.ts
```

复制项目或做新产品时，优先修改这里。

### 基础信息

```ts
name: "产品名称占位符",
description: "一句话吸引人的产品副标题，一键解决你的高频痛点。",
siteUrl: "https://example.com",
ogImage: "",
themeColor: "#3B82F6",
keywords: ["AI 工具", "独立开发", "效率工具", "Web 产品模板"],
contactUrl: "https://example.com/contact",
```

- `name`：产品名称，会用于导航栏、页面标题、页脚版权。
- `description`：产品描述，会用于首页文案和 SEO metadata。
- `siteUrl`：线上站点地址，会用于 metadata 和 Open Graph。
- `ogImage`：社交分享图地址，留空时不注入 Open Graph 图片。
- `themeColor`：品牌主色，按钮、标签、强调色会读取这个值。
- `keywords`：SEO 关键词。
- `contactUrl`：页脚的联系作者、反馈问题、进交流群链接。

### 通用文案

```ts
nav: {
  workspaceLabel: "核心功能",
  pricingLabel: "赞助/付费",
},
footer: {
  contactLabel: "联系作者 / 反馈问题 / 进交流群",
},
```

- `nav`：顶部导航按钮文案。
- `footer.contactLabel`：页脚联系入口文案。

### Hero 文案

```ts
hero: {
  title: "用 AI 3 秒钟解决你的某个痛苦",
  subtitle: "免注册，打开即用，输入你的需求后直接生成最终结果。",
  ctaText: "立即开始体验",
},
```

- `title`：首屏主标题。
- `subtitle`：首屏副标题。
- `ctaText`：首屏按钮文案。

### 工作台配置

```ts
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
  mockResult: "这是一个模拟生成结果...",
},
```

- `inputPlaceholder`：输入框占位内容，建议换成当前产品最典型的使用示例。
- `mockResult`：当前服务端 mock 结果，后续接入真实 AI API 后可以删除或作为 fallback。
- `generateText` / `loadingText` / `errorText`：生成流程文案。
- `copyText` / `copySuccessText` / `copyErrorText`：复制按钮状态文案。

### 定价配置

```ts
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
```

- `price`：现价。
- `originalPrice`：划线原价。
- `features`：权益列表，会自动渲染。
- `ctaText`：购买按钮文案。
- `payUrl`：购买按钮跳转地址，可替换为面包多、爱发电、小报童、知识星球等链接。

### 统计配置

```ts
analytics: {
  provider: (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER as AnalyticsProvider) || "none",
  id: process.env.NEXT_PUBLIC_ANALYTICS_ID || "",
  src: process.env.NEXT_PUBLIC_ANALYTICS_SRC || "",
},
```

支持三种模式：

- `none`：不注入统计脚本。
- `umami`：注入 Umami 统计脚本。
- `baidu`：注入百度统计脚本。

## 环境变量

项目提供了 `.env.example` 作为环境变量模板。复制为 `.env.local` 后配置统计信息：

```bash
NEXT_PUBLIC_ANALYTICS_PROVIDER=none
NEXT_PUBLIC_ANALYTICS_ID=
NEXT_PUBLIC_ANALYTICS_SRC=
```

Umami 示例：

```bash
NEXT_PUBLIC_ANALYTICS_PROVIDER=umami
NEXT_PUBLIC_ANALYTICS_ID=your-website-id
NEXT_PUBLIC_ANALYTICS_SRC=https://analytics.example.com/script.js
```

百度统计示例：

```bash
NEXT_PUBLIC_ANALYTICS_PROVIDER=baidu
NEXT_PUBLIC_ANALYTICS_ID=your-baidu-hm-id
```

注意：`NEXT_PUBLIC_*` 变量会暴露到浏览器端，不要放任何私钥、支付密钥、AI API Key。

## 接入真实 AI API

当前工作台是服务端 Mock，前端逻辑在：

```txt
src/components/hero-workspace.tsx
```

Mock 接口在：

```txt
src/app/api/generate/route.ts
```

当前流程：

1. 用户输入内容。
2. 点击开始生成。
3. 前端把输入提交给 `/api/generate`。
4. 接口等待 2 秒后返回 `siteConfig.workspace.mockResult` 和用户输入。
5. 前端展示结果，用户可以点击一键复制。

后续接入真实 AI API 时，建议保留这个服务端接口，并替换其中的 mock 逻辑：

```txt
src/app/api/generate/route.ts
```

推荐流程：

1. 前端把 `input` 提交给 `/api/generate`。
2. 服务端读取私有环境变量中的 AI API Key。
3. 服务端拼接 Prompt 并请求模型。
4. 服务端返回生成结果。
5. 前端将结果写入 `output`。

不要在 `hero-workspace.tsx` 里直接调用第三方 AI API，也不要把私钥写入 `NEXT_PUBLIC_*` 环境变量。

服务端替换位置在 `POST`：

```ts
// 后续接入真实 AI API 时，在这里读取服务端私有环境变量并请求模型。
```

## 页面组件说明

### `Navbar`

文件：

```txt
src/components/navbar.tsx
```

功能：

- 顶部 sticky 导航栏。
- 毛玻璃背景。
- 左侧读取 `siteConfig.name`。
- 右侧包含核心功能锚点和付费锚点。
- 手机端隐藏次要链接，只保留产品名和付费按钮。

### `HeroWorkspace`

文件：

```txt
src/components/hero-workspace.tsx
```

功能：

- 首屏 Hero 文案。
- 输入框、生成按钮、输出卡片。
- Loading 状态。
- 调用 `/api/generate` 获取生成结果。
- 一键复制，并处理复制失败状态。

这是核心交互位置，后续通常只需要保持请求 `/api/generate` 的结构稳定。

### `Generate API`

文件：

```txt
src/app/api/generate/route.ts
```

功能：

- 校验用户输入。
- 返回 2 秒延迟后的 mock 结果。
- 预留服务端接入真实 AI API 的位置。

### `PricingSection`

文件：

```txt
src/components/pricing-section.tsx
```

功能：

- SaaS 风格定价卡片。
- 显示限时特惠、热门推荐、现价、原价、权益列表。
- 购买按钮文案和跳转地址读取 `siteConfig.pricing`。

### `Analytics`

文件：

```txt
src/components/analytics.tsx
```

功能：

- 根据 `siteConfig.analytics.provider` 判断是否注入统计脚本。
- 支持 `umami` 和 `baidu`。
- 未配置或 provider 为 `none` 时不注入任何脚本。

### `Footer`

文件：

```txt
src/components/footer.tsx
```

功能：

- 自动读取当前年份。
- 显示 `siteConfig.name`。
- 联系入口文案和地址读取 `siteConfig.footer` 与 `siteConfig.contactUrl`。

## 样式与主题

全局样式文件：

```txt
src/app/globals.css
```

Tailwind 配置：

```txt
tailwind.config.ts
```

当前主题特点：

- 使用 `siteConfig.themeColor` 作为品牌主色。
- 支持 Tailwind 的 `dark:` 类，后续可以继续扩展暗黑模式切换。
- 页面背景使用轻量渐变和品牌色氛围，不依赖图片或 SVG 插画。
- 卡片圆角控制在 8px 左右，符合工具型 SaaS 模板定位。

如果要换品牌色，只需要优先修改：

```ts
themeColor: "#3B82F6",
```

## 复制新项目时的推荐流程

1. 复制整个项目目录。
2. 修改 `package.json` 的 `name`。
3. 修改 `src/config/site.ts` 中的产品名、描述、站点地址、品牌色、Hero 文案、价格、支付链接、联系方式。
4. 修改 `nav`、`footer`、`pricing.ctaText` 等通用文案。
5. 修改 `workspace.inputPlaceholder`，让示例输入匹配新产品。
6. 修改 `workspace.mockResult`，让模拟结果贴合新产品。
7. 如需真实 AI，替换 `src/app/api/generate/route.ts` 中的 mock 逻辑。
8. 复制 `.env.example` 为 `.env.local`，配置统计参数。
9. 运行 `npm run lint` 和 `npm run build`。
10. 部署到 Vercel、Cloudflare Pages、Netlify 或自有服务器。

## 部署建议

### Vercel

推荐直接部署到 Vercel：

```bash
npm run build
```

Vercel 会自动识别 Next.js 项目。需要在 Vercel 项目设置中配置环境变量。

### 自有服务器

构建：

```bash
npm run build
```

启动：

```bash
npm run start
```

默认端口为 `3000`，可以通过部署平台或进程管理工具配置端口。

## 上线前检查清单

- 已替换 `siteConfig.name`。
- 已替换 `siteConfig.description`。
- 已替换 `siteConfig.siteUrl`，如需社交分享图也已替换 `siteConfig.ogImage`。
- 已替换 `siteConfig.themeColor`。
- 已替换 Hero 文案。
- 已替换导航、页脚和购买按钮文案。
- 已替换输入框示例和 Mock 输出。
- 已替换定价和权益列表。
- 已替换 `siteConfig.pricing.payUrl`。
- 已替换 `siteConfig.contactUrl`。
- 已配置统计或明确关闭统计。
- 已运行 `npm run lint`。
- 已运行 `npm run build`。
- 已确认移动端首屏、输入框、按钮和定价卡片没有文字溢出。

## 已知注意事项

当前项目可正常安装、lint、构建和运行。本地验证结果：

```bash
npm run lint
npm run build
curl -I http://localhost:3000
```

`npm audit` 当前会提示 Next 15 内置 PostCSS 的 moderate 级审计项。`npm audit fix --force` 给出的方案可能引入破坏性变更，不建议直接执行。正式上线前可以在网络稳定环境中评估升级 `next` 和 `eslint-config-next` 到 Next 16 稳定版本，并重新运行：

```bash
npm install
npm run lint
npm run build
npm audit --omit=dev
```

## 开发原则

- 业务内容优先放到 `src/config/site.ts`。
- 不在组件里写死产品名、价格、支付链接、统计 ID。
- 不把 AI API Key 暴露到浏览器端。
- 不引入重型 UI 库。
- 修改视觉时优先保留移动端可读性。
- 新增功能时优先保持模块化，避免把所有逻辑堆到 `page.tsx`。
