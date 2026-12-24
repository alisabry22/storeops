import LandingPage from "@/components/LandingPage";
import { SiteFooter } from "@/components/SiteFooter";
import { pageMetadata } from "@/lib/public-pages";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <LandingPage />
      <SiteFooter />
    </>
  );
}
