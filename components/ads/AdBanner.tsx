"use client";

import { usePathname } from "next/navigation";
import { useId } from "react";
import { adSlots, type AdPlacement, shouldShowAdsForPath } from "@/lib/ad-config";
import { useAdSense } from "@/hooks/useAdSense";

type AdBannerProps = {
  placement: AdPlacement;
  lazy?: boolean;
  className?: string;
  showTeachingNotes?: boolean;
};

export function AdBanner({
  placement,
  lazy = false,
  className = "",
  showTeachingNotes = true
}: AdBannerProps) {
  const config = adSlots[placement];
  const pathname = usePathname();
  const reactId = useId();
  const enabled = shouldShowAdsForPath(pathname);
  const { elementRef, isNearViewport, isRendered, waitingForConsent } = useAdSense({
    slotId: config.id,
    enabled,
    lazy
  });

  const minHeight = config.responsive
    ? `clamp(${Math.min(config.height, 72)}px, 18vw, ${config.height}px)`
    : `${config.height}px`;

  return (
    <section className={className} aria-label={`${config.label} educational ad slot`}>
      <div
        ref={elementRef}
        className="relative overflow-hidden rounded-md border border-dashed border-[#9aa59b] bg-[#f8faf7]"
        style={{ minHeight }}
      >
        <ins
          id={`${config.id}-${reactId}`}
          className="adsbygoogle block h-full w-full"
          style={{ display: "block", minHeight }}
          data-ad-client="ca-pub-0000000000000000"
          data-ad-slot={config.slot}
          data-ad-format={config.format}
          data-full-width-responsive={config.responsive ? "true" : "false"}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
          <span className="rounded-full bg-[#d9f0ec] px-3 py-1 text-xs font-bold uppercase text-[#0f766e]">
            {config.label}
          </span>
          <strong className="text-sm text-[#283036]">
            {!enabled
              ? "Ads disabled on this route"
              : waitingForConsent
                ? "Waiting for consent choice"
                : lazy && !isNearViewport
                  ? "Lazy slot reserved"
                  : isRendered
                    ? "Ad creative rendered"
                    : "Requesting ad"}
          </strong>
          {showTeachingNotes ? (
            <p className="max-w-xl text-xs leading-5 text-[#667168]">{config.description}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
