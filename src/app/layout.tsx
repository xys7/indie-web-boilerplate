import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Analytics } from "@/components/analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    images: siteConfig.ogImage ? [siteConfig.ogImage] : undefined,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: siteConfig.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className="min-h-screen font-sans antialiased"
        style={{ "--brand-color": siteConfig.themeColor } as CSSProperties}
      >
        <Analytics />
        {children}
      </body>
    </html>
  );
}
