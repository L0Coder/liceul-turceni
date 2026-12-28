import Link from "next/link";
import { SITE_URL } from "@/lib/constants";

interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ label: "Acasă", href: "/" }, ...items];

  // Schema.org BreadcrumbList for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-6 py-1.5">
        <ol className="flex flex-wrap items-center gap-1 font-body text-[14px] text-ink-soft">
          {crumbs.map((c, i) => (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">›</span>}
              {c.href && i < crumbs.length - 1 ? (
                <Link href={c.href} className="inline-block py-1.5 pr-1 hover:text-accent-text hover:underline underline-offset-4 transition-colors">{c.label}</Link>
              ) : (
                <span className="text-ink-soft">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
