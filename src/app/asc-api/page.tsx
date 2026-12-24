import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/asc-api";

export const metadata = pageMetadata(PATH);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the App Store Connect API?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The App Store Connect API is Apple's REST API for automating app management tasks. It covers listing text, prices, subscriptions, in-app purchases, TestFlight, and more. You need a private key (.p8) from App Store Connect, under Users and Access, then Integrations.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to write code to use the App Store Connect API?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not with StoreOps. StoreOps runs in your browser and calls the API for you. You add your key once, then work with prices, listing text, subscriptions, and in-app purchases on normal screens. For anything StoreOps does not cover, such as TestFlight, you still need App Store Connect or your own script.",
      },
    },
    {
      "@type": "Question",
      name: "Is StoreOps free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Connecting and previewing are free. Applying changes on storeops.dev needs a paid plan. You can also run the open-source Community edition on your own server for free.",
      },
    },
  ],
};

const API_AREAS = [
  {
    endpoint: "Apps & Versions",
    description: "Read your apps and versions, and edit the listing text of an editable version in every language.",
  },
  {
    endpoint: "App Pricing",
    description: "Set the app download price for each country.",
  },
  {
    endpoint: "Subscriptions",
    description: "Read subscription groups and plans, and change the price for each country.",
  },
  {
    endpoint: "In-App Purchases",
    description: "List your in-app purchases and change the price for each country.",
  },
  {
    endpoint: "Territories",
    description: "Load the App Store countries and their currencies.",
  },
];

export default function AscApiPage() {
  return (
    <PublicPageFrame path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        App Store Connect API tool, no code needed
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        Apple&apos;s App Store Connect API can change prices, subscriptions, and listing text in
        bulk, but it expects you to write code. StoreOps puts those parts of the API behind
        normal screens in your browser.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">What StoreOps does with the App Store Connect API</h2>
        <p className="text-zinc-400 leading-relaxed mb-6">
          The API signs in with a private key (.p8) from your account. Apple limits how many
          requests each key can make: its documentation shows{" "}
          <TextLink href="https://developer.apple.com/documentation/appstoreconnectapi/identifying-rate-limits">3,500 an hour</TextLink>{" "}
          as an example and says the real limit can vary. StoreOps queues requests and retries when
          Apple asks it to slow down.
        </p>
        <div className="rounded-xl border border-zinc-800 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900">
              <tr className="text-left text-zinc-400">
                <th className="px-4 py-3 font-medium">API area</th>
                <th className="px-4 py-3 font-medium">What StoreOps uses it for</th>
              </tr>
            </thead>
            <tbody>
              {API_AREAS.map((a, i) => (
                <tr key={a.endpoint} className={i > 0 ? "border-t border-zinc-800/60" : ""}>
                  <td className="px-4 py-3 font-medium text-zinc-200">{a.endpoint}</td>
                  <td className="px-4 py-3 text-zinc-400">{a.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">How StoreOps handles your key</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          A .p8 key can change your live app, and what it can do depends on the role you give it.
          StoreOps needs the App Manager role. The key itself is never sent to StoreOps:
        </p>
        <ul className="space-y-3 text-sm text-zinc-400">
          <li className="flex gap-3">
            <span aria-hidden="true" className="text-emerald-400 mt-0.5">▸</span>
            <span>Your .p8 is stored <strong className="text-zinc-200">only in your browser</strong>, as a key that can sign requests but cannot be read back.</span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="text-emerald-400 mt-0.5">▸</span>
            <span>Your browser signs <strong className="text-zinc-200">short-lived access tokens</strong>. Only those tokens pass through the StoreOps server.</span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="text-emerald-400 mt-0.5">▸</span>
            <span>The server is needed because <strong className="text-zinc-200">Apple does not accept requests straight from a browser</strong>. It passes them on and does not store your key or Apple&apos;s responses.</span>
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Common jobs</h2>
        <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5">
          <li><TextLink href="/app-store-connect-pricing">Change App Store prices by country</TextLink></li>
          <li><TextLink href="/subscription-pricing">Change a subscription price without surprising subscribers</TextLink></li>
          <li><TextLink href="/metadata-tool">Edit listing text in every language</TextLink></li>
          <li><TextLink href="/asc-automation">Decide between fastlane and StoreOps</TextLink></li>
        </ul>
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
        <p className="font-semibold text-lg mb-2">Use the App Store Connect API without code</p>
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
