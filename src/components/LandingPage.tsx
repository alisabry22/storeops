"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, useUser } from "@clerk/nextjs";
import { useCredentials } from "@/lib/store";
import {
  LIFETIME_FULL_PRICE,
  LIFETIME_PRICE,
  YEARLY_PRICE,
  useCheckoutUrls,
} from "@/lib/license";
import { isCommunityEdition } from "@/lib/edition";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const clerkEnabled =
  !isCommunityEdition && !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

function StoreCta({ href, label, primary = false }: { href: string; label: string; primary?: boolean }) {
  const className = primary
    ? "btn-glow inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
    : "inline-flex min-h-11 items-center justify-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-emerald-600 hover:text-emerald-300";
  if (!clerkEnabled) return <Link href={href} className={className}>{label}</Link>;
  return <GatedCta href={href} label={label} className={className} />;
}

function GatedCta({ href, label, className }: { href: string; label: string; className: string }) {
  const { isSignedIn, isLoaded } = useUser();
  if (isLoaded && !isSignedIn) {
    return (
      <SignUpButton mode="modal" forceRedirectUrl={href}>
        <button className={className}>{label}</button>
      </SignUpButton>
    );
  }
  return <Link href={href} className={className}>{label}</Link>;
}

function OpenAppLink() {
  return (
    <Link href="/apps" className="rounded-md bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300">
      Open StoreOps
    </Link>
  );
}

function HomeNav({ connected }: { connected: boolean }) {
  if (!clerkEnabled) return connected ? <OpenAppLink /> : <StoreCta href="/connect" label="Connect a store" />;
  return <ClerkNav connected={connected} />;
}

function ClerkNav({ connected }: { connected: boolean }) {
  const { isSignedIn, isLoaded } = useUser();
  if (!isLoaded) return null;
  if (isSignedIn || connected) return <OpenAppLink />;
  return (
    <SignInButton mode="modal">
      <button className="text-sm text-zinc-300 transition hover:text-emerald-300">Sign in</button>
    </SignInButton>
  );
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

function offer(name: string, price: string) {
  return { "@type": "Offer", name, price: price.replace(/[^0-9.]/g, ""), priceCurrency: "USD" };
}

/** Site identity, defined once here. Offers mirror the plans shown in #pricing. */
function structuredData(lifetimeOffered: boolean) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/apple-icon`,
        email: "support@storeops.dev",
        sameAs: ["https://github.com/alisabry22/storeops"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: "storeops.dev",
        url: SITE_URL,
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        publisher: { "@id": ORGANIZATION_ID },
        offers: isCommunityEdition
          ? [offer("Community", "0")]
          : [
              offer("Free", "0"),
              offer("Pro", YEARLY_PRICE),
              ...(lifetimeOffered ? [offer("Lifetime", LIFETIME_PRICE)] : []),
            ],
      },
    ],
  };
}

const PRICE_ROWS = [
  { flag: "🇺🇸", market: "United States", current: "$29.99", next: "$29.99", movement: "Anchor · 37% annual savings" },
  { flag: "🇪🇬", market: "Egypt", current: "E£699", next: "E£499", movement: "−28.6% · capped" },
  { flag: "🇮🇳", market: "India", current: "₹1,999", next: "₹1,499", movement: "−25.0% · capped" },
  { flag: "🇩🇪", market: "Germany", current: "€29.99", next: "€32.99", movement: "+10.0% · cohort preserved" },
];

function PricingCommandSurface() {
  return (
    <div className="command-surface relative overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#0b0d0c] shadow-[0_36px_100px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3 sm:px-5">
        <div>
          <p className="text-sm font-semibold text-zinc-100">Verified pricing diff</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">Monthly + Yearly · Apple &amp; Google</p>
        </div>
        <span className="rounded-full border border-emerald-900 bg-emerald-950/60 px-2.5 py-1 font-mono text-[10px] text-emerald-300">175 storefronts</span>
      </div>
      <div className="grid grid-cols-[1fr_auto_auto] border-b border-zinc-800 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-600 sm:px-5">
        <span>Storefront</span><span className="w-24 text-right">Live now</span><span className="w-24 text-right">Will apply</span>
      </div>
      <div>
        {PRICE_ROWS.map((row, index) => (
          <div key={row.market} className="price-command-row grid grid-cols-[1fr_auto_auto] items-center border-b border-zinc-900 px-4 py-3.5 sm:px-5" style={{ animationDelay: `${420 + index * 180}ms` }}>
            <div className="min-w-0">
              <p className="truncate text-sm text-zinc-200"><span className="mr-2">{row.flag}</span>{row.market}</p>
              <p className="mt-1 font-mono text-[10px] text-zinc-600">{row.movement}</p>
            </div>
            <span className="w-24 text-right font-mono text-xs text-zinc-500">{row.current}</span>
            <span className="w-24 text-right font-mono text-xs font-medium text-emerald-300">{row.next}</span>
          </div>
        ))}
      </div>
      <div className="grid gap-px bg-zinc-800 sm:grid-cols-3">
        {[
          ["01", "Movement capped", "Blocks pricing spikes"],
          ["02", "Snapshot saved", "Full pre-write backup"],
          ["03", "Store verified", "Re-read live & matched"],
        ].map(([number, title, detail], index) => (
          <div key={number} className="workflow-state bg-zinc-950 px-4 py-3" style={{ animationDelay: `${1.25 + index * 0.45}s` }}>
            <p className="font-mono text-[10px] text-emerald-500">{number}</p>
            <p className="mt-1 text-xs font-medium text-zinc-200">{title}</p>
            <p className="mt-0.5 text-[10px] text-zinc-600">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const OPERATIONS = [
  ["Monthly + yearly drift", "Price both plans together, keep annual savings intact", "Stop breaking yearly-vs-monthly ratios after store-tier rounding. Review both plans side by side across every country before anything touches production."],
  ["Live subscription risk", "Know who gets repriced before anything goes live", "Separate new-buyer pricing from existing subscriber cohorts, Apple price preservation, and Google base-plan rules instead of guessing what the console will trigger."],
  ["Zero native undo", "Every write is capped, snapshotted, and re-verified", "Enforce a max movement cap per territory, save the complete live grid first, and verify accepted prices from the store after applying. Restore Google grids or schedule corrective Apple changes."],
  ["Two consoles, dozens of languages", "Push localized listings and What’s New in one pass", "Edit App Store and Google Play descriptions, promotional text, keywords, and release notes from one reviewed diff instead of risking copy-paste mistakes across dozens of tabs."],
];

function CommunityEditionSection() {
  return (
    <section id="pricing" className="border-t border-zinc-900 bg-[#080a09]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            Community edition · AGPL-3.0
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white">
            Your stores, your infrastructure, the complete source.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-zinc-400">
            Core pricing, metadata, snapshots, previews, applies, and verification are
            unlocked in self-hosted builds. Store credentials remain on infrastructure
            you control.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2">
          <div className="bg-zinc-950 p-7">
            <p className="text-sm font-semibold text-zinc-200">Community</p>
            <p className="mt-3 text-4xl font-semibold text-white">Free</p>
            <ul className="mt-7 space-y-3 text-sm text-zinc-400">
              <li>Self-host on your own machine or server</li>
              <li>Apple and Google workflows</li>
              <li>Local snapshots and verification</li>
              <li>Source available under AGPL-3.0</li>
            </ul>
            <a
              href="https://github.com/alisabry22/storeops"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block rounded-md border border-zinc-700 px-4 py-3 text-center text-sm font-semibold text-zinc-200 transition hover:border-sky-600 hover:text-sky-300"
            >
              View source on GitHub ↗
            </a>
          </div>
          <div className="bg-emerald-950/30 p-7">
            <p className="text-sm font-semibold text-emerald-300">StoreOps Cloud</p>
            <p className="mt-3 text-2xl font-semibold text-white">Hosted convenience</p>
            <ul className="mt-7 space-y-3 text-sm text-zinc-300">
              <li>No deployment or upgrades to manage</li>
              <li>Account-backed snapshot synchronization</li>
              <li>Managed billing and entitlement</li>
              <li>Direct support from the maintainers</li>
            </ul>
            <a
              href="https://www.storeops.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow mt-8 block rounded-md bg-emerald-400 px-4 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
            >
              Use StoreOps Cloud ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const { credentials } = useCredentials();
  const { yearly: yearlyUrl, lifetime: lifetimeUrl } = useCheckoutUrls();

  return (
    <main id="main-content" className="w-full overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(!!lifetimeUrl)) }}
      />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-zinc-950/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="text-lg font-semibold tracking-[-0.03em] text-white">Store<span className="text-emerald-400">Ops</span></Link>
          <nav className="hidden items-center gap-7 text-sm text-zinc-500 md:flex">
            <a href="#workflow" className="transition hover:text-zinc-200">Workflow</a>
            <a href="#safety" className="transition hover:text-zinc-200">Safety</a>
            <a href="#pricing" className="transition hover:text-zinc-200">
              {isCommunityEdition ? "Open source" : "Pricing"}
            </a>
          </nav>
          <HomeNav connected={!!credentials} />
        </div>
      </header>

      <section className="relative min-h-svh border-b border-zinc-900 pt-16">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-[0.86fr_1.14fr] lg:py-20">
          <div className="animate-hero-rise">
            <p className="mb-7 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">App Store Connect + Google Play</p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl">
              App Store and Google Play pricing tool.{" "}
              <span className="mt-3 block text-3xl leading-tight tracking-[-0.04em] text-zinc-500 sm:text-4xl">Reprice 175 countries without surprising live subscribers.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-400">
              StoreOps changes app and subscription prices in every country from one screen. It prices monthly and yearly plans together, limits how far each price can move, backs up the old prices first, and checks the live prices after applying.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <StoreCta href="/connect" label="Audit my live prices — free" primary />
              <a href="#demo" className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-zinc-400 transition hover:text-white">Watch live apply ↓</a>
            </div>
            <p className="mt-4 text-xs text-zinc-600">Read and preview both stores for free. Nothing touches production until you approve.</p>
          </div>
          <div className="animate-fade-up lg:pl-4 [animation-delay:140ms]">
            <PricingCommandSurface />
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">Diff → movement cap → snapshot → apply → verify</p>
          </div>
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Why pricing updates break</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl">Native store consoles were not built for global revenue.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-zinc-500">One mistyped currency, a broken yearly discount, or a wrong subscriber toggle hits live revenue immediately. StoreOps puts guardrails around every change across both stores.</p>
            <p className="mt-5 max-w-md leading-relaxed text-zinc-500">
              New to country prices? Read how{" "}
              <Link href="/google-play-bulk-pricing" className="text-emerald-400 underline decoration-emerald-800 underline-offset-2 hover:text-emerald-300">Google Play pricing by country</Link>{" "}
              and{" "}
              <Link href="/app-store-connect-pricing" className="text-emerald-400 underline decoration-emerald-800 underline-offset-2 hover:text-emerald-300">App Store Connect pricing</Link>{" "}
              work.
            </p>
          </div>
          <div className="border-t border-zinc-800">
            {OPERATIONS.map(([eyebrow, title, body], index) => (
              <div key={eyebrow} className="group grid gap-3 border-b border-zinc-800 py-7 sm:grid-cols-[3rem_0.8fr_1.2fr] sm:gap-6">
                <span className="font-mono text-xs text-zinc-700 transition group-hover:text-emerald-500">0{index + 1}</span>
                <div><p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">{eyebrow}</p><h3 className="mt-2 text-lg font-medium text-zinc-100">{title}</h3></div>
                <p className="text-sm leading-relaxed text-zinc-500">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-900 bg-zinc-950/60">
        <div className="mx-auto grid max-w-6xl divide-y divide-zinc-800 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Audit free", "Connect Apple and Google to inspect every SKU, subscription, and storefront with zero risk."],
            ["Diff before apply", "See live vs. proposed prices, annual savings, and capped shifts side by side before anything ships."],
            isCommunityEdition
              ? ["Self-hosted control", "Community builds unlock full execution on infrastructure you operate."]
              : ["Verified execution", "Pro writes to both stores with automatic pre-write snapshots and post-write verification."],
          ].map(([title, body]) => (
            <div key={title} className="py-8 sm:px-8 sm:first:pl-0 sm:last:pr-0"><h3 className="text-sm font-semibold text-zinc-200">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-500">{body}</p></div>
          ))}
        </div>
      </section>

      <section id="safety" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Production guardrails, not spreadsheet roulette</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">Never push a blind price change to 175 storefronts again.</h2>
        </div>
        <div className="mt-14 grid gap-10 border-t border-zinc-800 pt-10 md:grid-cols-3">
          <div><p className="font-mono text-xs text-emerald-400">01 · Capped</p><h3 className="mt-3 font-semibold text-zinc-100">Deterministic grids, never AI guesswork</h3><p className="mt-2 text-sm leading-relaxed text-zinc-500">Official store tiers only, capped per territory before writing. Optional AI helps pick a policy—it never invents production prices.</p></div>
          <div><p className="font-mono text-xs text-emerald-400">02 · Recoverable</p><h3 className="mt-3 font-semibold text-zinc-100">Every live grid is snapshotted first</h3><p className="mt-2 text-sm leading-relaxed text-zinc-500">Restore Google Play storefront grids from retained snapshots, or schedule corrective Apple changes within Apple’s subscriber rules.</p></div>
          <div><p className="font-mono text-xs text-emerald-400">03 · Zero key custody</p><h3 className="mt-3 font-semibold text-zinc-100">{isCommunityEdition ? "Keys stay in your browser" : "Raw store keys never leave your browser"}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-500">Apple .p8 and Google service-account keys stay non-extractable in browser WebCrypto; only short-lived tokens cross the proxy.</p></div>
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">No slides. Real production workflow.</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Watch a global price update go from diff to verified live store.</h2></div><span className="font-mono text-xs text-zinc-600">Real StoreOps walkthrough</span></div>
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
          <video controls playsInline preload="metadata" className="aspect-[1.63] w-full object-contain"><source src="/storeops-demo-web.mp4" type="video/mp4" />Your browser does not support embedded video.</video>
        </div>
      </section>

      {isCommunityEdition ? <CommunityEditionSection /> : <section id="pricing" className="border-t border-zinc-900 bg-[#080a09]">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-2xl text-center"><p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Cheaper than one pricing mistake</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white">Audit every storefront for free. Pay when you ship live.</h2></div>
          <div className={`mx-auto mt-12 grid max-w-4xl gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 ${lifetimeUrl ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            <div className="bg-zinc-950 p-7"><p className="text-sm font-semibold text-zinc-300">Free</p><p className="mt-3 text-4xl font-semibold text-white">$0</p><p className="mt-3 text-sm text-zinc-500">Audit both stores and preview diffs.</p><ul className="mt-7 space-y-3 text-sm text-zinc-400"><li>Connect Apple and Google</li><li>Inspect every SKU &amp; subscription</li><li>Preview monthly + yearly diffs</li><li>Export auditable CSV price sheets</li></ul><div className="mt-8"><StoreCta href="/connect" label="Audit my stores free" /></div></div>
            <div className="relative bg-emerald-950/30 p-7"><span className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">For active apps &amp; studios</span><p className="text-sm font-semibold text-emerald-300">Pro</p><p className="mt-3 text-4xl font-semibold text-white">{YEARLY_PRICE}<span className="text-sm font-normal text-zinc-500"> / year</span></p><p className="mt-3 text-sm text-zinc-400">Safe live writes across every app.</p><ul className="mt-7 space-y-3 text-sm text-zinc-300"><li>Everything in Free</li><li>Verified Apple + Google price writes</li><li>Linked monthly + yearly repricing</li><li>Pre-write snapshots &amp; recovery flows</li><li>Bulk localized metadata &amp; What’s New</li></ul><a href={yearlyUrl} target="_blank" rel="noopener noreferrer" className="btn-glow mt-8 block rounded-md bg-emerald-400 px-4 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300">Start shipping safely</a></div>
            {lifetimeUrl && <div className="bg-zinc-950 p-7"><p className="text-sm font-semibold text-zinc-300">Lifetime</p><p className="mt-3 text-4xl font-semibold text-white">{LIFETIME_FULL_PRICE && LIFETIME_FULL_PRICE !== LIFETIME_PRICE && <span className="mr-2 text-lg font-normal text-zinc-600 line-through">{LIFETIME_FULL_PRICE}</span>}{LIFETIME_PRICE}</p><p className="mt-3 text-sm text-zinc-500">Pay once. Every app you ship.</p><ul className="mt-7 space-y-3 text-sm text-zinc-400"><li>Everything in Pro, forever</li><li>Unlimited apps on Apple &amp; Google</li><li>Synced across your devices</li><li>All future StoreOps releases</li></ul><a href={lifetimeUrl} target="_blank" rel="noopener noreferrer" className="mt-8 block rounded-md border border-zinc-700 px-4 py-3 text-center text-sm font-semibold text-zinc-200 transition hover:border-emerald-600 hover:text-emerald-300">Own StoreOps forever</a></div>}
          </div>
          <p className="mt-6 text-center text-xs text-zinc-600">Instant license key. Existing paid customers keep their current entitlement.</p>
        </div>
      </section>}

      <section className="border-t border-zinc-900 px-6 py-20 text-center"><h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">Stop rolling the dice on live store pricing.</h2><div className="mt-8"><StoreCta href="/connect" label="Audit my live stores — free" primary /></div></section>
    </main>
  );
}
