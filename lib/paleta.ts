/* ═══ PALETA SITE-ULUI ═══
   Singurul loc unde se schimbă culorile. tailwind.config.ts le transformă în variabile CSS
   (--paper, --accent...) și în clase (bg-paper, text-accent-text, bg-galben...).
   Imaginea de previzualizare (opengraph) și culoarea barei browserului le citesc direct de aici.
   Valorile sunt hex obișnuit; opacitatea se pune din clase (bg-galben/20).

   Regula de folosire: vii pe paginile pentru elevi, sobre pe cele oficiale. Pe suprafețele colorate
   (galben, turcoaz, portocaliu, culorile profilurilor) textul e mereu `night`: contrast de cel puțin 5:1.
   Albul pe ele NU se citește destul (sub 4,5:1). */

/** Culorile siglei LTT. */
export const sigla = {
  navy: "#1f3b5b",
  orange: "#f26b00",
  teal: "#2aa198",
};

/** Culori care se schimbă între modul luminos și cel întunecat. */
export const tema = {
  luminos: {
    paper: "#fffaf0",      // fundalul paginii: crem foarte deschis
    "paper-2": "#ffffff",  // carduri, casete, câmpuri: alb, pe fundalul crem
    ink: "#10223a",        // textul principal, bleumarin foarte închis
    "ink-soft": "#43546b", // text secundar
    line: "#e6dcc6",       // linii decorative
    chenar: "#6f8197",     // chenarul câmpurilor și al filtrelor: cel puțin 3:1 pe fundal (WCAG 1.4.11)
    "accent-text": "#b84300", // portocaliul ca text mic: AA pe alb, pe paper-2 și pe nuanțe
    "accent-2": "#1f8f87", // turcoazul siglei, pentru borduri și sublinieri (nu pentru text mic)
    footer: "#142b47",     // subsolul și banda de meniu
  },
  intunecat: {
    paper: "#0f1b2d",
    "paper-2": "#18283f",
    ink: "#eef3f8",
    "ink-soft": "#aebccd",
    line: "#2c3f58",
    chenar: "#8193aa",
    "accent-text": "#ff9d57",
    "accent-2": "#33bdb2",
    footer: "#0a1322",
  },
};

/** Culori la fel în ambele moduri. */
export const comune = {
  accent: "#f26b00",          // portocaliul siglei: butoane, cu text `night`
  "accent-hover": "#ff8a2b",
  galben: "#ffc93c",
  turcoaz: "#33bdb2",
  portocaliu: "#ff8a1f",
  roz: "#ff7fa8",
  verde: "#3cc47c",
  albastru: "#5aa2ff",
  violet: "#a98bff",
  crem: "#fff4d6",            // fața clădirii și alte suprafețe din desene
  night: "#10223a",           // textul de pe suprafețele colorate, conturul desenelor, subsolul
};

/** Culoarea fiecărui profil: aceeași pe prima pagină, în Ofertă, în comparator și la Admitere. */
const PROFILURI: Record<string, string> = {
  "matematica-informatica": comune.albastru,
  "stiinte-ale-naturii": comune.verde,
  "filologie-bilingv-engleza": comune.roz,
  filologie: comune.roz,
  mecanica: comune.portocaliu,
  "electronica-automatizari": comune.violet,
  electromecanica: comune.turcoaz,
  "constructii-instalatii": comune.galben,
};
export const culoareProfil = (slug: string) => PROFILURI[slug] ?? comune.galben;

/** Culoarea fiecărei categorii de anunțuri. */
const CATEGORII: Record<string, string> = {
  Admitere: comune.turcoaz, Examen: comune.portocaliu, Burse: comune.galben, Concurs: comune.violet,
  Calendar: comune.albastru, Eveniment: comune.verde, Proiect: comune.roz,
};
export const culoareCategorie = (categorie: string) => CATEGORII[categorie] ?? comune.galben;
