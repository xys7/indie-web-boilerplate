import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 px-4 py-8 dark:border-white/10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteConfig.name}. All rights reserved.
        </p>
        <a
          href={siteConfig.contactUrl}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-slate-700 transition-all hover:scale-[1.02] dark:text-slate-200"
        >
          {siteConfig.footer.contactLabel}
        </a>
      </div>
    </footer>
  );
}
