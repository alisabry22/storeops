import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/localization";

export const metadata = pageMetadata(PATH);

/** Apple's list, in its order. Source linked on the page. */
const LOCALES = [
  "Arabic", "Bangla", "Catalan", "Chinese (Simplified)", "Chinese (Traditional)",
  "Croatian", "Czech", "Danish", "Dutch", "English (Australia)",
  "English (Canada)", "English (U.K.)", "English (U.S.)", "Finnish", "French",
  "French (Canada)", "German", "Greek", "Gujarati", "Hebrew",
  "Hindi", "Hungarian", "Indonesian", "Italian", "Japanese",
  "Kannada", "Korean", "Malay", "Malayalam", "Marathi",
  "Norwegian", "Odia", "Polish", "Portuguese (Brazil)", "Portuguese (Portugal)",
  "Punjabi", "Romanian", "Russian", "Slovak", "Slovenian",
  "Spanish (Mexico)", "Spanish (Spain)", "Swedish", "Tamil", "Telugu",
  "Thai", "Turkish", "Ukrainian", "Urdu", "Vietnamese",
];

const FIELDS = [
  { field: "Description", detail: "Up to 4,000 characters of plain text." },
  { field: "Keywords", detail: "Up to 100 bytes for each language." },
  { field: "Promotional text", detail: "Up to 170 characters. Apple lets you change it without a new version." },
  { field: "What's New", detail: "Up to 4,000 characters of release notes." },
];

export default function LocalizationPage() {
  return (
    <PublicPageFrame path={PATH}>
      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        App Store localization in all 50 languages
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        Apple supports 50 languages for App Store listings. StoreOps shows every language your
        app has on one screen, so you can compare, translate, and update them together.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Which language does each customer see?</h2>
        <p className="text-zinc-400 leading-relaxed">
          Each App Store country has a default language, and many have more. Egypt, for example, can
          show listings in Arabic. What a customer sees depends on their country, their device
          language, the languages you added, and your primary language.{" "}
          <TextLink href="https://developer.apple.com/help/app-store-connect/reference/app-information/app-store-localizations/">
            Apple&apos;s localization table
          </TextLink>{" "}
          lists the languages for every country.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">The 50 App Store languages</h2>
        <div className="flex flex-wrap gap-2">
          {LOCALES.map((l) => (
            <span
              key={l}
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-400"
            >
              {l}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">What you can translate in StoreOps</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.field} className="rounded-lg border border-zinc-800 p-4">
              <p className="font-semibold text-zinc-200 mb-1">{f.field}</p>
              <p className="text-sm text-zinc-400">{f.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          Change the app name, subtitle, and screenshots in App Store Connect. Add a new language
          there first too, then edit it here. For the editing steps, see the{" "}
          <TextLink href="/metadata-tool">App Store metadata editor</TextLink>. StoreOps does not
          translate the text for you.
        </p>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          Entering a new market? Local text and local prices work together. See{" "}
          <TextLink href="/app-store-connect-pricing">App Store Connect pricing</TextLink> and{" "}
          <TextLink href="/google-play-bulk-pricing">Google Play pricing by country</TextLink>.
        </p>
      </section>

      <div className="rounded-xl border border-emerald-900/60 bg-emerald-950/20 p-6 text-center">
        <p className="font-semibold text-lg mb-2">See all your App Store languages together</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and viewing are free with a StoreOps account.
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
