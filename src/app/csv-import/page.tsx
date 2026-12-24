import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/csv-import";

export const metadata = pageMetadata(PATH);

const FORMAT_RULES = [
  "The header row is required. The first column must be territory (region also works), and there must be a price column.",
  "The currency column is optional. Include it so you can spot a price in the wrong currency.",
  "App Store files use three-letter country codes (USA, EGY, DEU). Google Play files use two-letter codes (US, EG, DE).",
  "Commas, semicolons, and tabs all work as separators.",
  "Write prices as plain numbers, such as 4.99. Rows with currency symbols or thousands separators are skipped with a warning.",
  "Leave a country out to keep its current price. For the App Store download price, also keep “Keep existing manual prices not in the sheet” ticked.",
];

export default function CsvImportPage() {
  return (
    <PublicPageFrame path={PATH}>
      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        Import App Store and Google Play prices from CSV
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        Download your current country prices, edit them in a spreadsheet, and import them back.
        StoreOps checks each price against the store&apos;s rules and shows you every change before
        anything is sent.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">The CSV format</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          One row per country, with a header row. This is an App Store example:
        </p>
        <pre className="rounded-lg bg-zinc-900 border border-zinc-800 px-5 py-4 text-sm font-mono text-zinc-300 overflow-x-auto">
{`territory,currency,price
USA,USD,4.99
EGY,EGP,49.99
DEU,EUR,3.99
GBR,GBP,3.99
JPN,JPY,750`}
        </pre>
        <ul className="mt-4 space-y-2 text-sm text-zinc-400">
          {FORMAT_RULES.map((rule) => (
            <li key={rule} className="flex gap-2"><span aria-hidden="true" className="text-emerald-400">▸</span> <span>{rule}</span></li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">How prices are checked</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          <strong className="text-zinc-200">App Store:</strong> Apple only accepts its own price
          points. If your price is not one of them, StoreOps picks the nearest one and shows it in
          the preview.
        </p>
        <p className="text-zinc-400 leading-relaxed">
          <strong className="text-zinc-200">Google Play:</strong>{" "}
          any price works if it fits the
          country&apos;s range and local format. If Google asks for a rounded price, StoreOps uses
          the nearest one Google accepts and warns you. If a price is outside the range, StoreOps
          stops and tells you which row to fix. See the{" "}
          <TextLink href="/google-play-bulk-pricing">minimum and maximum Google Play prices</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Import a price sheet step by step</h2>
        <ol className="space-y-3 text-zinc-400 leading-relaxed list-decimal pl-5">
          <li>Open a product and download its current prices.</li>
          <li>Edit the price column in Excel, Google Sheets, or any text editor.</li>
          <li>Upload the file or paste its contents, then preview the changes.</li>
          <li>Compare current and new prices for every country, then apply. StoreOps backs up the old prices first.</li>
        </ol>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          Do not want to edit a spreadsheet? StoreOps can also work out country prices from a
          pricing goal. See <TextLink href="/app-store-connect-pricing">App Store Connect pricing</TextLink>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">What you can import prices for</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "App download price", note: "App Store only" },
            { label: "Subscriptions", note: "App Store plans and Google Play base plans" },
            { label: "One-time products", note: "App Store in-app purchases and Google Play one-time products" },
          ].map((t) => (
            <div key={t.label} className="rounded-lg border border-zinc-800 p-4">
              <p className="font-semibold text-zinc-200 mb-1">{t.label}</p>
              <p className="text-sm text-zinc-400">{t.note}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-emerald-900/60 bg-emerald-950/20 p-6 text-center">
        <p className="font-semibold text-lg mb-2">Import your first price sheet</p>
        <p className="text-sm text-zinc-400 mb-5">
          Connecting and previewing are free with a StoreOps account.
        </p>
        <Link
          href="/connect"
          className="inline-block rounded-md bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
        >
          Connect a store
        </Link>
      </div>
    </PublicPageFrame>
  );
}
