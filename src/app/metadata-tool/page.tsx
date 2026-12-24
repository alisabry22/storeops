import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/metadata-tool";

export const metadata = pageMetadata(PATH);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I edit App Store metadata for all languages at once?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. StoreOps lists every language your app already has on one screen. Write separate text for each one, or copy one version to all of them and save together.",
      },
    },
    {
      "@type": "Question",
      name: "Which App Store fields can I edit in StoreOps?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Description, keywords, promotional text, and What's New. Change the app name, subtitle, and screenshots in App Store Connect.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to submit a new version to update metadata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Apple lets you change promotional text without a new version. The description, keywords, and What's New need a version you can still edit. StoreOps edits all four on an editable version.",
      },
    },
  ],
};

const FIELDS = [
  { name: "Description", limit: "4,000 characters" },
  { name: "Keywords", limit: "100 bytes" },
  { name: "Promotional text", limit: "170 characters" },
  { name: "What's New", limit: "4,000 characters" },
];

export default function MetadataToolPage() {
  return (
    <PublicPageFrame path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        App Store metadata editor for every language
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        Edit the description, keywords, promotional text, and What&apos;s New for all your App
        Store languages on one screen, then save every change together.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Fields you can edit and their limits</h2>
        <div className="rounded-xl border border-zinc-800 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900">
              <tr className="text-left text-zinc-400">
                <th className="px-4 py-3 font-medium">Field</th>
                <th className="px-4 py-3 font-medium">Limit</th>
              </tr>
            </thead>
            <tbody>
              {FIELDS.map((f, i) => (
                <tr key={f.name} className={i > 0 ? "border-t border-zinc-800/60" : ""}>
                  <td className="px-4 py-3 font-medium text-zinc-200">{f.name}</td>
                  <td className="px-4 py-3 text-zinc-400">{f.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
          Limits come from Apple&apos;s{" "}
          <TextLink href="https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/">
            platform version information
          </TextLink>
          . Apple counts keywords in bytes, so letters outside the basic Latin alphabet use more
          of the 100.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">How to edit all languages at once</h2>
        <div className="space-y-5">
          {[
            {
              title: "Load your languages",
              body: "StoreOps loads every language your current app version has. To add a new language, create it in App Store Connect first.",
            },
            {
              title: "Edit one field across languages",
              body: 'Pick a field and see it in every language. You can copy one version to all of them, which helps when What\'s New is the same everywhere.',
            },
            {
              title: "Stay inside the limits",
              body: "Each field shows its length as you type and turns red when it is too long.",
            },
            {
              title: "Save to App Store Connect",
              body: "StoreOps sends only the fields you changed and shows the result for each language.",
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

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Google Play listings</h2>
        <p className="text-zinc-400 leading-relaxed">
          StoreOps also edits Google Play app titles, short descriptions, full descriptions, and
          promo video links for each language. For the full list of App Store languages, see{" "}
          <TextLink href="/localization">App Store localization</TextLink>.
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
        <p className="font-semibold text-lg mb-2">See your listing text in every language</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and viewing are free with a StoreOps account. Saving changes on storeops.dev needs a paid plan.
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
