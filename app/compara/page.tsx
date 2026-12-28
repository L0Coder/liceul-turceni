"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/SectionHeader";
import { PROFILE_ADMITERE as PROFILE, FILIERA } from "@/lib/data";
import { culoareProfil } from "@/lib/paleta";
import { DESEN_PROFIL } from "@/components/home/Desene";
import { NotaOferta } from "@/components/ui/NotaOferta";
import { PaginaAntet } from "@/components/ui/PaginaAntet";

export default function ComparaPage() {
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (s: string) => setSel(p => p.includes(s) ? p.filter(x => x !== s) : p.length < 3 ? [...p, s] : p);
  const selected = PROFILE.filter(p => sel.includes(p.slug));
  return (
    <div className="pt-[75px]">
      <PaginaAntet culoare="roz" eticheta="Unul lângă altul" titlu="Compară profilurile" subtitlu="Alege două sau trei profiluri și pune-le față în față." />
      <section className="py-5 px-6 bg-paper/95 backdrop-blur border-b border-line sticky top-[75px] z-40">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2">
          {PROFILE.map(p => {
            const activ = sel.includes(p.slug);
            return (
              <button key={p.slug} onClick={() => toggle(p.slug)} aria-pressed={activ}
                className={`min-h-11 rounded-full border-2 font-body font-bold text-[16px] px-5 transition-colors ${activ ? "text-night border-transparent" : "text-ink border-chenar hover:border-ink"}`}
                style={activ ? { background: culoareProfil(p.slug) } : undefined}>
                {p.title}
              </button>
            );
          })}
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {selected.length < 2 ? (
            <div className="py-16 max-w-md">
              <p className="font-heading text-3xl text-ink">{selected.length === 0 ? "Alege două sau trei profiluri." : "Mai alege unul."}</p>
              <p className="font-body text-[16px] text-ink-soft mt-3">Le vei vedea unul lângă altul: discipline, competențe și ce poți face după.</p>
            </div>
          ) : (
            <AnimatedSection>
              <div className={`grid gap-5 md:gap-y-0 ${selected.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-3"}`}>
                {/* pe calculator, secțiunile stau la aceeași înălțime în toate coloanele (subgrid) */}
                {selected.map(p => {
                  const Desen = DESEN_PROFIL[p.slug];
                  return (
                    <div key={p.slug} className="rounded-3xl overflow-hidden ltt-caseta md:grid md:grid-rows-subgrid md:row-span-6 md:gap-y-0">
                      <div className="p-7 text-night" style={{ background: culoareProfil(p.slug) }}>
                        {Desen && <Desen className="w-28" />}
                        <div className="ltt-kicker mt-4">{FILIERA[p.slug]}</div>
                        <h2 className="font-heading text-3xl leading-tight mt-1">{p.title}</h2>
                        <NotaOferta slug={p.slug} className="mt-3" />
                      </div>
                      <div className="px-7 pt-7">
                      {p.specializari && <p className="font-body text-[14px] text-ink mt-2 leading-snug">{p.specializari.join(" / ")}</p>}
                      <p className="font-heading text-ink-soft mt-2">{p.shortDesc}</p>
                      </div>
                      {[{ t: "Ce înveți", d: p.discipline }, { t: "Ce știi să faci", d: p.competente }, { t: "Ce poți deveni", d: p.perspective }].map(sec => (
                        <div key={sec.t} className="px-7 pt-6">
                          <h3 className="font-heading text-xl text-ink pb-2 border-b-4" style={{ borderColor: culoareProfil(p.slug) }}>{sec.t}</h3>
                          <ul>{sec.d.map(item => <li key={item} className="font-body text-[15px] text-ink-soft py-1.5">{item}</li>)}</ul>
                        </div>
                      ))}
                      <div className="px-7 pt-5 pb-7"><Link href={`/oferta#${p.slug}`} className="inline-block font-body font-bold text-[16px] text-ink underline decoration-accent decoration-[3px] underline-offset-[6px] py-2.5">Detalii profil</Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    </div>
  );
}
