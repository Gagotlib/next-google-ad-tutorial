import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { AdScript } from "@/components/ads/AdScript";
import { ConsentBanner } from "@/components/ConsentBanner";
import { AdDebugPanel } from "@/components/ads/AdDebugPanel";
import { AdProvider } from "@/providers/AdProvider";

export const metadata: Metadata = {
  title: "Ads Monetization for Frontend Developers",
  description:
    "A Next.js learning playground for understanding AdSense, ad rendering, consent, lazy loading, and performance."
};

const navItems = [
  ["Basics", "/ads/basic"],
  ["Responsive", "/ads/responsive"],
  ["Lazy", "/ads/lazy"],
  ["Performance", "/ads/performance"],
  ["Consent", "/ads/consent"],
  ["Debug", "/ads/debug"],
  ["Blog", "/blog"],
  ["Dashboard", "/dashboard"]
] as const;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AdProvider>
          <AdScript />
          <header className="border-b border-[var(--line)] bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
              <Link href="/" className="max-w-sm">
                <span className="block text-sm font-semibold uppercase text-[var(--accent)]">
                  Next.js AdSense Lab
                </span>
                <span className="block text-xl font-black text-[var(--ink)]">
                  Ads Monetization for Frontend Developers
                </span>
              </Link>
              <nav className="flex flex-wrap gap-2 text-sm font-semibold text-[#485058]">
                {navItems.map(([label, href]) => (
                  <Link
                    key={href}
                    className="rounded-md border border-transparent px-3 py-2 hover:border-[var(--line)] hover:bg-[#f3f5f0]"
                    href={href}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <ConsentBanner />
          <AdDebugPanel />
        </AdProvider>
      </body>
    </html>
  );
}
