import { appScreenMetadata } from "@/lib/app-screen-metadata";

export const metadata = appScreenMetadata(
  "Google Play Workspace",
  "Your Google Play products, country prices, and store listings in StoreOps.",
);

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
