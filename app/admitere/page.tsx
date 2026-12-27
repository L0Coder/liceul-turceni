import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { anAdmitere } from "@/lib/constants";
import type { Metadata } from "next";
import { SectionHeader, AnimatedSection } from "@/components/ui/SectionHeader";
import { ADMITERE, OFERTA_PROPUSA, PROFILE_ADMITERE, calendarAdmitere, calendarAdmitereOficial } from "@/lib/data";
import { CONTACT } from "@/lib/constants";
import { PaginaAntet } from "@/components/ui/PaginaAntet";
import { GrilaProfiluri } from "@/components/ui/GrilaProfiluri";
import { ButonCerneala, LinkSubliniat } from "@/components/ui/Buton";

export const metadata: Metadata = { title: `Admitere ${anAdmitere()}`, description: "Documente, calendar și profiluri disponibile la Liceul Tehnologic Turceni." };

export default function AdmiterePage() {
  const an = anAdmitere();
  const propunere = OFERTA_PROPUSA[an];
  return (
    <div className="pt-28">
      <Breadcrumbs items={[{ label: `Admitere ${anAdmitere()}` }]} />
      <PaginaAntet eticheta="Clasa a IX-a" titlu={<>Admitere {anAdmitere()}</>} subtitlu={<>Depuneți dosarele la secretariat, {CONTACT.adresa}.</>}>
        <ButonCerneala href="/contact">Contactează secretariatul</ButonCerneala>
        <LinkSubliniat href="/oferta">Vezi profilurile</LinkSubliniat>
      </PaginaAntet>
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20">
          <AnimatedSection>
            <SectionHeader label="Dosarul" title="Documente necesare" />
            <ol className="border-t border-line">
              {ADMITERE.documente.map((d, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 border-b border-line font-body text-[15px] text-ink">
                  <span className="font-heading ltt-accent">{String(i + 1).padStart(2, "0")}</span>{d}
                </li>
              ))}
            </ol>
            <p className="font-body text-[13px] text-ink-soft mt-4">{ADMITERE.nota}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <SectionHeader label="Termene" title="Calendar admitere" />
            <ol className="border-t border-line">
              {calendarAdmitere().map((c, i) => (
                <li key={i} className="grid grid-cols-[9rem_1fr] gap-4 py-4 border-b border-line">
                  <span className="ltt-kicker !text-[10px] ltt-accent pt-1.5">{c.data}</span>
                  <span className="font-heading text-xl text-ink">{c.eveniment}</span>
                </li>
              ))}
            </ol>
            <p className="font-body text-[13px] text-ink-soft mt-4">
              {calendarAdmitereOficial()
                ? <>Datele sunt cele din calendarul admiterii stabilit de Ministerul Educației și Cercetării. Înainte de fiecare etapă, verificați anunțurile oficiale pe <a href="https://www.edu.ro/admitere-liceu-si-inv-profesional" target="_blank" rel="noopener noreferrer" className="ltt-accent underline underline-offset-2 hover:decoration-2">edu.ro</a> și la <a href="https://www.isjgorj.ro/admitere/" target="_blank" rel="noopener noreferrer" className="ltt-accent underline underline-offset-2 hover:decoration-2">ISJ Gorj</a>.</>
                : "Calendar orientativ. Datele exacte se stabilesc prin ordin al ministrului educației și se publică în secțiunea Noutăți."}
            </p>
          </AnimatedSection>
        </div>
      </section>
      {propunere && (
        <section id="oferta-propusa" className="py-20 md:py-24 px-6 border-t border-line scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection>
              <SectionHeader label={`An școlar ${an}–${an + 1}`} title={propunere.aprobata ? "Clasele a IX-a" : "Oferta propusă"}
                subtitle={propunere.aprobata
                  ? "Clasele din planul de școlarizare aprobat."
                  : "Clasele a IX-a propuse de consiliul profesoral. Este o propunere: numărul claselor și specializările se pot schimba până la aprobarea planului de școlarizare, care se publică pe site-ul ISJ Gorj."} />
            </AnimatedSection>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
              {propunere.clase.map((c, i) => (
                <li key={c.titlu} className="border-r border-b border-line p-7">
                  <span className="font-heading text-sm ltt-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-heading text-2xl text-ink mt-3 leading-snug">{c.titlu}</h3>
                  <div className="ltt-kicker !text-[10px] text-ink-soft mt-2">{c.filiera}</div>
                  {c.detaliu && <p className="font-body text-[14px] text-ink-soft mt-3">{c.detaliu}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <section className="py-20 md:py-24 px-6 ltt-nuanta">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection><SectionHeader label="Profiluri" title="Alege-ți viitorul" subtitle={`În 2026–2027, clasele a IX-a au fost la aceste ${PROFILE_ADMITERE.length} profiluri, teoretic și tehnologic. Oferta pentru ${an} se confirmă prin planul de școlarizare aprobat. Școala profesională nu mai primește elevi în clasa a IX-a.`} /></AnimatedSection>
          <GrilaProfiluri />
        </div>
      </section>
    </div>
  );
}