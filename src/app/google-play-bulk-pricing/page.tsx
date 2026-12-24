import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/google-play-bulk-pricing";

export const metadata = pageMetadata(PATH);

const HELP = "https://support.google.com/googleplay/android-developer/answer";
const SOURCES = {
  prices: `${HELP}/6334373?hl=en`,
  oneTime: `${HELP}/16430488?hl=en`,
  subscriptions: `${HELP}/140504?hl=en`,
  priceChanges: `${HELP}/12154973?hl=en`,
  priceLimit: `${HELP}/16247119?hl=en`,
  locations: "https://play.google.com/supported-locations",
  batchUpdate:
    "https://developers.google.com/android-publisher/api-ref/rest/v3/monetization.onetimeproducts/batchUpdate",
  convert:
    "https://developers.google.com/android-publisher/api-ref/rest/v3/monetization/convertRegionPrices",
};

/** Copied from Google's supported-locations table, version 2026/01. */
const PRICE_RANGES = [
  ["United States", "USD 0.05", "USD 999.99"],
  ["Germany and other euro countries", "EUR 0.05", "EUR 940.00"],
  ["United Kingdom", "GBP 0.05", "GBP 810.00"],
  ["Japan", "JPY 7", "JPY 155,000"],
  ["Brazil", "BRL 0.30", "BRL 5,200.00"],
  ["Mexico", "MXN 1.20", "MXN 17,200.00"],
  ["Türkiye", "TRY 0.59", "TRY 51,100.00"],
  ["India", "INR 4.00", "INR 84,000.00"],
  ["Indonesia", "IDR 1,000", "IDR 16,230,000"],
  ["Philippines", "PHP 3.00", "PHP 58,000.00"],
  ["Vietnam", "VND 1,300", "VND 25,430,000"],
  ["Egypt", "EGP 0.90", "EGP 49,000.00"],
  ["Nigeria", "NGN 25.00", "NGN 1,490,000.00"],
];

const CONSOLE_STEPS = [
  {
    product: "Subscriptions",
    path: "Monetize with Play > Products > Subscriptions",
    steps: "Open the base plan. Under Price and availability, click Update prices, select countries, click Set price, enter one price without tax, then Update and Save.",
    source: SOURCES.subscriptions,
  },
  {
    product: "One-time products",
    path: "Monetize with Play > Products > One-time products",
    steps: "Open the purchase option. Click Set prices > Bulk edit pricing, select countries, click Continue, enter one price and its currency, then Apply.",
    source: SOURCES.oneTime,
  },
  {
    product: "Paid app download",
    path: "Monetize with Play > Products > App pricing",
    steps: "Click Set pricing, select countries, click Continue, enter one price, then Update and Save changes.",
    source: SOURCES.prices,
  },
];

const OPTIONS = [
  {
    name: "Play Console bulk edit",
    use: "You want the same price, converted, in many countries.",
    limit: "One price per batch. For three price levels you repeat it for three groups of countries, on each product.",
  },
  {
    name: "Google Play Developer API",
    use: "You have an engineer and want your own script.",
    limit: "You write, test, and maintain the code, including any preview or backup. One batch call updates up to 100 one-time products.",
  },
  {
    name: "StoreOps",
    use: "You want different prices per country from a US price, a pricing goal, or a CSV.",
    limit: "Works on one product, or one monthly and yearly pair, at a time. Does not change paid app download prices. Applying on storeops.dev needs a paid plan; the self-hosted Community edition is free.",
  },
];

const STOREOPS_STEPS = [
  {
    step: "Connect Google Play",
    detail:
      "Create a service account in Google Cloud, invite its email in Play Console, and add the key file to StoreOps. The key is stored in your browser as a non-exportable key and is not uploaded.",
  },
  {
    step: "Pick a product",
    detail:
      "Choose a one-time product or a subscription base plan, or open a monthly and yearly plan together. StoreOps loads the live price for every country it is sold in.",
  },
  {
    step: "Set the new prices",
    detail:
      "Enter a US price and let Google convert it, then apply a pricing goal such as lower prices in price-sensitive markets. You can also adjust current prices or import a CSV with region and price columns.",
  },
  {
    step: "Review every country",
    detail:
      "Compare current and new prices before anything is sent. When StoreOps calculates the prices, a change limit (25% by default) holds back large jumps unless you choose the full target.",
  },
  {
    step: "Apply and check",
    detail:
      "StoreOps saves a backup, sends the update, then reads the live prices again and reports any country that does not match. You can restore a backup later for new purchases.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I set a different price in each country on Google Play?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Paid apps, one-time products, and subscription base plans each have a price per country. In Play Console, click the pencil icon in the Price column for that country and enter your own price. The currency for each country is fixed.",
      },
    },
    {
      "@type": "Question",
      name: "What is the minimum in-app purchase price on Google Play?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the country. In Google's table version 2026/01, the minimum is USD 0.05 in the United States, EUR 0.05 in Germany, INR 4.00 in India, and BRL 0.30 in Brazil. The same limits apply to paid apps, in-app products, and subscriptions.",
      },
    },
    {
      "@type": "Question",
      name: "Do Google Play local prices follow the exchange rate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Google converts your price with the exchange rate for the day you set it. To use a newer rate, you set or refresh the prices again.",
      },
    },
    {
      "@type": "Question",
      name: "Does a new subscription price change what current subscribers pay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not by itself. New buyers pay the new price right away. Current subscribers on an auto-renewing plan keep their old price until they change plans or you choose to move them to the current price in Play Console. StoreOps only changes the price for new purchases.",
      },
    },
    {
      "@type": "Question",
      name: "Can I go back to my old Google Play prices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can set the old prices again if you kept them. StoreOps saves a backup of every country price before it applies a change, and restoring it backs up the current prices first. Completed payments do not change.",
      },
    },
    {
      "@type": "Question",
      name: "Does StoreOps store my Google service account key?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The key stays in your browser as a non-exportable key and signs short-lived access tokens there. The key itself is never uploaded to StoreOps.",
      },
    },
  ],
};

export default function GooglePlayBulkPricingPage() {
  return (
    <PublicPageFrame path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        Google Play pricing by country
      </h1>
      <p className="text-lg text-zinc-300 leading-relaxed mb-4">
        Google Play lets you set a separate price in every country. Enter one price and Play
        Console converts it for the countries you select, or edit a country and type your own
        price. Its bulk edit applies one price at a time, so different price levels for different
        markets take one pass each.
      </p>
      <p className="text-sm text-zinc-400 mb-12">
        Checked against Google&apos;s documentation on December 24, 2026. Sources are linked in
        each section.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">How Google Play converts one price into local prices</h2>
        <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5 mb-4">
          <li>Google starts from the price you enter and converts it with the exchange rate for that day.</li>
          <li>It adds tax in some countries and rounds the result to a price that looks normal locally.</li>
          <li>Each country has a fixed currency. Where Google does not support the local one, buyers see US dollars or euros.</li>
          <li>The conversion happens once. A later exchange rate does not change your prices until you update them.</li>
        </ul>
        <p className="text-sm text-zinc-400">
          Sources: <TextLink href={SOURCES.prices}>Set up your app&apos;s prices</TextLink> and{" "}
          <TextLink href={SOURCES.oneTime}>Overview of one-time products</TextLink>, Play Console Help.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Conversion is not price localization</h2>
        <p className="text-zinc-400 leading-relaxed">
          A converted price is worth about the same everywhere. A $9.99 plan stays close to $9.99
          in India or Egypt, just shown in rupees or pounds. Google Play price localization means
          choosing a different price for what people in that market can pay. Play Console allows
          it, but you decide the price for each country or group of countries.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">How to change prices for many countries in Play Console</h2>
        <div className="space-y-4">
          {CONSOLE_STEPS.map((item) => (
            <div key={item.product} className="rounded-lg border border-zinc-800 p-5">
              <h3 className="font-semibold text-zinc-200 mb-1">{item.product}</h3>
              <p className="text-sm text-zinc-300 mb-2">{item.path}</p>
              <p className="text-sm text-zinc-400 leading-relaxed mb-2">{item.steps}</p>
              <p className="text-sm"><TextLink href={item.source}>Google&apos;s steps</TextLink></p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          To give one country its own price, click the pencil icon in its Price column. Google says
          price changes can take a few hours to appear in the store.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Bulk pricing options compared</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          Pricing templates used to share one price across products. Google{" "}
          <TextLink href={SOURCES.prices}>ended them on October 27, 2025</TextLink>, so each
          product now has its own prices. Three options remain.
        </p>
        <div className="space-y-4">
          {OPTIONS.map((option) => (
            <div key={option.name} className="rounded-lg border border-zinc-800 p-5">
              <h3 className="font-semibold text-zinc-200 mb-2">{option.name}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed"><strong className="text-zinc-300">Use it when:</strong> {option.use}</p>
              <p className="mt-1 text-sm text-zinc-400 leading-relaxed"><strong className="text-zinc-300">Limits:</strong> {option.limit}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
          API reference: <TextLink href={SOURCES.batchUpdate}>update one-time products in a batch</TextLink>{" "}
          and <TextLink href={SOURCES.convert}>convert a price for every region</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Minimum and maximum prices by country</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          The same range applies to paid apps, in-app products, and subscriptions. These are common
          markets from <TextLink href={SOURCES.locations}>Google&apos;s full table</TextLink>,
          version 2026/01, published September 28, 2026.
        </p>
        <div className="rounded-xl border border-zinc-800 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900">
              <tr className="text-left text-zinc-400">
                <th scope="col" className="px-4 py-3 font-medium">Country</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">Minimum</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">Maximum</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_RANGES.map(([country, minimum, maximum]) => (
                <tr key={country} className="border-t border-zinc-800/60">
                  <th scope="row" className="px-4 py-3 text-left font-medium text-zinc-200">{country}</th>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-zinc-300">{minimum}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-zinc-400">{maximum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
          Developers who earned more than $1 million on Google Play in the last 12 months can{" "}
          <TextLink href={SOURCES.priceLimit}>request a higher maximum</TextLink> of up to $10,000.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Changing a subscription price in Google Play Console</h2>
        <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5 mb-4">
          <li>New buyers pay the new price right away.</li>
          <li>Current subscribers on an auto-renewing plan keep their old price until they change plans or you move them to the current price.</li>
          <li>Moving them to a lower price is automatic at their next renewal.</li>
          <li>Moving them to a higher price needs their approval, unless the increase qualifies for notice only. Without approval, Google cancels the subscription before the first higher charge.</li>
          <li>Notice-only increases work in some countries, once in 365 days per plan and country, up to 50% of the current price or 17 US cents a day, whichever is greater.</li>
        </ul>
        <p className="text-sm text-zinc-400">
          Source: <TextLink href={SOURCES.priceChanges}>Understanding subscriptions</TextLink>, Play Console Help.
          Apple&apos;s rules are different: see{" "}
          <TextLink href="/subscription-pricing">App Store subscription pricing</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">How to set prices per country with StoreOps</h2>
        <ol className="space-y-4">
          {STOREOPS_STEPS.map((s, i) => (
            <li key={s.step} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-950/60 border border-emerald-900 text-emerald-400 font-mono text-sm">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-zinc-200">{s.step}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-zinc-400 leading-relaxed">
          If one converted price everywhere is enough, use Play Console&apos;s own bulk edit. You do
          not need StoreOps for that. If you also sell on iOS, see how to{" "}
          <TextLink href="/cross-platform-app-pricing">keep App Store and Google Play prices in line</TextLink>,
          or read the <TextLink href="/csv-import">CSV format</TextLink> for importing prices.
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
        <p className="font-semibold text-lg mb-2">See your Google Play prices by country</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and previewing are free with a StoreOps account. Nothing changes until you
          review and apply.
        </p>
        <Link
          href="/play"
          className="inline-flex min-h-11 items-center rounded-md bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
        >
          Connect Google Play
        </Link>
      </div>
    </PublicPageFrame>
  );
}
