import Link from "next/link";
import { AdBanner } from "@/components/ads/AdBanner";
import { lessonLinks } from "@/lib/course";

const concepts = [
  ["Ad request", "The browser asks the ad network for a creative that can fit a slot."],
  ["Auction", "Eligible advertisers compete in milliseconds based on context, bid, and policy."],
  ["Impression", "An ad was rendered or viewable enough to be counted by the platform."],
  ["CPC vs CPM", "CPC pays on valid clicks. CPM pays per thousand counted impressions."]
];

export default function Home() {
  return (
    <>
      <section className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-[var(--accent)]">
              Educational monetization playground
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-black leading-[1.02] text-[#15171a] md:text-7xl">
              Learn how ads behave inside a modern Next.js app.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#59636a]">
              This project explains AdSense concepts, client-side rendering, responsive
              placements, lazy loading, route rules, consent, and performance tradeoffs with
              working examples.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="rounded-md bg-[#0f766e] px-5 py-3 text-sm font-bold text-white"
                href="/ads/basic"
              >
                Start the course
              </Link>
              <Link
                className="rounded-md border border-[#cbd5cc] px-5 py-3 text-sm font-bold text-[#283036]"
                href="/ads/debug"
              >
                Open lifecycle demo
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            <AdBanner placement="header" />
            <div className="grid grid-cols-2 gap-3">
              {concepts.map(([title, body]) => (
                <div key={title} className="rounded-md border border-[var(--line)] bg-[#f8faf7] p-4">
                  <h2 className="font-black text-[#1b1d21]">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#667168]">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lessonLinks.map((lesson) => (
            <Link
              key={lesson.href}
              className="rounded-md border border-[var(--line)] bg-white p-6 hover:border-[#0f766e]"
              href={lesson.href}
            >
              <h2 className="text-xl font-black text-[#1b1d21]">{lesson.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#667168]">{lesson.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
