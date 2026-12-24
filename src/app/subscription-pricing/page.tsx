import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/subscription-pricing";

export const metadata = pageMetadata(PATH);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I change App Store subscription prices in bulk?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. App Store Connect fills in comparable prices for all 175 countries and regions from one price, and you can edit the ones you want to change. StoreOps does the same through the API, with a pricing goal or CSV per country, a change limit, and a backup first.",
      },
    },
    {
      "@type": "Question",
      name: "Will changing subscription prices cancel existing subscribers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A decrease never does: subscribers renew at the lower price. For an increase, you can keep the old price for current subscribers. If you raise it for them, Apple either notifies them or asks for consent, and a subscription that needs consent expires if the subscriber does not agree.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if I schedule a subscription price change?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Apple keeps one scheduled change per country at a time, so a second one replaces the first. When a country already has a live price, StoreOps cancels any pending change there and schedules yours for the next day, or the earliest date Apple accepts.",
      },
    },
  ],
};

export default function SubscriptionPricingPage() {
  return (
    <PublicPageFrame path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        App Store subscription pricing by country
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        You can set a subscription price for each of the App Store&apos;s 175 countries and
        regions. The hard part is what happens to people who already subscribe. Increases can
        leave them on their old price. Decreases always reach them.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">What happens to current subscribers</h2>
        <div className="space-y-4 mb-4">
          <div className="rounded-lg border border-zinc-800 p-5">
            <h3 className="font-semibold text-zinc-200 mb-2">When you raise the price</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              You choose: keep the old price for people who already subscribe, or apply the new one
              to them. If you apply it, Apple notifies them. It asks for consent when the increase
              is over 50% and above about $5 per period ($50 per year for annual plans), when they
              had another increase in the past 12 months, or when their region requires it.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 p-5">
            <h3 className="font-semibold text-zinc-200 mb-2">When you lower the price</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Everyone renews at the lower price. Apple gives no option to keep the higher price
              for current subscribers.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 p-5">
            <h3 className="font-semibold text-zinc-200 mb-2">If you change your mind</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              You can cancel most changes while they are still scheduled. Once a change takes
              effect it cannot be reversed. You can only schedule another one.
            </p>
          </div>
        </div>
        <p className="text-sm text-zinc-400">
          Source:{" "}
          <TextLink href="https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/">
            Manage pricing for auto-renewable subscriptions
          </TextLink>
          , App Store Connect Help. Google works differently: see{" "}
          <TextLink href="/google-play-bulk-pricing">Google Play pricing by country</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">How to change prices with StoreOps</h2>
        <div className="space-y-5">
          {[
            {
              title: "Select your subscription",
              body: "StoreOps loads all your subscription groups and products. Pick one, or open a monthly and yearly plan together, and see the current price in each country.",
            },
            {
              title: "Set the new prices",
              body: "Start from a US price or your current prices, choose a pricing goal, and limit how far each country can move. You can also import a CSV.",
            },
            {
              title: "Review every country",
              body: "See current and new prices before anything goes to Apple. Each price moves to the nearest price point Apple allows, and decreases that affect current subscribers are marked.",
            },
            {
              title: "Apply on a schedule Apple accepts",
              body: "For each country, StoreOps cancels a pending change, then sends your new price: right away if the country has no price yet, or scheduled for the next day if it does.",
            },
            {
              title: "Keep a backup",
              body: "StoreOps saves your old prices first. You can use that backup to schedule them again later, but it cannot undo a renewal that already happened.",
            },
          ].map((s, i) => (
            <div key={s.title} className="flex gap-5">
              <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full bg-emerald-950/60 border border-emerald-900 text-emerald-400 font-mono text-sm">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="mb-12 text-zinc-400 leading-relaxed">
        Changing the app price or a one-time purchase instead? Start with{" "}
        <TextLink href="/app-store-connect-pricing">App Store Connect pricing</TextLink>.
      </p>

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
        <p className="font-semibold text-lg mb-2">See your subscription prices by country</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and previewing are free with a StoreOps account.
        </p>
        <Link
          href="/connect"
          className="inline-block rounded-md bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
        >
          Connect App Store Connect
        </Link>
      </div>
    </PublicPageFrame>
  );
}
