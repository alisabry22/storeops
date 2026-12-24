import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import nextConfig from "../../next.config";
import { appScreenMetadata } from "./app-screen-metadata";
import { absoluteUrl, pageMetadata, PUBLIC_PAGES } from "./public-pages";
import { SITE_NAME, SITE_URL } from "./site";

const APP_DIR = join(process.cwd(), "src/app");
const APP_SCREENS = ["account", "apps", "connect", "play"];
const LEGAL_PAGES = ["privacy", "terms"];

describe("public pages", () => {
  it("lists every page in src/app, and only pages that exist", () => {
    const routes = readdirSync(APP_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && existsSync(join(APP_DIR, entry.name, "page.tsx")))
      .map((entry) => entry.name)
      .filter((name) => !APP_SCREENS.includes(name) && !LEGAL_PAGES.includes(name))
      .map((name) => `/${name}`);
    expect(PUBLIC_PAGES.map((page) => page.path).sort()).toEqual(["/", ...routes].sort());
  });

  it("keeps titles and descriptions unique and short enough for search results", () => {
    for (const page of PUBLIC_PAGES) {
      const rendered = page.path === "/" ? page.title : `${page.title} — ${SITE_NAME}`;
      expect(rendered.length, `${page.path} title`).toBeLessThanOrEqual(60);
      expect(page.description.length, `${page.path} description`).toBeGreaterThanOrEqual(110);
      expect(page.description.length, `${page.path} description`).toBeLessThanOrEqual(155);
    }
    expect(new Set(PUBLIC_PAGES.map((page) => page.title)).size).toBe(PUBLIC_PAGES.length);
    expect(new Set(PUBLIC_PAGES.map((page) => page.description)).size).toBe(PUBLIC_PAGES.length);
  });

  it("gives each page its own canonical URL", () => {
    expect(pageMetadata("/").alternates?.canonical).toBe(SITE_URL);
    expect(pageMetadata("/asc-api").alternates?.canonical).toBe(`${SITE_URL}/asc-api`);
  });

  it("builds the sitemap from content dates, not the build time", () => {
    const entries = sitemap();
    expect(entries.map((entry) => entry.url)).toEqual(PUBLIC_PAGES.map((page) => absoluteUrl(page.path)));
    for (const entry of entries) expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("app screens", () => {
  it("are marked noindex and stay crawlable so the tag can be read", () => {
    expect(appScreenMetadata("Title", "Description").robots).toMatchObject({ index: false });
    for (const screen of APP_SCREENS) expect(existsSync(join(APP_DIR, screen, "layout.tsx"))).toBe(true);
    const { rules } = robots();
    expect(Array.isArray(rules) ? rules : rules.disallow).toEqual(["/api/"]);
  });
});

describe("merged pages", () => {
  it("redirect permanently to a page that exists", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const paths = PUBLIC_PAGES.map((page) => page.path);
    expect(redirects.length).toBeGreaterThan(0);
    for (const rule of redirects as Array<{ source: string; destination: string; permanent: boolean }>) {
      expect(rule.permanent).toBe(true);
      expect(paths).toContain(rule.destination);
      expect(paths).not.toContain(rule.source);
    }
  });
});
