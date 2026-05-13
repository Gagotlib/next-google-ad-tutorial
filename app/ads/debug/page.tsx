import { AdBanner } from "@/components/ads/AdBanner";
import { ConceptCard } from "@/components/ConceptCard";
import { LessonShell } from "@/components/LessonShell";

export default function DebugAdsPage() {
  return (
    <LessonShell
      eyebrow="Lesson 6"
      title="Ad rendering lifecycle"
      summary="Follow an ad from script loading through client initialization, request, render, and visibility events."
    >
      <ConceptCard title="Lifecycle steps">
        <ul>
          <li>The global script loads after hydration.</li>
          <li>The ad component mounts in the browser.</li>
          <li>The slot waits for consent and viewport conditions.</li>
          <li>The component calls <code>window.adsbygoogle.push({})</code>.</li>
          <li>The network would normally return a creative iframe.</li>
        </ul>
      </ConceptCard>
      <div className="grid gap-6 lg:grid-cols-2">
        <AdBanner placement="debug" />
        <AdBanner placement="in-content" lazy />
      </div>
      <ConceptCard title="SSR vs CSR">
        <p>
          Server components can decide where an ad belongs, but the real ad initialization belongs
          in a client component because the browser owns <code>window</code>, DOM insertion,
          observers, and third-party scripts.
        </p>
      </ConceptCard>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-md border border-red-200 bg-white p-6">
          <h2 className="text-2xl font-black text-[#1b1d21]">Broken SSR idea</h2>
          <p className="mt-3 text-[#667168]">
            This is the shape to avoid. A server component cannot safely touch browser globals.
          </p>
          <pre className="mt-4 overflow-auto rounded-md bg-[#2a1f1f] p-4 text-sm text-[#ffe8e8]">
            <code>{`export function ServerAd() {
  window.adsbygoogle.push({});
  return <ins className="adsbygoogle" />;
}`}</code>
          </pre>
        </section>
        <section className="rounded-md border border-emerald-200 bg-white p-6">
          <h2 className="text-2xl font-black text-[#1b1d21]">Correct CSR shape</h2>
          <p className="mt-3 text-[#667168]">
            Render the slot after mount, then initialize the ad from an effect or hook.
          </p>
          <pre className="mt-4 overflow-auto rounded-md bg-[#172421] p-4 text-sm text-[#e6fff8]">
            <code>{`"use client";

useEffect(() => {
  window.adsbygoogle = window.adsbygoogle || [];
  window.adsbygoogle.push({});
}, []);`}</code>
          </pre>
        </section>
      </div>
    </LessonShell>
  );
}
