import type { Metadata } from "next";
import { SHARE_IMAGES, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "./site";

/**
 * Every indexable page except the legal ones, in one list. Metadata, the
 * sitemap, breadcrumbs, and the footer links all read from here, so a page
 * cannot be published without a link to it.
 *
 * `updated` is the day the visible content last changed. Edit it by hand with
 * the copy; never derive it from the build time.
 */
export interface PublicPage {
  path: string;
  /** Without the brand, which the root layout appends. Keep under 50 characters. */
  title: string;
  description: string;
  /** Link text in the footer and breadcrumb. */
  label: string;
  group: "home" | "pricing" | "listing";
  updated: string;
}

export const PUBLIC_PAGES: PublicPage[] = [
  {
    path: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    label: "StoreOps",
    group: "home",
    updated: "2026-12-24",
  },
  {
    path: "/google-play-bulk-pricing",
    title: "Google Play Pricing by Country: How to Bulk Edit",
    description:
      "How Google Play country pricing works: local price conversion, minimum prices, bulk edit steps in Play Console, and how to set a price per country.",
    label: "Google Play pricing by country",
    group: "pricing",
    updated: "2026-12-24",
  },
  {
    path: "/app-store-connect-pricing",
    title: "App Store Connect Pricing: Edit 175 Countries",
    description:
      "How App Store Connect sets prices in 175 countries, what Apple adjusts for you, and how to change app and in-app purchase prices per country in bulk.",
    label: "App Store Connect pricing",
    group: "pricing",
    updated: "2026-12-24",
  },
  {
    path: "/subscription-pricing",
    title: "App Store Subscription Pricing by Country",
    description:
      "Change App Store subscription prices by country and see what happens to current subscribers: price increases, decreases, consent, and scheduling.",
    label: "App Store subscription pricing",
    group: "pricing",
    updated: "2026-12-24",
  },
  {
    path: "/cross-platform-app-pricing",
    title: "Keep App Store and Google Play Prices in Line",
    description:
      "Keep iOS and Android prices in line in every country. See why the two stores drift apart and how to review and update both from one workflow.",
    label: "App Store and Google Play together",
    group: "pricing",
    updated: "2026-12-24",
  },
  {
    path: "/csv-import",
    title: "Import App Store and Google Play Prices by CSV",
    description:
      "Update App Store and Google Play country prices from a spreadsheet. See the CSV format, how prices are checked, and what you review before applying.",
    label: "CSV price import",
    group: "pricing",
    updated: "2026-12-24",
  },
  {
    path: "/metadata-tool",
    title: "App Store Metadata Editor for Every Language",
    description:
      "Edit App Store descriptions, keywords, promotional text, and What's New for every language on one screen, with character limits checked as you type.",
    label: "App Store metadata editor",
    group: "listing",
    updated: "2026-12-24",
  },
  {
    path: "/localization",
    title: "App Store Localization: All 50 Languages",
    description:
      "The 50 languages App Store Connect supports, which listing fields you can translate, and how to manage every localization from a single screen.",
    label: "App Store localization",
    group: "listing",
    updated: "2026-12-24",
  },
  {
    path: "/asc-api",
    title: "App Store Connect API Tool, No Code Needed",
    description:
      "Use the App Store Connect API without writing code. Manage prices, subscriptions, and listing text in the browser while your .p8 key stays with you.",
    label: "App Store Connect API tool",
    group: "listing",
    updated: "2026-12-24",
  },
  {
    path: "/asc-automation",
    title: "App Store Connect Automation vs fastlane",
    description:
      "When to use fastlane and when to use StoreOps for App Store Connect automation: builds, uploads, country prices, subscriptions, and listing text.",
    label: "Automation: fastlane or StoreOps",
    group: "listing",
    updated: "2026-12-24",
  },
];

export function publicPage(path: string): PublicPage {
  const page = PUBLIC_PAGES.find((item) => item.path === path);
  if (!page) throw new Error(`${path} is missing from PUBLIC_PAGES.`);
  return page;
}

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function pageMetadata(path: string): Metadata {
  const { title, description } = publicPage(path);
  return {
    // The homepage title already carries the brand.
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: absoluteUrl(path),
      title,
      description,
      images: SHARE_IMAGES,
    },
  };
}
