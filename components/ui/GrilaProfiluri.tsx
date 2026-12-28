import Link from "next/link";
import { AnimatedSection } from "./SectionHeader";
import { NotaOferta } from "./NotaOferta";
import { PROFILE_ADMITERE, FILIERA } from "@/lib/data";
import { culoareProfil } from "@/lib/paleta";
import { DESEN_PROFIL } from "@/components/home/Desene";

/** Profilurile cu admitere ca fișe colorate, fiecare cu culoarea și desenul ei; duc la /oferta#profil. */
export function GrilaProfiluri() {
  return (
    <ul className="ltt-plin grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
      {PROFILE_ADMITERE.map((p, i) => {
        const Desen = DESEN_PROFIL[p.slug];
        return (
          <li key={p.slug}>
            <AnimatedSection delay={i * 0.05} className="h-full">
              <Link href={`/oferta#${p.slug}`} className="group grid grid-cols-[minmax(0,1fr)_4.5rem] sm:grid-cols-[minmax(0,1fr)_6rem] items-center gap-3 h-full rounded-3xl px-5 py-4 sm:p-6 text-night hover:-translate-y-1 transition-transform" style={{ background: culoareProfil(p.slug) }}>
                <span>
                  <span className="block ltt-kicker">{FILIERA[p.slug]}</span>
                  <span className="block font-heading text-[1.45rem] sm:text-[1.55rem] leading-[1.08] mt-1.5 group-hover:underline decoration-[3px] underline-offset-4">{p.title}</span>
                  <span className="hidden sm:block font-body text-[16px] leading-snug mt-2.5">{p.shortDesc}</span>
                  <NotaOferta slug={p.slug} className="mt-2.5" />
                </span>
                {Desen && <Desen className="w-full group-hover:rotate-3 transition-transform" />}
              </Link>
            </AnimatedSection>
          </li>
        );
      })}
    </ul>
  );
}
