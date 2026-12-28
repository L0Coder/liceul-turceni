import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Metadata } from "next";
import { SectionHeader, AnimatedSection } from "@/components/ui/SectionHeader";
import { AbsolventiMap } from "@/components/ui/Widgets";
import { CONTINUT_VERIFICAT } from "@/lib/data";
import { EXAMENE } from "@/lib/data";
import { aziRO, incheiata } from "@/lib/timp";
import { PaginaAntet } from "@/components/ui/PaginaAntet";

export const metadata: Metadata = { title: "Examene", description: "Calendarul simulărilor, al Evaluării Naționale, al Bacalaureatului și al certificării calificării, cu linkuri către rezultate." };

const resurse = [
  { label: "Rezultate BAC — PlusEdu (fostul BacPlus)", href: "https://www.plusedu.ro/i/liceul-tehnologic-turceni", desc: "Statistici complete pe ani, specializări, clase." },
  { label: "Rezultate EN — PlusEdu (fostul BacPlus)", href: "https://www.plusedu.ro/i/liceul-tehnologic-turceni/gimnaziu", desc: "Medii Evaluare Națională pe ani." },
  { label: "Bacalaureat.edu.ro", href: "https://bacalaureat.edu.ro/", desc: "Rezultate oficiale, Ministerul Educației și Cercetării." },
  { label: "Evaluare.edu.ro", href: "https://evaluare.edu.ro/", desc: "Rezultate oficiale Evaluare Națională." },
];

export default function ExamenePage() {
  const azi = aziRO();
  return (
    <div className="pt-[75px]">
      <Breadcrumbs items={[{ label: "Examene" }]} />
      <PaginaAntet eticheta="Bacalaureat · Evaluare Națională" titlu="Examene" subtitlu="Simulări, Evaluare Națională, Bacalaureat și certificarea calificării, cu linkuri către rezultate." />

      {/* Calendare BAC, EN, Rezultate */}
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {EXAMENE.map((x, i) => (
            <AnimatedSection key={x.titlu} delay={(i % 3) * 0.08}>
              <h2 className="font-heading text-[1.7rem] leading-tight text-ink pb-3 border-b-4 border-turcoaz">{x.titlu}</h2>
              <ul>
                {x.etape.map(e => {
                  const gata = incheiata(e.pana, azi);
                  return (
                    <li key={e.text} className={`font-body text-[16px] py-2.5 border-b border-line ${gata ? "text-ink-soft" : "text-ink"}`}>
                      {e.text}{gata && <span className="text-[14px] font-bold"> · încheiat</span>}
                    </li>
                  );
                })}
              </ul>
              <p className="font-body text-[14px] text-ink-soft mt-3">Sursa: {x.sursa}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Rezultate oficiale — linkuri externe */}
      <section className="py-14 md:py-16 px-6 ltt-nuanta">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionHeader label="Rezultate" title="Unde găsiți rezultatele" subtitle="Site-urile ministerului au rezultatele oficiale; PlusEdu este un site privat, cu statistici pe ani." />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 border-t border-line">
              {resurse.map((r, i) => (
                <li key={i} className="border-b border-line">
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex justify-between items-center gap-6 py-5">
                    <span>
                      <span className="block font-heading text-xl text-ink group-hover:text-accent-text transition-colors">{r.label}</span>
                      <span className="block font-body text-[14px] text-ink-soft mt-1">{r.desc}</span>
                    </span>
                    <span aria-hidden="true" className="text-ink-soft">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* Harta absolvenților — doar după ce școala confirmă cifrele (lib/data.ts) */}
      {CONTINUT_VERIFICAT.absolventi && (
      <section id="absolventi" className="py-14 md:py-16 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection><SectionHeader label="Absolvenți" title="Unde ajung elevii noștri" /></AnimatedSection>
          <AnimatedSection delay={0.1}><AbsolventiMap /></AnimatedSection>
        </div>
      </section>
      )}
    </div>
  );
}
