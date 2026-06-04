import { siteConfig } from "@/config/site";

export function PricingSection() {
  const pricing = siteConfig.pricing;

  return (
    <section id="pricing" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold" style={{ color: siteConfig.themeColor }}>
            {pricing.promo}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal text-slate-950 dark:text-white sm:text-4xl">
            {pricing.title}
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-md rounded-[8px] border border-slate-200 bg-white p-5 shadow-soft transition-all hover:scale-[1.02] dark:border-white/10 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span
              className="rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: siteConfig.themeColor }}
            >
              {pricing.badge}
            </span>
            <span className="text-xs font-medium text-slate-500 line-through dark:text-slate-400">
              原价 {pricing.currency}
              {pricing.originalPrice}
            </span>
          </div>

          <div className="mt-6 flex items-end gap-2">
            <span className="pb-2 text-2xl font-semibold text-slate-900 dark:text-white">
              {pricing.currency}
            </span>
            <span className="text-6xl font-bold tracking-normal text-slate-950 dark:text-white">
              {pricing.price}
            </span>
            <span className="pb-3 text-sm text-slate-500 dark:text-slate-400">{pricing.period}</span>
          </div>

          <ul className="mt-6 space-y-3">
            {pricing.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-700 dark:text-slate-200">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: siteConfig.themeColor }}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href={pricing.payUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-[8px] px-5 text-sm font-semibold text-white transition-all hover:scale-[1.02]"
            style={{ backgroundColor: siteConfig.themeColor }}
          >
            {pricing.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
