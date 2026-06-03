import Script from "next/script";
import { siteConfig } from "@/config/site";

export function Analytics() {
  const { provider, id, src } = siteConfig.analytics;

  if (provider === "none" || !id) {
    return null;
  }

  if (provider === "umami") {
    if (!src) {
      return null;
    }

    return (
      <Script
        src={src}
        data-website-id={id}
        strategy="afterInteractive"
        async
      />
    );
  }

  if (provider === "baidu") {
    return (
      <Script id="baidu-analytics" strategy="afterInteractive">
        {`
          var _hmt = _hmt || [];
          (function() {
            var hm = document.createElement("script");
            hm.src = "https://hm.baidu.com/hm.js?${id}";
            var s = document.getElementsByTagName("script")[0];
            s.parentNode.insertBefore(hm, s);
          })();
        `}
      </Script>
    );
  }

  return null;
}
