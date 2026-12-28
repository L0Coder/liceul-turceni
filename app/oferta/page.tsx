import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Metadata } from "next";
import { AnimatedSection, SectionHeader } from "@/components/ui/SectionHeader";
import { Fotografie } from "@/components/ui/Fotografie";
import { fotografiiReale } from "@/lib/imagini";
import { culoareProfil } from "@/lib/paleta";
import { PROFILE_ADMITERE as PROFILE, PROFILE_FARA_INSCRIERI, FILIERA } from "@/lib/data";
import { anAdmitere, anScolarCurent } from "@/lib/constants";
import { PaginaAntet } from "@/components/ui/PaginaAntet";
import { ButonPlin, LinkSubliniat, Kicker } from "@/components/ui/Buton";
import { NotaOferta } from "@/components/ui/NotaOferta";
import { OfertaPropusa } from "@/components/ui/OfertaPropusa";
import { DESEN_PROFIL, DesenElevi } from "@/components/home/Desene";

export const metadata: Metadata = { title: "Oferta educațională", description: `Cele ${PROFILE.length} profiluri de liceu ale Liceului Tehnologic Turceni: teoretic și tehnologic.` };

export default function OfertaPage() {
  return (
    <div className="pt-[75px]">
      <Breadcrumbs items={[{ label: "Oferta educațională" }]} />
      <PaginaAntet culoare="turcoaz" desen={<DesenElevi className="w-full" />} eticheta="Liceu teoretic și tehnologic" titlu="Oferta educațională" subtitlu={`Clasele propuse pentru admiterea din ${anAdmitere()} și profilurile care funcționează acum.`}>
        <ButonPlin href="/compara" ton="night">Compară profilurile</ButonPlin>
        <LinkSubliniat href="/admitere" pe="culoare">Admitere {anAdmitere()}</LinkSubliniat>
      </PaginaAntet>

      {/* Întâi oferta pentru admiterea următoare, apoi profilurile care funcționează acum */}
      <OfertaPropusa />

      <div className="px-6 pt-14 md:pt-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label={`An școlar ${anScolarCurent().replace("-", "–")}`} title="Profilurile de acum" subtitle="Profilurile la care s-au format clase a IX-a în acest an școlar, cu disciplinele, competențele și drumurile de după." />
        </div>
      </div>

      {/* cuprins */}
      <nav aria-label="Profiluri" className="px-6 pb-4">
        <ul className="ltt-plin max-w-6xl mx-auto flex flex-wrap gap-2 sm:gap-3">
          {PROFILE.map(p => (
            <li key={p.slug}>
              <a href={`#${p.slug}`} className="inline-flex items-center min-h-11 rounded-full px-3.5 sm:px-5 font-body font-bold text-[15px] sm:text-[16px] text-night hover:underline underline-offset-4" style={{ background: culoareProfil(p.slug) }}>{p.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 pb-16 md:pb-20">
        {PROFILE.map(p => {
          const Desen = DESEN_PROFIL[p.slug];
          const foto = fotografiiReale(p.imagini)[0];
          return (
            <AnimatedSection key={p.slug}>
              <article id={p.slug} className="scroll-mt-24 max-w-6xl mx-auto mt-8 rounded-[2rem] overflow-hidden bg-paper-2">
                <div className="ltt-plin text-night grid md:grid-cols-[1.5fr_1fr] gap-6 items-center px-6 sm:px-10 py-6 md:py-10" style={{ background: culoareProfil(p.slug) }}>
                  <div>
                    <div className="ltt-kicker">{FILIERA[p.slug]}</div>
                    <h2 className="font-heading text-4xl md:text-[3.2rem] leading-[1.02] mt-2">{p.title}</h2>
                    <p className="font-body font-bold text-[19px] leading-snug mt-4 max-w-xl">{p.shortDesc}</p>
                    {p.specializari && <p className="font-body text-[16px] leading-relaxed mt-3 max-w-xl"><strong>Specializări:</strong> {p.specializari.join(" / ")}</p>}
                    <NotaOferta slug={p.slug} className="mt-4" />
                  </div>
                  {foto
                    ? <div className="relative aspect-[16/10] rounded-2xl overflow-hidden"><Fotografie src={foto} alt={p.title} /></div>
                    : Desen && <Desen className="hidden sm:block w-40 md:w-full max-w-[230px] md:justify-self-center" />}
                </div>
                <div className="px-6 sm:px-10 py-6 md:py-10">
                  <p className="font-body text-[17px] text-ink leading-[1.7] max-w-3xl">{p.fullDesc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-5 mt-6 sm:mt-8">
                    {[{ t: "Ce înveți", d: p.discipline }, { t: "Ce știi să faci", d: p.competente }, { t: "Ce poți deveni", d: p.perspective }].map(c => (
                      <div key={c.t}>
                        <h3 className="font-heading text-xl text-ink pb-2.5 border-b-4" style={{ borderColor: culoareProfil(p.slug) }}>{c.t}</h3>
                        {/* pe telefon, elementele curg pe rând, ca pagina să rămână scurtă */}
                        <ul className="mt-2 flex flex-wrap gap-x-2 sm:block">{c.d.map((x, k) => <li key={x} className="font-body text-[16px] text-ink-soft py-0.5 sm:py-1.5">{x}{k < c.d.length - 1 && <span aria-hidden="true" className="sm:hidden"> ·</span>}</li>)}</ul>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </AnimatedSection>
          );
        })}
      </div>

      {/* Profilurile fără clasă a IX-a: doar o notă, pentru elevii și părinții din clasele mai mari */}
      {PROFILE_FARA_INSCRIERI.length > 0 && (
        <div className="px-6 pt-16 md:pt-20 ltt-nuanta">
          <div className="max-w-6xl mx-auto"><Kicker className="text-ink-soft">Fără înscrieri în clasa a IX-a</Kicker></div>
        </div>
      )}
      {PROFILE_FARA_INSCRIERI.map(p => (
        <section key={p.slug} id={p.slug} className="scroll-mt-28 px-6 py-12 md:py-14 ltt-nuanta">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] gap-6 md:gap-16">
            <div>
              <div className="ltt-kicker ltt-accent">{FILIERA[p.slug]}</div>
              <h2 className="font-heading text-3xl md:text-4xl text-ink mt-3">{p.title}</h2>
            </div>
            <div className="max-w-2xl">
              <p className="font-body text-[17px] text-ink leading-[1.7]">{p.faraInscrieri}</p>
              {p.specializari && <p className="font-body text-[15px] text-ink-soft leading-[1.7] mt-3">Specializări: {p.specializari.join(", ").toLowerCase()}.</p>}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
