"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

export type ConsentState = "unknown" | "accepted" | "rejected";

export type AdEvent = {
  id: string;
  slotId: string;
  type:
    | "script-load"
    | "consent-change"
    | "initialize"
    | "request"
    | "render"
    | "visible"
    | "blocked";
  message: string;
  createdAt: string;
};

type AdContextValue = {
  consent: ConsentState;
  setConsent: (value: ConsentState) => void;
  events: AdEvent[];
  addEvent: (event: Omit<AdEvent, "id" | "createdAt">) => void;
  clearEvents: () => void;
};

const AdContext = createContext<AdContextValue | null>(null);

const storageKey = "ads-lab-consent";

export function AdProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsentState] = useState<ConsentState>("unknown");
  const [events, setEvents] = useState<AdEvent[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(storageKey) as ConsentState | null;
      if (saved === "accepted" || saved === "rejected") {
        setConsentState(saved);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const addEvent = useCallback((event: Omit<AdEvent, "id" | "createdAt">) => {
    setEvents((current) => [
      {
        ...event,
        id: crypto.randomUUID(),
        createdAt: new Date().toLocaleTimeString()
      },
      ...current
    ].slice(0, 24));
  }, []);

  const setConsent = useCallback(
    (value: ConsentState) => {
      window.localStorage.setItem(storageKey, value);
      setConsentState(value);
      addEvent({
        type: "consent-change",
        slotId: "consent",
        message:
          value === "accepted"
            ? "Personalization simulation accepted."
            : "Ads remain contextual-only in this simulation."
      });
    },
    [addEvent]
  );

  const clearEvents = useCallback(() => setEvents([]), []);

  const value = useMemo(
    () => ({ consent, setConsent, events, addEvent, clearEvents }),
    [addEvent, clearEvents, consent, events, setConsent]
  );

  return <AdContext.Provider value={value}>{children}</AdContext.Provider>;
}

export function useAdContext() {
  const value = useContext(AdContext);
  if (!value) {
    throw new Error("useAdContext must be used within AdProvider");
  }
  return value;
}
