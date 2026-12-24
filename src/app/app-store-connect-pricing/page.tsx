import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/app-store-connect-pricing";

export const metadata = pageMetadata(PATH);

const APPLE_HELP = "https://developer.apple.com/help/app-store-connect";
const SOURCES = {
  app: `${APPLE_HELP}/manage-app-pricing/set-a-price/`,
  iap: `${APPLE_HELP}/manage-in-app-purchases/set-a-price-for-an-in-app-purchase/`,
  subscription: `${APPLE_HELP}/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/`,
};

const PRICE_TYPES = [
  {
    type: "App download price",
    note: "One schedule per app",
    description:
      "What people pay to download the app. You pick a base country and Apple works out comparable prices for the other 174 storefronts.",
    source: SOURCES.app,
  },
  {
    type: "In-app purchases",
    note: "One schedule per product",
    description:
      "One-time purchases such as unlocks, credits, or lifetime access. They work like the app price, and each product can have its own base country.",
    source: SOURCES.iap,
  },
  {
    type: "Subscriptions",
    note: "Per plan, per country",
    description:
      "Recurring prices with their own rules for current subscribers. Apple does not adjust subscription prices for you when exchange rates or taxes change.",
    source: SOURCES.subscription,
  },
];

const STEPS = [
  {
    title: "Connect App Store Connect",
    body: "Create an API key with the App Manager role and add the .p8 file. The key is stored in your browser as a non-exportable key and is not uploaded.",
  },
  {
    title: "Pick what to price",
    body: "Choose the app download price, an in-app purchase, or a subscription. StoreOps loads the live price for each country.",
  },
  {
    title: "Set the new prices",
    body: "Adjust current prices with a pricing goal, such as lower prices in price-sensitive markets, or import a CSV. For the app price and subscriptions you can also start from one base price. Each price moves to the nearest price point Apple allows.",
  },
  {
    title: "Review every country",
    body: "Compare current and new prices side by side. Nothing goes to Apple until you confirm.",
  },
  {
    title: "Apply and check",
    body: "StoreOps saves a backup, sends the changes, and reads the prices again to confirm what Apple accepted. A backup can be restored later under Apple's scheduling rules.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I change App Store prices for all countries at once?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. In App Store Connect, choose a base country and price, and Apple fills in comparable prices for the other 174 storefronts. To set many different local prices, you edit countries yourself, use the App Store Connect API, or use a tool built on it such as StoreOps.",
      },
    },
    {
      "@type": "Question",
      name: "Can I set a different App Store price in each country?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can choose your own price for any storefront. Apple then stops adjusting that storefront for tax and exchange rate changes, so keeping it up to date is your job.",
      },
    },
    {
      "@type": "Question",
      name: "How many App Store price points are there?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Apple offers up to 800 price points by default. You can ask Apple for 100 more higher price points, up to $10,000. StoreOps loads the price points for each country and moves your price to the nearest one.",
      },
    },
    {
      "@type": "Question",
      name: "Does StoreOps store my App Store Connect key?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Your .p8 key stays in your browser as a non-exportable key and signs short-lived access tokens there. The key itself is never uploaded to StoreOps.",
      },
    },
  ],
};

export default function AppStoreConnectPricingPage() {
  return (
    <PublicPageFrame path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        App Store Connect pricing for 175 countries
      </h1>
      <p className="text-lg text-zinc-300 leading-relaxed mb-10">
        Set one price in a base country and Apple fills in comparable prices for the other 174
        storefronts. That covers currency and tax, not what people in each market can pay. To
        change many local prices yourself, you need to edit countries, use the API, or use a bulk
        pricing tool like StoreOps.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Three types of App Store prices</h2>
        <div className="space-y-4">
          {PRICE_TYPES.map((t) => (
            <div key={t.type} className="rounded-lg border border-zinc-800 p-5">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 mb-2">
                <h3 className="font-semibold text-zinc-200">{t.type}</h3>
                <span className="text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                  {t.note}
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-3">{t.description}</p>
              <p className="text-sm"><TextLink href={t.source}>Apple&apos;s steps</TextLink></p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">What Apple adjusts, and what it leaves to you</h2>
        <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5 mb-4">
          <li>Apple updates automatic app and in-app purchase prices from time to time for tax and exchange rates. It tells you before it does.</li>
          <li>Apple never changes the price in your base country.</li>
          <li>Once you choose your own price for a country, Apple stops adjusting it.</li>
          <li>Subscription prices are never adjusted automatically. Current subscribers follow separate rules, covered in <TextLink href="/subscription-pricing">App Store subscription pricing</TextLink>.</li>
        </ul>
        <p className="text-sm text-zinc-400">
          Sources: <TextLink href={SOURCES.app}>Set a price</TextLink> and{" "}
          <TextLink href={SOURCES.subscription}>Manage pricing for auto-renewable subscriptions</TextLink>, App Store Connect Help.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">How bulk App Store pricing works in StoreOps</h2>
        <ol className="space-y-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full bg-emerald-950/60 border border-emerald-900 text-emerald-400 font-mono text-sm">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-zinc-400 leading-relaxed">
          Working from a spreadsheet? See the <TextLink href="/csv-import">CSV price format</TextLink>.
          Selling on Android too? Google has different rules, explained in{" "}
          <TextLink href="/google-play-bulk-pricing">Google Play pricing by country</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqSchema.mainEntity.map((q) => (
            <div key={q.name}>
              <h3 className="font-semibold mb-1">{q.name}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{q.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-emerald-900/60 bg-emerald-950/20 p-6 text-center">
        <p className="font-semibold text-lg mb-2">See your App Store prices by country</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and previewing are free with a StoreOps account. Applying changes on
          storeops.dev needs a paid plan.
        </p>
        <Link
          href="/connect"
          className="inline-flex min-h-11 items-center rounded-md bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
        >
          Connect App Store Connect
        </Link>
      </div>
    </PublicPageFrame>
  );
}
