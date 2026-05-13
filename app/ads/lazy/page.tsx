import { AdBanner } from "@/components/ads/AdBanner";
import { ConceptCard } from "@/components/ConceptCard";
import { LessonShell } from "@/components/LessonShell";

export default function LazyAdsPage() {
  return (
    <LessonShell
      eyebrow="Lesson 3"
      title="Lazy loading ads"
      summary="Intersection Observer lets you reserve a slot now and initialize the ad only when the user is close to seeing it."
    >
      <ConceptCard title="What lazy loading improves">
        <p>
          Ads can add script cost, network requests, and main-thread work. Lazy loading delays
          lower-priority slots so the initial article or application experience can render first.
        </p>
      </ConceptCard>
      <AdBanner placement="header" />
      <div className="rounded-md border border-[var(--line)] bg-white p-6">
        <h2 className="text-2xl font-black text-[#1b1d21]">Scroll classroom</h2>
        <p className="mt-3 text-[#667168]">
          The lazy slot below is not initialized until it enters the observer margin. Watch the
          floating debug panel to see the visible, initialize, request, and render events.
        </p>
        <div className="my-10 grid gap-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <p key={index} className="rounded-md bg-[#f4f7f3] p-5 text-[#667168]">
              Reading block {index + 1}: useful content should load before non-essential ad work.
            </p>
          ))}
        </div>
        <AdBanner placement="in-content" lazy />
      </div>
      <ConceptCard title="Important caveat">
        <p>
          Lazy loading is not a license to stuff a page with ads. It is a performance technique,
          not an ad density strategy.
        </p>
      </ConceptCard>
    </LessonShell>
  );
}
