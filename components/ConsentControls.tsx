"use client";

import { useAdContext } from "@/providers/AdProvider";

export function ConsentControls() {
  const { consent, setConsent } = useAdContext();

  return (
    <section className="rounded-md border border-[var(--line)] bg-white p-6">
      <h2 className="text-2xl font-black text-[#1b1d21]">Consent state: {consent}</h2>
      <p className="mt-3 text-[#667168]">
        Change the state and watch new ad lifecycle events in the debug panel.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          className="rounded-md bg-[#0f766e] px-4 py-2 text-sm font-bold text-white"
          onClick={() => setConsent("accepted")}
          type="button"
        >
          Accept simulation
        </button>
        <button
          className="rounded-md border border-[#cbd5cc] px-4 py-2 text-sm font-bold text-[#283036]"
          onClick={() => setConsent("rejected")}
          type="button"
        >
          Contextual only
        </button>
      </div>
    </section>
  );
}
