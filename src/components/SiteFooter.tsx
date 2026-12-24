import Link from "next/link";
import { isCommunityEdition } from "@/lib/edition";
import { PUBLIC_PAGES, type PublicPage } from "@/lib/public-pages";

const GROUPS: Array<{ heading: string; group: PublicPage["group"] }> = [
  { heading: "Pricing guides", group: "pricing" },
  { heading: "Listings and API", group: "listing" },
];

const linkClass = "inline-flex min-h-8 items-center text-zinc-400 transition hover:text-zinc-100";

/** Footer for every public page. It is the one place that links to all of them. */
export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t border-zinc-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 text-sm sm:grid-cols-3">
        {GROUPS.map(({ heading, group }) => (
          <nav key={group} aria-label={heading}>
            <h2 className="mb-2 font-semibold text-zinc-200">{heading}</h2>
            <ul>
              {PUBLIC_PAGES.filter((page) => page.group === group).map((page) => (
                <li key={page.path}>
                  <Link href={page.path} className={linkClass}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="StoreOps">
          <h2 className="mb-2 font-semibold text-zinc-200">Store<span className="text-emerald-400">Ops</span></h2>
          <ul>
            <li><Link href="/" className={linkClass}>App Store and Google Play pricing tool</Link></li>
            <li><a href="https://github.com/alisabry22/storeops" target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a></li>
            {!isCommunityEdition && (
              <>
                <li><Link href="/terms" className={linkClass}>Terms</Link></li>
                <li><Link href="/privacy" className={linkClass}>Privacy</Link></li>
              </>
            )}
            <li><a href="mailto:support@storeops.dev" className={linkClass}>Support</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
