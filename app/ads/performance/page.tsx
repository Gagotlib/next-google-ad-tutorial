import { AdBanner } from "@/components/ads/AdBanner";
import { ConceptCard } from "@/components/ConceptCard";
import { LessonShell } from "@/components/LessonShell";

export default function PerformanceAdsPage() {
  return (
    <LessonShell
      eyebrow="Lesson 4"
      title="Performance implications"
      summary="Ads can affect script loading, hydration, layout stability, and network contention. The app architecture should make those costs explicit."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <ConceptCard title="Good implementation">
          <ul>
            <li>Load the global script once with <code>afterInteractive</code>.</li>
            <li>Render ad DOM from client components.</li>
            <li>Reserve dimensions before requesting an ad.</li>
            <li>Lazy load below-the-fold placements.</li>
            <li>Disable ads on product surfaces where they hurt the task.</li>
          </ul>
        </ConceptCard>
        <ConceptCard title="Bad implementation">
          <ul>
            <li>Inject the AdSense script in every ad component.</li>
            <li>Let ad iframes determine layout height after content loads.</li>
            <li>Initialize slots during server render.</li>
            <li>Place sticky ads over navigation or primary buttons.</li>
            <li>Refresh slots aggressively without a valid product reason.</li>
          </ul>
        </ConceptCard>
      </div>
      <AdBanner placement="in-content" lazy />
      <ConceptCard title="What to measure">
        <p>
          Watch Core Web Vitals, long tasks, script transfer size, layout shifts, and ad visibility.
          Monetization work is frontend performance work with money attached.
        </p>
      </ConceptCard>
    </LessonShell>
  );
}
