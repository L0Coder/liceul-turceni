import { SectionHeader, AnimatedSection } from "./SectionHeader";
import { OFERTA_PROPUSA } from "@/lib/data";
import { anAdmitere } from "@/lib/constants";
import { culoareProfil } from "@/lib/paleta";
import { DESEN_PROFIL } from "@/components/home/Desene";

/** Clasele a IX-a pentru anul următor (OFERTA_PROPUSA din lib/data.ts), pe paginile Ofertă și Admitere.
    Fără date pentru anul de admitere în curs, se afișează `rezerva` (implicit nimic). */
export function OfertaPropusa({ rezerva = null }: { rezerva?: React.ReactNode }) {
  const an = anAdmitere();
  const oferta = OFERTA_PROPUSA[an];
  if (!oferta) return rezerva;
  return (
    <section id="oferta-propusa" className="py-14 md:py-16 px-6 border-b border-line scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeader label="Clasa a IX-a" title={`${oferta.aprobata ? "Oferta" : "Oferta propusă"} pentru ${an}–${an + 1}`}
            subtitle={oferta.aprobata
              ? "Clasele din planul de școlarizare aprobat."
              : "Clasele a IX-a propuse de consiliul profesoral. Este o propunere: numărul claselor și specializările se pot schimba până la aprobarea planului de școlarizare, care se publică pe site-ul ISJ Gorj."} />
        </AnimatedSection>
        <ol className="ltt-plin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {oferta.clase.map(c => {
            const Desen = DESEN_PROFIL[c.slug];
            return (
              <li key={c.titlu} className="grid grid-cols-[minmax(0,1fr)_4rem] sm:grid-cols-[minmax(0,1fr)_5rem] gap-3 items-center rounded-3xl px-5 py-4 sm:p-6 text-night" style={{ background: culoareProfil(c.slug) }}>
                <div>
                  <div className="ltt-kicker">{c.filiera}</div>
                  <h3 className="font-heading text-2xl leading-[1.08] mt-1">{c.titlu}</h3>
                  {c.detaliu && <p className="font-body text-[16px] leading-snug mt-2">{c.detaliu}</p>}
                </div>
                {Desen && <Desen className="w-full" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
