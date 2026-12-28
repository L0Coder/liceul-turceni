import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/SectionHeader";
import { Fotografie } from "@/components/ui/Fotografie";
import { SCENA_GALERIE, DesenElevi } from "@/components/home/Desene";
import { GALERIE_CATEGORII } from "@/lib/data";
import { fotografiiReale } from "@/lib/imagini";
import { fetchGalerie } from "@/lib/fetcher";
import { imagineCms } from "@/lib/sanity";
import { PaginaAntet } from "@/components/ui/PaginaAntet";

export const metadata: Metadata = { title: "Galerie", description: "Viața la LTT: laboratoare, ateliere, club de robotică, sport, evenimente și Erasmus+." };
export const revalidate = 60;

export default async function GaleriePage() {
  const dinPanou = await fetchGalerie();
  return (
    <div className="pt-[75px]">
      <Breadcrumbs items={[{ label: "Galerie" }]} />
      <PaginaAntet culoare="albastru" desen={<DesenElevi className="w-full" />} eticheta="Viața la liceu" titlu="Galerie" subtitlu="Laboratoare, ateliere, clubul de robotică, sport, evenimente și mobilități Erasmus+." />
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {GALERIE_CATEGORII.map(cat => {
            const { Desen, culoare } = SCENA_GALERIE[cat.slug];
            const locale = fotografiiReale(cat.imagini);
            const cms = dinPanou.filter(f => f.category === cat.slug && f.imageUrl);
            const arePoze = locale.length + cms.length > 0;
            return (
              <AnimatedSection key={cat.slug} className={arePoze ? "md:col-span-2" : ""}>
                <article id={cat.slug} className="scroll-mt-24 h-full rounded-[2rem] overflow-hidden bg-paper-2">
                  <div className="grid place-items-center px-6 py-7 h-64" style={{ background: culoare }}><Desen className="h-full max-w-full" /></div>
                  <div className="px-7 py-6">
                    <h2 className="font-heading text-3xl text-ink">{cat.label}</h2>
                    <p className="font-body text-[17px] text-ink-soft leading-relaxed mt-1.5">{cat.desc}</p>
                  </div>
                  {arePoze && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-7 pb-7">
                      {cms.map(f => (
                        <figure key={f._id}>
                          <div className="aspect-[16/10] rounded-2xl overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element -- poza e deja micșorată de CDN-ul Sanity (imagineCms) */}
                            <img {...imagineCms(f.imageUrl!, 800)} alt={f.title} className="w-full h-full object-cover" loading="lazy" />
                          </div>
                          <figcaption className="font-body text-[15px] text-ink-soft mt-2">{f.title}</figcaption>
                        </figure>
                      ))}
                      {locale.map(img => <figure key={img} className="relative aspect-[16/10] rounded-2xl overflow-hidden"><Fotografie src={img} alt={cat.label} /></figure>)}
                    </div>
                  )}
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </section>
    </div>
  );
}
