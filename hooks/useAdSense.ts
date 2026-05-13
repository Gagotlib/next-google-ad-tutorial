"use client";

import { useEffect, useRef, useState } from "react";
import { useAdContext } from "@/providers/AdProvider";

type UseAdSenseOptions = {
  slotId: string;
  enabled: boolean;
  lazy?: boolean;
  rootMargin?: string;
};

export function useAdSense({
  slotId,
  enabled,
  lazy = false,
  rootMargin = "240px"
}: UseAdSenseOptions) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const initializedRef = useRef(false);
  const [isNearViewport, setIsNearViewport] = useState(!lazy);
  const [isRendered, setIsRendered] = useState(false);
  const { addEvent, consent } = useAdContext();

  useEffect(() => {
    const element = elementRef.current;
    if (!lazy || !element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          addEvent({
            type: "visible",
            slotId,
            message: "Slot entered the lazy-load threshold."
          });
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [addEvent, lazy, rootMargin, slotId]);

  useEffect(() => {
    if (!enabled || !isNearViewport || initializedRef.current) {
      return;
    }

    if (consent === "unknown") {
      addEvent({
        type: "blocked",
        slotId,
        message: "Waiting for the learner to choose a consent state."
      });
      return;
    }

    initializedRef.current = true;
    addEvent({
      type: "initialize",
      slotId,
      message: "Client component initialized the ad slot."
    });

    // AdSense examples call window.adsbygoogle.push({}) after the <ins> node exists.
    // This project keeps it educational and uses fake publisher IDs by default.
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});

    addEvent({
      type: "request",
      slotId,
      message:
        consent === "accepted"
          ? "Simulated ad request with consent accepted."
          : "Simulated contextual-only ad request after consent rejection."
    });

    const timer = window.setTimeout(() => {
      setIsRendered(true);
      addEvent({
        type: "render",
        slotId,
        message: "Creative placeholder rendered after the simulated network step."
      });
    }, 700);

    return () => window.clearTimeout(timer);
  }, [addEvent, consent, enabled, isNearViewport, slotId]);

  return {
    elementRef,
    isNearViewport,
    isRendered,
    waitingForConsent: consent === "unknown"
  };
}
