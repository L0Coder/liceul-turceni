export const NAV_ITEMS = [
  { label: "Acasă", href: "/" },
  { label: "Oferta", href: "/oferta" },
  { label: "Noutăți", href: "/noutati" },
  { label: "Elevi", href: "/elevi" },
  { label: "Părinți", href: "/parinti" },
  { label: "Viitori elevi", href: "/viitori-elevi" },
  { label: "Profesori", href: "/pentru-profesori" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const QUICK_ACCESS = [
  { icon: "📅", label: "Calendar", href: "/calendar" },
  { icon: "📊", label: "Examene", href: "/examene" },
  { icon: "💻", label: "Oferta", href: "/oferta" },
  { icon: "🤖", label: "Club Robotică", href: "/galerie#club-robotica" },
  { icon: "❓", label: "FAQ", href: "/faq" },
  { icon: "📞", label: "Contact", href: "/contact" },
] as const;

/* ═══ VALORI CARE DEPIND DE DATĂ ═══
   Se recalculează singure. NU le transformați în text fix — altfel devin
   greșite tăcut la 1 septembrie, când începe noul an școlar. */
export const ANUL_INFIINTARII = 1982; // 1 septembrie 1982

/** Anul în care a început anul școlar aflat în curs. Pragul e 1 septembrie. */
function anulScolarStart(d: Date): number {
  return d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1;
}

/** Anul școlar în curs, ex. "2026-2027". */
export function anScolarCurent(d: Date = new Date()): string {
  const s = anulScolarStart(d);
  return `${s}-${s + 1}`;
}

/** Campania de admitere spre care are sens să trimitem vizitatorii. */
export function anAdmitere(d: Date = new Date()): number {
  return anulScolarStart(d) + 1;
}

/** Al câtelea an școlar de la înființare (1982-1983 = primul). */
export function aniDeActivitate(d: Date = new Date()): number {
  return anulScolarStart(d) - ANUL_INFIINTARII + 1;
}

/* ═══ PROGRAMUL ORELOR — gimnaziu și liceu ═══
   Din anul școlar 2026-2027: numai dimineața. Se modifică DOAR aici;
   FAQ-ul și tabelul de pe paginile Elevi/Părinți se generează din aceste valori. */
export const PROGRAM_ORE = { start: "7:45", durata: 50, pauza: 10, maxOre: 7 } as const;

/** Intervalele orelor, ex. [{ nr: 1, de: "7:45", pana: "8:35" }, ...] */
export function graficOre() {
  const [h, m] = PROGRAM_ORE.start.split(":").map(Number);
  const fmt = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  let t = h * 60 + m;
  return Array.from({ length: PROGRAM_ORE.maxOre }, (_, i) => {
    const de = t, pana = t + PROGRAM_ORE.durata;
    t = pana + PROGRAM_ORE.pauza;
    return { nr: i + 1, de: fmt(de), pana: fmt(pana) };
  });
}

/* ═══ CONDUCEREA UNITĂȚII ═══
   SURSĂ UNICĂ. La schimbarea conducerii se modifică DOAR aici — se propagă
   automat în paginile Despre, Profesori și Contact.
   `titlu` = gradul didactic, `nume` = numele propriu-zis (dă și inițiala din avatar). */
export const CONDUCERE = [
  { titlu: "Prof.", nume: "Manolache Mihai", functie: "Director" },
  { titlu: "Prof.", nume: "Bîcleșeanu Marin", functie: "Director adjunct" },
  { titlu: "Prof. înv. primar", nume: "Bivolaru Elena-Cristina", functie: "Director adjunct" },
] as const;

/** Adresa liceului. Se modifică DOAR aici: se propagă în toate paginile, în FAQ și în datele pentru Google. */
export const ADRESA = { strada: "Str. Culturii nr. 1", localitate: "Turceni", codPostal: "217530", judet: "Gorj" } as const;

export const CONTACT = {
  adresa: `${ADRESA.strada}, ${ADRESA.localitate} ${ADRESA.codPostal}, Județul ${ADRESA.judet}`,
  telefon: "0253-335012", fax: "0253-335011",
  email: "licturceni@yahoo.com",
  program: "Luni — Vineri: 8:00 — 16:00",
  director: `${CONDUCERE[0].titlu} ${CONDUCERE[0].nume}`,
  facebook: "https://www.facebook.com/Turceni/",
} as const;

/* ═══ RESPONSABILUL CU PROTECȚIA DATELOR (DPO) ═══
   Datele de contact ale DPO se publică pe pagina GDPR. Până există o adresă dedicată,
   mesajele merg pe adresa liceului, cu mențiunea de mai jos; adresa nouă se trece DOAR aici. */
export const DPO = {
  email: CONTACT.email,
  mentiune: "În atenția responsabilului cu protecția datelor (DPO)",
} as const;

/** Formularul de contact trimite prin Formspree numai dacă pe Vercel e setat NEXT_PUBLIC_FORMSPREE_ID;
    altfel deschide aplicația de email a vizitatorului. */
export const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

/* ═══ ADRESA SITE-ULUI ═══
   SURSĂ UNICĂ. Folosită de sitemap, robots.txt, breadcrumbs, OpenGraph și
   Schema.org — toate trebuie să indice ACELAȘI domeniu, altfel Google și
   rețelele sociale primesc semnale contradictorii.

   La mutarea pe liceulturceni.ro: NU se modifică fișiere. Se adaugă pe Vercel
   variabila  NEXT_PUBLIC_SITE_URL = https://www.liceulturceni.ro
   și se face Redeploy. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://liceul-turceni.vercel.app"
).replace(/\/+$/, "");

/** Site-ul se lasă indexat de Google DOAR după ce NEXT_PUBLIC_SITE_URL e setat
    (adică după mutarea pe domeniul propriu). Până atunci, copia de pe vercel.app
    — cu conținut demonstrativ — nu trebuie să apară în căutări sub numele liceului. */
export const IS_PRODUCTION_DOMAIN = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_META = {
  title: "Liceul Tehnologic Turceni",
  description: "Liceul Tehnologic Turceni, județul Gorj — liceu teoretic și tehnologic, cu profiluri de la informatică la electromecanică. Din 1982 formăm profesioniștii de mâine.",
  url: SITE_URL,
} as const;
