"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

export function HeroWorkspace() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState(siteConfig.workspace.copyText);
  const abortControllerRef = useRef<AbortController | null>(null);
  const copyStatusTimerRef = useRef<number | null>(null);

  const canGenerate = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();

      if (copyStatusTimerRef.current) {
        window.clearTimeout(copyStatusTimerRef.current);
      }
    };
  }, []);

  async function handleGenerate() {
    if (!canGenerate) {
      return;
    }

    const prompt = input.trim();
    const abortController = new AbortController();

    abortControllerRef.current?.abort();
    abortControllerRef.current = abortController;
    setIsLoading(true);
    setOutput("");
    setCopyStatus(siteConfig.workspace.copyText);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input: prompt }),
        signal: abortController.signal,
      });

      const data = (await response.json()) as { result?: string; error?: string };

      if (!response.ok || !data.result) {
        throw new Error(data.error || "Generate failed");
      }

      setOutput(data.result);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      setOutput(siteConfig.workspace.errorText);
    } finally {
      if (abortControllerRef.current === abortController) {
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    }
  }

  async function handleCopy() {
    if (!output) {
      return;
    }

    if (copyStatusTimerRef.current) {
      window.clearTimeout(copyStatusTimerRef.current);
    }

    try {
      await navigator.clipboard.writeText(output);
      setCopyStatus(siteConfig.workspace.copySuccessText);
    } catch {
      setCopyStatus(siteConfig.workspace.copyErrorText);
    }

    copyStatusTimerRef.current = window.setTimeout(() => {
      setCopyStatus(siteConfig.workspace.copyText);
      copyStatusTimerRef.current = null;
    }, 1600);
  }

  return (
    <section id="workspace" className="px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold" style={{ color: siteConfig.themeColor }}>
            {siteConfig.description}
          </p>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-normal text-slate-950 dark:text-white sm:text-5xl md:text-6xl">
            {siteConfig.hero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            {siteConfig.hero.subtitle}
          </p>
          <a
            href="#workspace-panel"
            className="mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:scale-[1.02]"
            style={{ backgroundColor: siteConfig.themeColor }}
          >
            {siteConfig.hero.ctaText}
          </a>
        </div>

        <div
          id="workspace-panel"
          className="mt-12 grid gap-4 rounded-[8px] border border-slate-200 bg-white/86 p-3 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/78 sm:p-4 md:grid-cols-2"
        >
          <div className="flex min-h-[360px] flex-col rounded-[8px] border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/60">
            <label htmlFor="prompt-input" className="text-sm font-semibold text-slate-900 dark:text-white">
              {siteConfig.workspace.inputLabel}
            </label>
            <textarea
              id="prompt-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={siteConfig.workspace.inputPlaceholder}
              className="mt-3 min-h-[230px] flex-1 resize-none rounded-[8px] border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-transparent focus:ring-2 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
              style={{ "--tw-ring-color": siteConfig.themeColor } as CSSProperties}
            />
            <button
              type="button"
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="mt-4 inline-flex h-12 items-center justify-center rounded-[8px] px-5 text-sm font-semibold text-white transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:scale-100"
              style={{ backgroundColor: siteConfig.themeColor }}
            >
              {isLoading ? siteConfig.workspace.loadingText : siteConfig.workspace.generateText}
            </button>
          </div>

          <div className="flex min-h-[360px] flex-col rounded-[8px] border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/70">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {siteConfig.workspace.outputLabel}
              </h2>
              <button
                type="button"
                onClick={handleCopy}
                disabled={!output}
                className="h-9 rounded-[8px] border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition-all hover:scale-[1.02] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {copyStatus}
              </button>
            </div>

            <div className="mt-3 flex min-h-[262px] flex-1 rounded-[8px] border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-700 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-200">
              {isLoading ? (
                <div className="flex w-full items-center justify-center text-slate-500 dark:text-slate-400">
                  <span className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-transparent" />
                  {siteConfig.workspace.loadingText}
                </div>
              ) : output ? (
                <pre className="whitespace-pre-wrap break-words font-sans">{output}</pre>
              ) : (
                <p className="text-slate-400 dark:text-slate-500">{siteConfig.workspace.emptyText}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
