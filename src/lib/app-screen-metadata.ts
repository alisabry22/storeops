import type { Metadata } from "next";
import { SHARE_IMAGES } from "./site";

/**
 * Metadata for the working screens (connect, stores, account). They render a
 * loading state to anyone signed out, so they stay out of search results.
 * robots.txt must keep allowing them: a crawler has to fetch the page to see
 * the noindex.
 */
export function appScreenMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, images: SHARE_IMAGES },
  };
}
