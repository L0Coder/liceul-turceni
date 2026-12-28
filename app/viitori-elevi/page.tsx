import type { Metadata } from "next";
import { SectionHeader, AnimatedSection } from "@/components/ui/SectionHeader";
import { GrilaProfiluri } from "@/components/ui/GrilaProfiluri";
import { PROFILE_ADMITERE } from "@/lib/data";
import { DesenRobot } from "@/components/home/Desene";
import { comune } from "@/lib/paleta";
import { PaginaAntet } from "@/components/ui/PaginaAntet";
import { ButonPlin, LinkSubliniat } from "@/components/ui/Buton";

export const metadata: Metadata = { title: "Pentru viitori elevi", description: `Ești în clasa a VIII-a? Descoperă ce oferă LTT: ${PROFILE_ADMITERE.length} profiluri de liceu, practică reală, Club Robotică.` };

const CULORI = [comune.turcoaz, comune.galben, comune.roz, comune.albastru, comune.verde, comune.violet];

export default function ViitoriEleviPage() {
  const motives = [
    { title: `${PROFILE_ADMITERE.length} profiluri de liceu`, desc: "De la informatică la electromecanică, teoretic sau tehnologic." },
    { title: "Practică reală", desc: "Ateliere echipate, practică la firme." },
    { title: "Club Robotică", desc: "Construiești roboți, mergi la competiții." },
    { title: "Erasmus+", desc: "Mobilitate în Grecia, septembrie–octombrie 2026." },
    { title: "Meserie cu certificat", desc: "Profilurile tehnice se încheie și cu certificat de calificare profesională." },
    { title: "Modernizare recentă", desc: "Mobilier nou, echipamente digitale prin PNRR (2025)." },
  ];
  const steps = [
    { n: "1", t: "Informează-te", d: "Explorează profilurile, compară-le." },
    { n: "2", t: "Vizitează-ne", d: "Ziua Porților Deschise — data se anunță în secțiunea Noutăți." },
    { n: "3", t: "Susține Evaluarea Națională", d: "Datele și resursele sunt pe pagina Examene." },
    { n: "4", t: "Depune dosarul", d: "După repartizare, vino la secretariat; termenul este pe pagina Admitere." },
    { n: "5", t: "Bun venit!", d: "Primul clopoțel: septembrie." },
  ];
  return (
    <div className="pt-[75px]">
      <PaginaAntet culoare="portocaliu" desen={<DesenRobot className="w-full" />} eticheta="Pentru clasa a VIII-a" titlu="Viitorul tău începe aici" subtitlu="Ești în clasa a VIII-a? Află ce poți învăța aici, ce clase se propun pentru anul viitor și cum te înscrii.">
        <ButonPlin href="/compara" ton="night">Compară profilurile</ButonPlin>
        <LinkSubliniat href="/admitere#oferta-propusa" pe="culoare">Clasele propuse pentru anul viitor</LinkSubliniat>
      </PaginaAntet>
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection><SectionHeader label="De ce noi" title="Ce te așteaptă la LTT" /></AnimatedSection>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {motives.map((m, i) => (
              <li key={m.title}>
                <AnimatedSection delay={i * 0.05} className="h-full rounded-3xl bg-paper-2 overflow-hidden">
                  <div aria-hidden="true" className="h-3" style={{ background: CULORI[i % CULORI.length] }} />
                  <div className="p-7">
                    <h3 className="font-heading text-2xl text-ink leading-tight">{m.title}</h3>
                    <p className="font-body text-[17px] leading-relaxed text-ink-soft mt-2">{m.desc}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-14 md:py-16 px-6 ltt-nuanta">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection><SectionHeader label="Profiluri" title="Alege ce ți se potrivește" /></AnimatedSection>
          <GrilaProfiluri />
        </div>
      </section>
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.4fr] gap-12">
          <AnimatedSection><SectionHeader label="Pași" title="Cum te înscrii" subtitle="De la prima vizită până la primul clopoțel." /></AnimatedSection>
          <div className="border-t border-line">
            {steps.map((s, i) => (
              <AnimatedSection key={s.n} delay={i * 0.08}>
                <div className="grid grid-cols-[4rem_1fr] gap-4 py-5 border-b border-line items-center">
                  <span className="w-12 h-12 rounded-full grid place-items-center font-heading text-2xl text-night" style={{ background: CULORI[i % CULORI.length] }}>{s.n}</span>
                  <div><h3 className="font-heading text-2xl text-ink">{s.t}</h3><p className="font-body text-[15px] text-ink-soft mt-1">{s.d}</p></div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
