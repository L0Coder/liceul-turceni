import Link from "next/link";
import { SITE_URL } from "@/lib/constants";

/** „Acasă › Pagina”, în antetul paginilor interioare. Ia culoarea textului din jur. */
export function Breadcrumbs({ pagina }: { pagina: string }) {
  // Schema.org BreadcrumbList for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Acasă", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: pagina },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 font-body text-[14px]">
          <li><Link href="/" className="inline-block py-1.5 pr-1 hover:underline underline-offset-4">Acasă</Link></li>
          <li className="flex items-center gap-1.5"><span aria-hidden="true">›</span><span aria-current="page">{pagina}</span></li>
        </ol>
      </nav>
    </>
  );
}
