import { ConceptCard } from "@/components/ConceptCard";
import { ConsentControls } from "@/components/ConsentControls";
import { LessonShell } from "@/components/LessonShell";
import { AdBanner } from "@/components/ads/AdBanner";

export default function ConsentAdsPage() {
  return (
    <LessonShell
      eyebrow="Lesson 5"
      title="Consent and privacy basics"
      summary="Ad systems care about consent because personalization, cookies, and regional privacy laws change what data may be used."
    >
      <ConceptCard title="The privacy model in this project">
        <p>
          This playground only stores a local consent choice. It does not implement behavioral
          tracking, user profiling, fingerprinting, or real ad personalization.
        </p>
        <ul>
          <li>Accepted means the simulated request logs a personalized-ready path.</li>
          <li>Rejected means the simulated request stays contextual-only.</li>
          <li>Unknown means ad slots wait instead of guessing.</li>
        </ul>
      </ConceptCard>
      <ConsentControls />
      <AdBanner placement="in-content" />
      <ConceptCard title="GDPR basics for frontend developers">
        <p>
          In real products, consent management should be handled with legal guidance and a proper
          consent management platform. The frontend responsibility is to honor the resulting state,
          avoid premature tags, and keep data flows understandable.
        </p>
      </ConceptCard>
    </LessonShell>
  );
}
