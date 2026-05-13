"use client";

import { useAdContext } from "@/providers/AdProvider";

export function ConsentBanner() {
  const { consent, setConsent } = useAdContext();

  if (consent !== "unknown") {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#cbd5cc] bg-white p-4 shadow-2xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-base font-black text-[#1b1d21]">Consent simulation</h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-[#667168]">
            This playground stores only your choice in localStorage. It does not track you,
            fingerprint you, or generate real ad traffic.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-md border border-[#ccd6ce] px-4 py-2 text-sm font-bold text-[#283036]"
            onClick={() => setConsent("rejected")}
            type="button"
          >
            Contextual only
          </button>
          <button
            className="rounded-md bg-[#0f766e] px-4 py-2 text-sm font-bold text-white"
            onClick={() => setConsent("accepted")}
            type="button"
          >
            Accept simulation
          </button>
        </div>
      </div>
    </div>
  );
}
