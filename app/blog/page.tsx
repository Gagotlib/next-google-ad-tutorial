import Link from "next/link";
import { AdBanner } from "@/components/ads/AdBanner";

const posts = [
  ["ad-lifecycle", "Understanding the ad rendering lifecycle"],
  ["responsive-slots", "Designing responsive ad slots without layout shift"],
  ["consent-basics", "Consent basics for frontend engineers"]
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-5xl font-black text-[#15171a]">Blog route with ads enabled</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[#59636a]">
        This route demonstrates a publisher content surface where ads can be reasonable if they
        are spaced carefully.
      </p>
      <AdBanner placement="header" className="my-8" />
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map(([id, title]) => (
          <Link key={id} href={`/article/${id}`} className="rounded-md border border-[var(--line)] bg-white p-6">
            <h2 className="text-xl font-black text-[#1b1d21]">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-[#667168]">
              Route-based ad configuration can choose article placements without duplicating logic.
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
