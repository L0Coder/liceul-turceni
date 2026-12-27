import { SectionHeader, AnimatedSection } from "./SectionHeader";
import { OFERTA_PROPUSA } from "@/lib/data";
import { anAdmitere } from "@/lib/constants";

/** Clasele a IX-a pentru anul următor (OFERTA_PROPUSA din lib/data.ts), pe paginile Ofertă și Admitere.
    Fără date pentru anul de admitere în curs, secțiunea nu apare. */
export function OfertaPropusa() {
  const an = anAdmitere();
  const oferta = OFERTA_PROPUSA[an];
  if (!oferta) return null;
  return (
    <section id="oferta-propusa" className="py-20 md:py-24 px-6 border-b border-line scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeader label="Clasa a IX-a" title={`${oferta.aprobata ? "Oferta" : "Oferta propusă"} pentru ${an}–${an + 1}`}
            subtitle={oferta.aprobata
              ? "Clasele din planul de școlarizare aprobat."
              : "Clasele a IX-a propuse de consiliul profesoral. Este o propunere: numărul claselor și specializările se pot schimba până la aprobarea planului de școlarizare, care se publică pe site-ul ISJ Gorj."} />
        </AnimatedSection>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
          {oferta.clase.map((c, i) => (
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
  );
}
