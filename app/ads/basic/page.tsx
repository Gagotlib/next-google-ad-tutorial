import { AdSlot } from "@/components/ads/AdSlot";
import { ConceptCard } from "@/components/ConceptCard";
import { LessonShell } from "@/components/LessonShell";

export default function BasicAdsPage() {
  return (
    <LessonShell
      eyebrow="Lesson 1"
      title="Basic AdSense integration"
      summary="Understand what AdSense does, how the script is loaded, and why ad slots are initialized in the browser."
    >
      <ConceptCard title="What Google AdSense is">
        <p>
          AdSense is an advertising network for publishers. A publisher gives Google a place on
          the page, Google chooses an eligible ad, and the publisher earns money when valid
          impressions or clicks are counted.
        </p>
        <ul>
          <li>CPC means cost per click, where valid user clicks drive revenue.</li>
          <li>CPM means cost per thousand impressions, where counted views drive revenue.</li>
          <li>Contextual ads use page meaning, placement, device, policy, and auction signals.</li>
        </ul>
      </ConceptCard>
      <AdSlot
        placement="header"
        note="The slot reserves height before the simulated creative renders, which helps avoid layout shift."
      />
      <ConceptCard title="The minimum integration shape">
        <p>
          A real integration loads the AdSense script once with Next.js <code>{`<Script />`}</code>,
          renders an <code>{`<ins className="adsbygoogle" />`}</code> node on the client, and then
          calls <code>window.adsbygoogle.push({})</code> after the DOM element exists.
        </p>
        <p>
          This project uses a fake publisher id, so it teaches the lifecycle without creating real
          traffic, impressions, or clicks.
        </p>
      </ConceptCard>
    </LessonShell>
  );
}
