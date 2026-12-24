import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/cross-platform-app-pricing";

export const metadata = pageMetadata(PATH);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I keep App Store and Google Play prices in sync?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the same US price and pricing goal for the matching product in each store, then review the local prices before applying. Prices will be close, not identical: Apple only accepts its own price points, and Google converts and rounds prices its own way.",
      },
    },
    {
      "@type": "Question",
      name: "Why are my iOS and Android prices different per country?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each store converts your price on its own. Apple updates automatic app and in-app purchase prices from time to time, while Google converts once, on the day you set the price. Apple also limits you to its price points. Over time the same product can cost more on one store than the other.",
      },
    },
    {
      "@type": "Question",
      name: "Do Flutter and React Native apps need cross-platform price management?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The framework does not matter, but the problem is common for them because the same app ships to both stores. Reviewing both prices together saves doing the same work twice.",
      },
    },
  ],
};

const DIFFERENCES = [
  ["Allowed prices", "Up to 800 Apple price points by default", "Any price in the country's range, in Google's local format"],
  ["Exchange rates", "Apple updates automatic app and in-app purchase prices, not subscriptions", "Converted once, on the day you set the price"],
  ["Subscription increase", "Keep the old price for current subscribers, or apply it with notice or consent", "Current subscribers keep the old price until you move them"],
  ["Subscription decrease", "Always reaches current subscribers", "Reaches current subscribers only when you move them"],
];

export default function CrossPlatformPricingPage() {
  return (
    <PublicPageFrame path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        Keep App Store and Google Play prices in line
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        Your iOS and Android prices live in two consoles that do not share prices.
        StoreOps uses the same pricing goals and review steps for both, so you can make one
        pricing decision and carry it to each store.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">The workflow</h2>
        <ol className="space-y-4">
          {[
            {
              step: "Load the current prices",
              detail:
                "See live prices for the App Store and for Google Play. You can export each as a CSV to compare them side by side.",
            },
            {
              step: "Use one pricing goal for both",
              detail:
                "Pick the same US price and goal for the matching product in each store. Each store works out its own local starting price, and StoreOps adjusts it by market.",
            },
            {
              step: "Review and apply each store",
              detail:
                "You apply the stores one at a time. StoreOps backs up the old prices first and reads the live prices again afterwards.",
            },
          ].map((s, i) => (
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
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Where the two stores differ</h2>
        <div className="rounded-xl border border-zinc-800 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900">
              <tr className="text-left text-zinc-400">
                <th scope="col" className="px-3 py-3 sm:px-4 font-medium">Rule</th>
                <th scope="col" className="px-3 py-3 sm:px-4 font-medium">App Store</th>
                <th scope="col" className="px-3 py-3 sm:px-4 font-medium">Google Play</th>
              </tr>
            </thead>
            <tbody>
              {DIFFERENCES.map(([rule, apple, google]) => (
                <tr key={rule} className="border-t border-zinc-800/60 align-top">
                  <th scope="row" className="px-3 py-3 sm:px-4 text-left font-medium text-zinc-200">{rule}</th>
                  <td className="px-3 py-3 sm:px-4 text-zinc-400">{apple}</td>
                  <td className="px-3 py-3 sm:px-4 text-zinc-400">{google}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          Full rules and official sources:{" "}
          <TextLink href="/app-store-connect-pricing">App Store Connect pricing</TextLink>,{" "}
          <TextLink href="/subscription-pricing">App Store subscription pricing</TextLink>, and{" "}
          <TextLink href="/google-play-bulk-pricing">Google Play pricing by country</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Your keys stay in your browser</h2>
        <p className="text-zinc-400 leading-relaxed">
          Your App Store Connect .p8 key and your Google service account key are both stored in
          your browser as non-exportable keys. They sign short-lived access tokens there and are
          not uploaded to StoreOps.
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
        <p className="font-semibold text-lg mb-2">Compare your prices in both stores</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and previewing are free with a StoreOps account.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/connect"
            className="inline-block rounded-md bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Connect App Store Connect
          </Link>
          <Link
            href="/play"
            className="inline-block rounded-md border border-emerald-800 px-6 py-2.5 text-sm font-semibold text-emerald-400 hover:border-emerald-500 transition"
          >
            Connect Google Play
          </Link>
        </div>
      </div>
    </PublicPageFrame>
  );
}
