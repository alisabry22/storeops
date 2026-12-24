import { appScreenMetadata } from "@/lib/app-screen-metadata";

export const metadata = appScreenMetadata(
  "Your App Store Apps",
  "Your App Store apps, country prices, subscriptions, and listings in StoreOps.",
);

export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
