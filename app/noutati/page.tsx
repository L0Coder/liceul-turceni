import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/SectionHeader";
import { fetchNoutati } from "@/lib/fetcher";
import { imagineCms } from "@/lib/sanity";
import { DesenAvizier } from "@/components/home/Desene";
import { culoareCategorie } from "@/lib/paleta";
import { PaginaAntet } from "@/components/ui/PaginaAntet";

export const metadata: Metadata = { title: "Noutăți", description: "Ultimele noutăți de la Liceul Tehnologic Turceni." };

// Revalidate every 60 seconds — picks up new CMS content
export const revalidate = 60;

export default async function NoutatiPage() {
  const noutati = await fetchNoutati();

  return (
    <div className="pt-[75px]">
      <Breadcrumbs items={[{ label: "Noutăți" }]} />
      <PaginaAntet culoare="galben" desen={<DesenAvizier className="w-full" />} eticheta="Avizier" titlu="Noutăți și anunțuri" subtitlu="Anunțurile oficiale ale liceului: an școlar, examene, vacanțe și evenimente." />
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto grid gap-5">
          {noutati.map((n: any, i: number) => (
            <AnimatedSection key={n._id || n.slug} delay={Math.min(i, 4) * 0.06}>
              <article id={n.slug} className="scroll-mt-24 rounded-3xl overflow-hidden bg-paper-2 grid md:grid-cols-[12rem_1fr]">
                <div className="flex md:block items-baseline justify-between gap-4 px-6 md:px-7 py-3 md:py-8 text-night" style={{ background: culoareCategorie(n.category) }}>
                  <div className="font-heading text-xl">{n.category}</div>
                  <div className="font-body text-[15px] font-medium md:mt-1">{n.date}</div>
                </div>
                <div className="px-6 md:px-8 py-6 md:py-8">
                  <h2 className="font-heading text-2xl md:text-3xl text-ink leading-snug">{n.title}</h2>
                  <p className="font-body text-[17px] text-ink-soft leading-[1.65] mt-3">{n.content}</p>
                  {n.imageUrl && (
                    <div className="mt-6 aspect-[16/9] overflow-hidden border border-line bg-paper-2">
                      {/* eslint-disable-next-line @next/next/no-img-element -- poza e deja micșorată de CDN-ul Sanity (imagineCms) */}
                      <img {...imagineCms(n.imageUrl, 800)} alt={n.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}
                </div>
              </article>
            </AnimatedSection>
          ))}
          {noutati.length === 0 && (
            <p className="font-body text-ink-soft py-12">Nu sunt noutăți momentan.</p>
          )}
        </div>
      </section>
    </div>
  );
}
