import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/78 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex min-w-0 items-center gap-2">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: siteConfig.themeColor }}
            aria-hidden="true"
          />
          <span className="truncate text-base font-semibold text-slate-950 dark:text-white">
            {siteConfig.name}
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#workspace"
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:scale-[1.02] hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 sm:inline-flex"
          >
            {siteConfig.nav.workspaceLabel}
          </a>
          <a
            href="#pricing"
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02]"
            style={{ backgroundColor: siteConfig.themeColor }}
          >
            {siteConfig.nav.pricingLabel}
          </a>
        </div>
      </nav>
    </header>
  );
}
