import { appScreenMetadata } from "@/lib/app-screen-metadata";

export const metadata = appScreenMetadata(
  "Your Account",
  "Your StoreOps plan, billing, and device license.",
);

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
