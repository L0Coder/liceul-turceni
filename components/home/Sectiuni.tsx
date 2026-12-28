import Link from "next/link";
import { InView } from "./InView";
import { DesenScoala, DesenCaiet, DesenBalon, DesenAtelier, DesenToca } from "./Desene";
import { TESTIMONIALE, PROFILE_ADMITERE, calendarAdmitere, calendarAdmitereOficial, numarInLitere } from "@/lib/data";
import { QUICK_ACCESS, anAdmitere, anScolarCurent } from "@/lib/constants";
import { aziRO, incheiata } from "@/lib/timp";
import { comune, culoareCategorie, tema } from "@/lib/paleta";
import { ButonPlin, LinkSubliniat, Kicker } from "@/components/ui/Buton";
import { GrilaProfiluri } from "@/components/ui/GrilaProfiluri";

/* Secțiunile primei pagini, în ordinea afișării. Pe suprafețele colorate textul e mereu `night`. */

const TITLU = "ltt-rise font-heading text-4xl md:text-[3.2rem] leading-[1.05] text-balance";

/* ═══ HERO ═══ */

export function HeroAcasa({ admitere, elevi, ani, profileCount }: { admitere: number; elevi: number; ani: string; profileCount: number }) {
  return (
    <section className="ltt-plin bg-galben text-night pt-[75px] overflow-hidden">
      <InView threshold={0.05} className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.02fr_1fr] gap-x-10 gap-y-8 items-center pt-10 lg:pt-12 pb-10 lg:pb-14">
        <div>
          <p className="ltt-rise ltt-kicker">Liceu teoretic și tehnologic · Turceni, Gorj</p>
          <h1 className="ltt-rise font-heading font-extrabold text-[2.9rem] sm:text-6xl lg:text-[4.6rem] leading-[0.98] mt-4" style={{ transitionDelay: "0.08s" }}>
            Aici construiești, programezi, descoperi.
          </h1>
          <p className="ltt-rise font-body text-[18px] leading-[1.6] max-w-lg mt-6" style={{ transitionDelay: "0.16s" }}>
            {profileCount} profiluri, laboratoare, ateliere și un club de robotică. Te pregătești pentru facultate, pentru o meserie sau pentru amândouă.
          </p>
          <div className="ltt-rise flex flex-wrap items-center gap-x-8 gap-y-3 mt-8" style={{ transitionDelay: "0.24s" }}>
            <ButonPlin href="/oferta" ton="night">Vezi cele {profileCount} profiluri</ButonPlin>
            <LinkSubliniat href="/admitere" pe="culoare">Admitere {admitere}</LinkSubliniat>
          </div>
          <dl className="ltt-rise flex flex-wrap gap-x-10 gap-y-4 mt-9" style={{ transitionDelay: "0.32s" }}>
            {[[String(profileCount), "profiluri"], [String(elevi), "elevi"], [ani, "ani școlari"]].map(([n, t]) => (
              <div key={t} className="flex flex-col-reverse">
                <dt className="font-body text-[15px]">{t}</dt>
                <dd className="font-heading font-extrabold text-4xl leading-none">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <DesenScoala className="w-full max-w-[640px] mx-auto" />
      </InView>
    </section>
  );
}

/* ═══ NOUTĂȚI ═══ */

interface NoutateItem { _id?: string; slug: string; title: string; category: string; date: string; excerpt: string; }

export function Noutati({ noutati }: { noutati: NoutateItem[] }) {
  return (
    <section id="noutati" className="py-12 md:py-20 px-6">
      <InView className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className={`${TITLU} text-ink`}>Ce e nou la noi</h2>
          <LinkSubliniat href="/noutati">Toate noutățile</LinkSubliniat>
        </div>
        <ul className="grid md:grid-cols-3 gap-3 sm:gap-5 mt-7 sm:mt-9">
          {noutati.slice(0, 3).map((n, i) => (
            <li key={n._id || n.slug} className="ltt-rise" style={{ transitionDelay: `${i * 0.08}s` }}>
              <Link href={`/noutati#${n.slug}`} className="group flex flex-col h-full rounded-3xl overflow-hidden ltt-caseta hover:-translate-y-1 transition-transform">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 px-6 pt-5 font-body text-[15px] text-ink-soft">
                  <span className="rounded-lg px-2.5 py-0.5 font-bold text-night" style={{ background: culoareCategorie(n.category) }}>{n.category}</span>{n.date}
                </span>
                <span className="block px-6 pt-3 pb-6">
                  <span className="block font-heading text-2xl leading-[1.15] text-ink group-hover:underline decoration-2 underline-offset-4">{n.title}</span>
                  <span className="block font-body text-[16px] leading-relaxed text-ink-soft mt-2">{n.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ul aria-label="Scurtături" className="ltt-rise flex flex-wrap gap-2 sm:gap-3 mt-6 sm:mt-8">
          {QUICK_ACCESS.map((q) => (
            <li key={q.label}>
              <Link href={q.href} className="inline-flex items-center min-h-11 rounded-full border-2 border-chenar px-4 sm:px-5 font-body font-bold text-[16px] text-ink hover:border-ink hover:bg-galben hover:text-night transition-colors">{q.label}</Link>
            </li>
          ))}
        </ul>
      </InView>
    </section>
  );
}

/* ═══ ADMITERE ═══ */

export function Admitere({ admitere }: { admitere: number }) {
  // doar etapele care urmează; calendarul complet e pe pagina Admitere
  const azi = aziRO();
  const etape = calendarAdmitere(admitere).filter((c) => c.principal && !incheiata(c.pana, azi)).slice(0, 5);
  return (
    <section id="admitere" className="ltt-plin py-12 md:py-20 px-6 bg-turcoaz text-night">
      <InView className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.15fr] gap-x-14 gap-y-9 items-center">
        <div>
          <p className="ltt-rise ltt-kicker">Clasa a IX-a, din septembrie</p>
          <h2 className="ltt-rise font-heading font-extrabold text-5xl md:text-7xl leading-[0.98] mt-3">Admitere {admitere}</h2>
          <p className="ltt-rise font-body text-[18px] leading-[1.6] mt-5 max-w-md">
            Documentele, calendarul și clasele propuse, toate la un loc. Ai o întrebare? Scrie-ne sau sună la secretariat.
          </p>
          <div className="ltt-rise flex flex-wrap items-center gap-x-8 gap-y-3 mt-7">
            <ButonPlin href="/admitere" ton="night">Cum te înscrii</ButonPlin>
            <LinkSubliniat href="/contact" pe="culoare">Contact secretariat</LinkSubliniat>
          </div>
        </div>
        <div className="ltt-rise bg-white rounded-3xl px-6 sm:px-8 py-5" style={{ transitionDelay: "0.1s" }}>
          <ol>
            {etape.map((c, k) => (
              <li key={c.eveniment} className={`${k > 2 ? "hidden sm:grid" : "grid"} sm:grid-cols-[10.5rem_1fr] gap-x-5 border-b-2 border-turcoaz/25 last:border-0 py-3.5`}>
                <span className="font-body font-bold text-[15px]" style={{ color: tema.luminos["accent-text"] }}>{c.data}</span>
                <span className="font-body text-[16px] leading-snug">{c.eveniment}</span>
              </li>
            ))}
          </ol>
          <p className="font-body text-[14px] pt-3">
            {calendarAdmitereOficial(admitere) ? "Calendarul complet este pe pagina Admitere; datele oficiale: edu.ro și ISJ Gorj." : "Calendar orientativ; datele exacte se anunță în secțiunea Noutăți."}
          </p>
        </div>
      </InView>
    </section>
  );
}

/* ═══ PROFILURI ═══ */

export function Profiluri() {
  return (
    <section id="profiluri" className="py-12 md:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <InView className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 mb-9">
          <h2 className={`${TITLU} text-ink`}>{numarInLitere(PROFILE_ADMITERE.length)} profiluri, fiecare cu drumul lui</h2>
          <LinkSubliniat href="/compara">Compară profilurile</LinkSubliniat>
          <p className="ltt-rise basis-full font-body text-[17px] text-ink-soft leading-relaxed">
            Acestea sunt profilurile din anul școlar {anScolarCurent().replace("-", "–")}. Dai admitere în {anAdmitere()}? Vezi <Link href="/admitere#oferta-propusa" className="font-bold text-ink underline decoration-accent decoration-[3px] underline-offset-4">clasele propuse</Link>.
          </p>
        </InView>
        <GrilaProfiluri />
      </div>
    </section>
  );
}

/* ═══ CEI PATRU ANI ═══ */

const ETAPE = [
  { cls: "IX", nume: "Începutul", Desen: DesenCaiet, 
    text: "Bazele sunt aceleași pentru toți. Te obișnuiești cu liceul și afli ce îți place cu adevărat." },
  { cls: "X", nume: "Laboratorul", Desen: DesenBalon, 
    text: "Formulele de la tablă devin experimente, circuite și programe care chiar rulează." },
  { cls: "XI", nume: "Atelierul", Desen: DesenAtelier, 
    text: "La profilurile tehnice înveți meseria în ateliere, apoi faci practică la agenți economici." },
  { cls: "XII", nume: "Absolvirea", Desen: DesenToca, 
    text: "Dai bacalaureatul și, la profilurile tehnice, examenul pentru certificatul de calificare." },
];

export function Drumul() {
  return (
    <section id="drumul" className="py-12 md:py-20 px-6 ltt-nuanta-calda">
      <InView className="max-w-6xl mx-auto">
        <h2 className={`${TITLU} text-ink`}>Patru ani, patru etape</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-7 sm:mt-9">
          {ETAPE.map((e, i) => (
            <li key={e.cls} className="ltt-rise rounded-3xl overflow-hidden ltt-caseta grid grid-cols-[6.5rem_1fr] sm:block" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="grid place-items-center p-4 sm:p-6 bg-galben"><e.Desen className="w-full max-w-[9.5rem]" /></div>
              <div className="px-5 sm:px-6 py-4 sm:pt-5 sm:pb-7">
                <p className="ltt-kicker text-ink-soft">Clasa a {e.cls}-a</p>
                <h3 className="font-heading text-2xl text-ink leading-tight mt-0.5">{e.nume}</h3>
                <p className="font-body text-[16px] leading-[1.55] text-ink-soft mt-2">{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </InView>
    </section>
  );
}

/* ═══ LICEUL ═══ */

export function Liceul({ elevi, cadre }: { elevi: number; cadre: number }) {
  const cifre = [
    ["1982", "prima zi de școală, la 1 septembrie"],
    [String(elevi), "elevi, de la creșă la liceu"],
    [String(cadre), "cadre didactice"],
  ];
  return (
    <section id="liceul" className="ltt-plin py-12 md:py-20 px-6 bg-portocaliu text-night">
      <InView className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-x-16 gap-y-10 items-center">
        <div>
          <p className="ltt-rise ltt-kicker">Carte și meserie</p>
          <h2 className={`${TITLU} mt-3`}>Un liceu pentru facultate și pentru meserie</h2>
          <p className="ltt-rise font-body text-[18px] leading-[1.6] mt-5 max-w-xl">
            De peste patru decenii, elevii din Turceni și din localitățile din jur învață aici, la profiluri teoretice și tehnologice, sub același acoperiș.
          </p>
          <div className="ltt-rise mt-5"><LinkSubliniat href="/despre" pe="culoare">Povestea liceului</LinkSubliniat></div>
        </div>
        <dl className="grid gap-4">
          {cifre.map(([n, t], i) => (
            <div key={t} className="ltt-rise flex items-center gap-5 bg-white rounded-3xl px-6 sm:px-7 py-3.5 sm:py-5" style={{ transitionDelay: `${i * 0.08}s` }}>
              <dt className="order-2 font-body text-[17px] leading-snug">{t}</dt>
              <dd className="font-heading font-extrabold text-5xl leading-none min-w-[8.2rem]">{n}</dd>
            </div>
          ))}
        </dl>
      </InView>
    </section>
  );
}

/* ═══ VOCI — apare doar cu testimoniale reale (CONTINUT_VERIFICAT din lib/data.ts) ═══ */

export function Voci() {
  return (
    <section id="voci" className="py-12 md:py-20 px-6">
      <InView className="max-w-6xl mx-auto">
        <Kicker className="text-ink-soft">Elevi, absolvenți, părinți</Kicker>
        <h2 className={`${TITLU} text-ink mt-3`}>Ce spun cei care ne cunosc</h2>
        <div className="grid md:grid-cols-2 gap-5 mt-9">
          {TESTIMONIALE.map((q) => (
            <blockquote key={q.author} className="ltt-rise rounded-3xl ltt-caseta p-7">
              <p className="font-heading text-2xl leading-snug text-ink">„{q.text}”</p>
              <footer className="font-body text-[15px] text-ink-soft mt-4">{q.author}, {q.role}</footer>
            </blockquote>
          ))}
        </div>
      </InView>
    </section>
  );
}
