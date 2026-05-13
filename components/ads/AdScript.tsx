"use client";

import Script from "next/script";
import { ADSENSE_CLIENT_ID } from "@/lib/ad-config";
import { useAdContext } from "@/providers/AdProvider";

export function AdScript() {
  const { addEvent } = useAdContext();

  return (
    <Script
      id="adsense-script"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
      onLoad={() =>
        addEvent({
          type: "script-load",
          slotId: "global",
          message: "AdSense script loaded after hydration."
        })
      }
      onError={() =>
        addEvent({
          type: "blocked",
          slotId: "global",
          message: "Script did not load. That is expected with fake IDs or blockers."
        })
      }
    />
  );
}
