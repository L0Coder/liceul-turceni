import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/SectionHeader";
import { fetchNoutati } from "@/lib/fetcher";
import { imagineCms } from "@/lib/sanity";
import { DesenAvizier } from "@/components/home/Desene";
import { culoareCategorie } from "@/lib/paleta";
import { PaginaAntet } from "@/components/ui/PaginaAntet";
import { DeschideAnunt } from "@/components/ui/DeschideAnunt";

export const metadata: Metadata = { title: "Noutăți", description: "Ultimele noutăți de la Liceul Tehnologic Turceni." };

/** Câte anunțuri apar întregi; celelalte se deschid la clic. */
const INTREGI = 4;

/** Textul complet al unui anunț; vine din panou sau din cod. */
function Detalii({ n }: { n: any }) {
  return (
    <>
      <p className="font-body text-[17px] text-ink-soft leading-[1.6] mt-3 whitespace-pre-line">{n.content}</p>
      {n.puncte && (
        <dl className="mt-4">
          {n.puncte.map(([eticheta, text]: [string, string]) => (
            <div key={eticheta} className="grid sm:grid-cols-[12.5rem_1fr] gap-x-6 py-2 border-t border-line font-body text-[16px] leading-snug">
              <dt className="font-bold text-ink">{eticheta}</dt><dd className="text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
      )}
      {n.sursa && <p className="font-body text-[14px] text-ink-soft mt-4">Sursa: {n.sursa}</p>}
      {n.imageUrl && (
        <div className="mt-6 aspect-[16/9] overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element -- poza e deja micșorată de CDN-ul Sanity (imagineCms) */}
          <img {...imagineCms(n.imageUrl, 800)} alt={n.title} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )}
    </>
  );
}

// Revalidate every 60 seconds — picks up new CMS content
export const revalidate = 60;

export default async function NoutatiPage() {
  const noutati = await fetchNoutati();

  return (
    <div className="pt-[75px]">
      <DeschideAnunt />
      <Breadcrumbs items={[{ label: "Noutăți" }]} />
      <PaginaAntet culoare="galben" desen={<DesenAvizier className="w-full" />} eticheta="Avizier" titlu="Noutăți și anunțuri" subtitlu="Anunțurile oficiale ale liceului: an școlar, examene, vacanțe și evenimente." />
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto grid gap-5">
          {noutati.slice(0, INTREGI).map((n: any, i: number) => (
            <AnimatedSection key={n._id || n.slug} delay={Math.min(i, 4) * 0.06}>
              <article id={n.slug} className="scroll-mt-24 rounded-3xl overflow-hidden bg-paper-2 grid md:grid-cols-[12rem_1fr]">
                <div className="flex md:block items-baseline justify-between gap-4 px-6 md:px-7 py-3 md:py-8 text-night" style={{ background: culoareCategorie(n.category) }}>
                  <div className="font-heading text-xl">{n.category}</div>
                  <div className="font-body text-[15px] font-medium md:mt-1">{n.date}</div>
                </div>
                <div className="px-6 md:px-8 py-6 md:py-8">
                  <h2 className="font-heading text-2xl md:text-3xl text-ink leading-snug">{n.title}</h2>
                  <Detalii n={n} />
                </div>
              </article>
            </AnimatedSection>
          ))}
          {noutati.length > INTREGI && (
            <div className="mt-6">
              <h2 className="font-heading text-3xl text-ink mb-5">Anunțuri mai vechi</h2>
              <div className="grid gap-3">
                {noutati.slice(INTREGI).map((n: any) => (
                  <details key={n._id || n.slug} id={n.slug} className="group scroll-mt-24 rounded-3xl bg-paper-2 px-6 md:px-8">
                    <summary className="flex items-center justify-between gap-5 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-xl">
                      <span>
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[15px] text-ink-soft">
                          <span className="rounded-lg px-2.5 py-0.5 font-bold text-night" style={{ background: culoareCategorie(n.category) }}>{n.category}</span>{n.date}
                        </span>
                        <span className="block font-heading text-xl md:text-2xl leading-tight text-ink mt-1.5">{n.title}</span>
                      </span>
                      <span aria-hidden="true" className="shrink-0 w-9 h-9 rounded-full bg-galben text-night font-bold text-xl grid place-items-center transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="pb-6"><Detalii n={n} /></div>
                  </details>
                ))}
              </div>
            </div>
          )}
          {noutati.length === 0 && (
            <p className="font-body text-ink-soft py-12">Nu sunt noutăți momentan.</p>
          )}
        </div>
      </section>
    </div>
  );
}
