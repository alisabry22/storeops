import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteUrl, publicPage } from "@/lib/public-pages";

/** Shared chrome for public guide pages: breadcrumb, content column, footer. */
export function PublicPageFrame({ path, children }: { path: string; children: React.ReactNode }) {
  const page = publicPage(path);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "StoreOps", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: page.label, item: absoluteUrl(page.path) },
    ],
  };

  return (
    <>
      <main id="main-content" className="w-full max-w-3xl mx-auto px-6 py-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="text-emerald-400 hover:text-emerald-300">StoreOps</Link></li>
            <li aria-hidden="true" className="text-zinc-600">/</li>
            <li aria-current="page" className="text-zinc-400">{page.label}</li>
          </ol>
        </nav>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

/** Link inside running text, internal or to an official source. */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "text-emerald-400 underline decoration-emerald-800 underline-offset-2 hover:text-emerald-300";
  if (href.startsWith("/")) return <Link href={href} className={className}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
