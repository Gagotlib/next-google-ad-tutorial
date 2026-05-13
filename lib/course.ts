export type LessonLink = {
  title: string;
  href: string;
  summary: string;
};

export const lessonLinks: LessonLink[] = [
  {
    title: "Basic AdSense integration",
    href: "/ads/basic",
    summary: "Load the script once, render ads on the client, and keep server output stable."
  },
  {
    title: "Responsive ads",
    href: "/ads/responsive",
    summary: "Reserve layout space and adapt slots to mobile, tablet, and desktop."
  },
  {
    title: "Lazy loading",
    href: "/ads/lazy",
    summary: "Use Intersection Observer to delay ad initialization until it is useful."
  },
  {
    title: "Performance",
    href: "/ads/performance",
    summary: "Compare good and bad patterns for CLS, hydration, and script loading."
  },
  {
    title: "Consent and privacy",
    href: "/ads/consent",
    summary: "Simulate consent decisions without building shady tracking behavior."
  },
  {
    title: "Ad lifecycle debug",
    href: "/ads/debug",
    summary: "Watch script, initialization, request, render, and visibility events."
  }
];
