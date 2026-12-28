import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { anAdmitere } from "@/lib/constants";
import type { Metadata } from "next";
import { SectionHeader, AnimatedSection } from "@/components/ui/SectionHeader";
import { ADMITERE, OFERTA_PROPUSA, calendarAdmitere, calendarAdmitereOficial } from "@/lib/data";
import { CONTACT } from "@/lib/constants";
import { aziRO, incheiata } from "@/lib/timp";
import { PaginaAntet } from "@/components/ui/PaginaAntet";
import { DesenToca } from "@/components/home/Desene";
import { OfertaPropusa } from "@/components/ui/OfertaPropusa";
import { GrilaProfiluri } from "@/components/ui/GrilaProfiluri";
import { ButonPlin, LinkSubliniat } from "@/components/ui/Buton";

export const metadata: Metadata = { title: `Admitere ${anAdmitere()}`, description: "Documente, calendar și profiluri disponibile la Liceul Tehnologic Turceni." };

export default function AdmiterePage() {
  const an = anAdmitere();
  const azi = aziRO();
  return (
    <div className="pt-[75px]">
      <Breadcrumbs items={[{ label: `Admitere ${anAdmitere()}` }]} />
      <PaginaAntet culoare="galben" desen={<DesenToca className="w-full" />} eticheta="Clasa a IX-a" titlu={<>Admitere {anAdmitere()}</>} subtitlu={<>Depuneți dosarele la secretariat, {CONTACT.adresa}.</>}>
        <ButonPlin href="/contact" ton="night">Contactează secretariatul</ButonPlin>
        <LinkSubliniat href="/oferta" pe="culoare">Vezi profilurile</LinkSubliniat>
      </PaginaAntet>
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20">
          <AnimatedSection>
            <SectionHeader label="Dosarul" title="Documente necesare" />
            <ol className="border-t border-line">
              {ADMITERE.documente.map((d, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 border-b border-line font-body text-[16px] text-ink">
                  <span aria-hidden="true" className="w-8 h-8 rounded-full bg-galben text-night grid place-items-center font-heading">{i + 1}</span>{d}
                </li>
              ))}
            </ol>
            <p className="font-body text-[14px] text-ink-soft mt-4">{ADMITERE.nota}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <SectionHeader label="Termene" title="Calendar admitere" />
            <ol className="border-t border-line">
              {calendarAdmitere().map(c => {
                const gata = incheiata(c.pana, azi);
                return (
                  <li key={c.eveniment} className="grid sm:grid-cols-[11rem_1fr] gap-x-4 py-3.5 border-b border-line">
                    <span className={`font-body font-bold text-[16px] ${gata ? "text-ink-soft" : "ltt-accent"}`}>{c.data}</span>
                    <span className={`font-body text-[17px] leading-snug ${gata ? "text-ink-soft" : "text-ink"}`}>{c.eveniment}{gata && <span className="text-[14px] font-bold"> · încheiat</span>}</span>
                  </li>
                );
              })}
            </ol>
            <p className="font-body text-[14px] text-ink-soft mt-4">
              {calendarAdmitereOficial()
                ? <>Datele sunt cele din calendarul admiterii stabilit de Ministerul Educației și Cercetării. Înainte de fiecare etapă, verificați anunțurile oficiale pe <a href="https://www.edu.ro/admitere-liceu-si-inv-profesional" target="_blank" rel="noopener noreferrer" className="ltt-accent underline underline-offset-2 hover:decoration-2">edu.ro</a> și la <a href="https://www.isjgorj.ro/admitere/" target="_blank" rel="noopener noreferrer" className="ltt-accent underline underline-offset-2 hover:decoration-2">ISJ Gorj</a>.</>
                : "Calendar orientativ. Datele exacte se stabilesc prin ordin al ministrului educației și se publică în secțiunea Noutăți."}
            </p>
          </AnimatedSection>
        </div>
      </section>
      <OfertaPropusa />
      {OFERTA_PROPUSA[an]
        ? (
          <section className="py-12 px-6 ltt-nuanta">
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
              <p className="font-body text-[17px] leading-relaxed text-ink max-w-2xl">Vrei să știi ce se învață la fiecare profil? Le găsești descrise pe pagina Ofertă. Școala profesională nu mai primește elevi în clasa a IX-a.</p>
              <LinkSubliniat href="/oferta">Oferta educațională</LinkSubliniat>
            </div>
          </section>
        )
        : (
          <section className="py-14 md:py-16 px-6 ltt-nuanta">
            <div className="max-w-6xl mx-auto">
              <AnimatedSection><SectionHeader label="Profiluri" title="Alege-ți profilul" subtitle={`Oferta pentru ${an} se confirmă prin planul de școlarizare aprobat. Școala profesională nu mai primește elevi în clasa a IX-a.`} /></AnimatedSection>
              <GrilaProfiluri />
            </div>
          </section>
        )}
    </div>
  );
}