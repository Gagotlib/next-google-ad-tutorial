export type AdPlacement =
  | "header"
  | "sidebar"
  | "in-content"
  | "mobile-sticky"
  | "footer"
  | "debug"
  | "article";

export type AdSlotConfig = {
  id: string;
  placement: AdPlacement;
  label: string;
  slot: string;
  format: "auto" | "fluid" | "rectangle" | "leaderboard" | "skyscraper";
  width: number;
  height: number;
  responsive: boolean;
  description: string;
};

export const ADSENSE_CLIENT_ID = "ca-pub-0000000000000000";

export const adSlots: Record<AdPlacement, AdSlotConfig> = {
  header: {
    id: "header-learning-ad",
    placement: "header",
    label: "Header leaderboard",
    slot: "1000000001",
    format: "leaderboard",
    width: 970,
    height: 90,
    responsive: true,
    description: "A wide placement that works best when layout reserves vertical space."
  },
  sidebar: {
    id: "sidebar-learning-ad",
    placement: "sidebar",
    label: "Sidebar rectangle",
    slot: "1000000002",
    format: "rectangle",
    width: 300,
    height: 250,
    responsive: false,
    description: "A stable desktop placement next to long-form content."
  },
  "in-content": {
    id: "in-content-learning-ad",
    placement: "in-content",
    label: "In-content responsive ad",
    slot: "1000000003",
    format: "fluid",
    width: 728,
    height: 180,
    responsive: true,
    description: "A contextual unit placed between sections without interrupting the task."
  },
  "mobile-sticky": {
    id: "mobile-sticky-learning-ad",
    placement: "mobile-sticky",
    label: "Sticky mobile anchor",
    slot: "1000000004",
    format: "auto",
    width: 360,
    height: 64,
    responsive: true,
    description: "A compact mobile example that must respect tap targets and content visibility."
  },
  footer: {
    id: "footer-learning-ad",
    placement: "footer",
    label: "Footer ad",
    slot: "1000000005",
    format: "leaderboard",
    width: 728,
    height: 90,
    responsive: true,
    description: "A low-risk placement after the primary content."
  },
  debug: {
    id: "debug-learning-ad",
    placement: "debug",
    label: "Debug ad",
    slot: "1000000006",
    format: "rectangle",
    width: 336,
    height: 280,
    responsive: false,
    description: "A slot used to watch lifecycle events in the debug panel."
  },
  article: {
    id: "article-learning-ad",
    placement: "article",
    label: "Article contextual unit",
    slot: "1000000007",
    format: "fluid",
    width: 728,
    height: 160,
    responsive: true,
    description: "A route-based slot for article pages."
  }
};

export const adsDisabledRoutes = ["/dashboard"];

export function shouldShowAdsForPath(pathname: string) {
  return !adsDisabledRoutes.some((route) => pathname.startsWith(route));
}
