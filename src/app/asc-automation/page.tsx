import Link from "next/link";
import { PublicPageFrame, TextLink } from "@/components/PublicPageFrame";
import { pageMetadata } from "@/lib/public-pages";

const PATH = "/asc-automation";

export const metadata = pageMetadata(PATH);

export default function AscAutomationPage() {
  return (
    <PublicPageFrame path={PATH}>
      <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
        App Store Connect automation: fastlane or StoreOps?
      </h1>
      <p className="text-lg text-zinc-400 leading-relaxed mb-10">
        Use fastlane to build, upload, and submit your app from a script. Use StoreOps to change
        prices in many countries, reprice subscriptions, and edit listing text with a review
        step. They do different jobs and work well together.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">fastlane and StoreOps compared</h2>
        <div className="rounded-xl border border-zinc-800 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900">
              <tr className="text-left text-zinc-400">
                <th className="px-4 py-3 font-medium">Task</th>
                <th className="px-4 py-3 font-medium">fastlane</th>
                <th className="px-4 py-3 font-medium">StoreOps</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Runs on", "Your Mac or a build server, with Ruby", "Your browser"],
                ["Build, upload, and submit", "Yes", "No"],
                ["App price", "One price in your base country", "A price for each country"],
                ["Subscription prices", "Not part of deliver", "A price for each country, with subscriber impact"],
                ["Check before sending", "HTML summary of text and screenshots", "Current and new price for every country"],
                ["Backup of old prices", "Not part of deliver", "Saved before each price change"],
                ["Screenshots", "Yes", "No"],
              ].map(([task, fl, so], i) => (
                <tr key={task} className={i > 0 ? "border-t border-zinc-800/60" : ""}>
                  <td className="px-4 py-3 font-medium text-zinc-200">{task}</td>
                  <td className="px-4 py-3 text-zinc-400">{fl}</td>
                  <td className="px-4 py-3 text-zinc-200">{so}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-zinc-400">
          The fastlane column describes its App Store upload action,{" "}
          <TextLink href="https://docs.fastlane.tools/actions/deliver/">deliver</TextLink>, as
          documented on December 24, 2026. You can add more to fastlane with your own scripts.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">What StoreOps handles</h2>
        <div className="space-y-4">
          {[
            {
              title: "App Store prices in 175 countries",
              body: "Set country prices from a pricing goal, a base price, or a CSV, then review and apply them together.",
            },
            {
              title: "Subscription repricing",
              body: "Change a plan in every country and see which changes reach current subscribers. StoreOps follows Apple's scheduling rules when it applies them.",
            },
            {
              title: "Listing text in every language",
              body: "Edit descriptions, keywords, promotional text, and What's New for all your languages on one screen, then save them together.",
            },
            {
              title: "In-app purchase prices",
              body: "Change one-time purchase prices per country. StoreOps reads them again afterwards and reports any that do not match.",
            },
            {
              title: "Price backups",
              body: "Old prices are saved before each price change. You can restore them under Apple's scheduling rules, but completed charges and renewals stay as they are.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-lg border border-zinc-800 p-4">
              <h3 className="font-semibold text-zinc-200 mb-1">{f.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">When to use each one</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          Pick fastlane when the job should run without a person, such as sending every build to
          TestFlight. Pick StoreOps when a person should look before it goes live, such as a price
          change in 175 countries.
        </p>
        <p className="text-zinc-400 leading-relaxed">
          Both use the <TextLink href="/asc-api">App Store Connect API</TextLink>. For prices, start
          with <TextLink href="/app-store-connect-pricing">App Store Connect pricing</TextLink>. For
          listing text, see the <TextLink href="/metadata-tool">App Store metadata editor</TextLink>.
        </p>
      </section>

      <div className="rounded-xl border border-emerald-900/60 bg-emerald-950/20 p-6 text-center">
        <p className="font-semibold text-lg mb-2">Review your App Store prices in the browser</p>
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
