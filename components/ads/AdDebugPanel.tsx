"use client";

import { useState } from "react";
import { useAdContext } from "@/providers/AdProvider";

export function AdDebugPanel() {
  const [open, setOpen] = useState(false);
  const { events, clearEvents } = useAdContext();

  return (
    <aside className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]">
      <button
        className="rounded-md bg-[#123c38] px-4 py-3 text-sm font-bold text-white shadow-lg"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        Ad debug ({events.length})
      </button>
      {open ? (
        <div className="mt-3 max-h-[70vh] w-[380px] max-w-full overflow-auto rounded-md border border-[#cbd5cc] bg-white p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-sm font-black text-[#1b1d21]">Lifecycle events</h2>
            <button
              className="rounded-md border border-[#d4ddd4] px-2 py-1 text-xs font-bold text-[#485058]"
              onClick={clearEvents}
              type="button"
            >
              Clear
            </button>
          </div>
          <ol className="space-y-3">
            {events.length === 0 ? (
              <li className="text-sm text-[#667168]">No ad events yet.</li>
            ) : (
              events.map((event) => (
                <li key={event.id} className="rounded-md bg-[#f4f7f3] p-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase text-[#0f766e]">
                    <span>{event.type}</span>
                    <time>{event.createdAt}</time>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#283036]">{event.slotId}</p>
                  <p className="mt-1 text-sm leading-5 text-[#667168]">{event.message}</p>
                </li>
              ))
            )}
          </ol>
        </div>
      ) : null}
    </aside>
  );
}
