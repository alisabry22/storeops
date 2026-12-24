import { appScreenMetadata } from "@/lib/app-screen-metadata";

export const metadata = appScreenMetadata(
  "Connect Your Stores",
  "Connect App Store Connect or Google Play to StoreOps to see your live prices and listings.",
);

export default function ConnectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
