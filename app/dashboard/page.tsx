import { AdBanner } from "@/components/ads/AdBanner";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-5xl font-black text-[#15171a]">Dashboard route with ads disabled</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[#59636a]">
        Product dashboards often disable ads because users are trying to complete a focused task.
        The same reusable component renders a disabled state on this route.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {["Revenue", "Viewability", "Consent rate"].map((metric, index) => (
          <section key={metric} className="rounded-md border border-[var(--line)] bg-white p-6">
            <p className="text-sm font-bold uppercase text-[var(--accent)]">
              {metric}
            </p>
            <p className="mt-4 text-4xl font-black text-[#1b1d21]">
              {index === 0 ? "$0.00" : index === 1 ? "68%" : "72%"}
            </p>
            <p className="mt-2 text-sm text-[#667168]">Simulated analytics for learning only.</p>
          </section>
        ))}
      </div>
      <AdBanner placement="sidebar" className="mt-8 max-w-sm" />
    </div>
  );
}
