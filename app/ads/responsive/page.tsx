import { AdBanner } from "@/components/ads/AdBanner";
import { ConceptCard } from "@/components/ConceptCard";
import { LessonShell } from "@/components/LessonShell";

export default function ResponsiveAdsPage() {
  return (
    <LessonShell
      eyebrow="Lesson 2"
      title="Responsive ads and CLS"
      summary="Responsive ad units adapt to available space, but the layout still needs reserved dimensions to avoid content jumps."
    >
      <ConceptCard title="Why responsive ads matter">
        <p>
          Mobile pages rarely have room for desktop leaderboard ads. Responsive units let the ad
          network pick an appropriate creative size while the application owns the container.
        </p>
        <ul>
          <li>Use fluid containers for article-width placements.</li>
          <li>Reserve a minimum height so text below the ad does not jump.</li>
          <li>Avoid hiding important controls behind sticky mobile ads.</li>
        </ul>
      </ConceptCard>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-md border border-[var(--line)] bg-white p-5">
          <h2 className="text-xl font-black text-[#1b1d21]">Fluid in-content unit</h2>
          <p className="mt-2 text-sm leading-6 text-[#667168]">
            This placement uses responsive metadata and a clamped minimum height.
          </p>
          <AdBanner placement="in-content" className="mt-5" />
        </div>
        <div className="rounded-md border border-[var(--line)] bg-white p-5">
          <h2 className="text-xl font-black text-[#1b1d21]">Fixed sidebar unit</h2>
          <p className="mt-2 text-sm leading-6 text-[#667168]">
            Fixed slots are predictable but should be limited to layouts that can support them.
          </p>
          <AdBanner placement="sidebar" className="mt-5" />
        </div>
      </div>
      <div className="rounded-md border border-[var(--line)] bg-white p-5">
        <h2 className="text-xl font-black text-[#1b1d21]">Sticky mobile placement simulation</h2>
        <p className="mt-2 text-sm leading-6 text-[#667168]">
          Sticky mobile ads need compact dimensions and clear spacing so they do not hide primary
          controls. This example is rendered inline for learning instead of attaching itself to
          your viewport.
        </p>
        <AdBanner placement="mobile-sticky" className="mt-5 max-w-md" />
      </div>
      <ConceptCard title="Good responsive rule of thumb">
        <p>
          The page should remain usable before the ad script loads, while the ad is requesting,
          and after a creative appears. If those three states are stable, the ad unit is usually
          healthier for both users and Core Web Vitals.
        </p>
      </ConceptCard>
    </LessonShell>
  );
}
