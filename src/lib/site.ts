/** Canonical site config — single source of truth for SEO surfaces. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.storeops.dev";

export const SITE_NAME = "StoreOps";
/** A page that sets its own `openGraph` drops the inherited share card, so pass this too. */
export const SHARE_IMAGES = [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630 }];
export const SITE_TITLE = "StoreOps: App Store and Google Play Pricing Tool";
export const SITE_DESCRIPTION =
  "Change App Store and Google Play prices in every country from one screen. Preview each change, limit big moves, back up old prices, and verify live.";
