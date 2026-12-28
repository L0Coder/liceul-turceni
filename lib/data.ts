import { anAdmitere } from "./constants";
/* ═══ CONȚINUT DE VERIFICAT ═══
   Testimonialele, cifrele despre absolvenți și articolele-exemplu de pe blog au fost scrise
   ca demonstrație, nu vin de la oameni reali. Rămân ascunse până când școala le confirmă
   (sau le înlocuiește cu unele reale) și pune aici `true`. */
export const CONTINUT_VERIFICAT = {
  testimoniale: false,   // secțiunea „Ce spun cei care ne cunosc” de pe homepage
  absolventi: false,     // graficul „Unde ajung elevii noștri” de pe pagina Examene
  articoleDemo: false,   // articolele-exemplu din Jurnal LTT (cele din CMS apar oricum)
};

/* ═══ PROFILE EDUCAȚIONALE ═══ */
export interface Profil {
  slug: string; icon: string; title: string; shortDesc: string; fullDesc: string;
  discipline: string[]; competente: string[]; perspective: string[];
  imagini: string[];
  /** Specializările (calificările) din clasa a IX-a, la profilurile tehnice. */
  specializari?: string[];
  /** Setat când profilul nu mai primește elevi în clasa a IX-a: textul explică situația claselor rămase.
      Profilul dispare din homepage, comparator și admitere și rămâne doar ca notă pe pagina Ofertă. */
  faraInscrieri?: string;
}

export const PROFILE: Profil[] = [
  { slug: "matematica-informatica", icon: "🧮", title: "Matematică — Informatică",
    shortDesc: "Algebră, programare, algoritmi. Fundament solid pentru IT.",
    fullDesc: "Profilul Matematică-Informatică oferă pregătire aprofundată în matematică, informatică și programare. Elevii învață algoritmi, structuri de date, dezvoltare web. Absolvenții continuă la Informatică, Automatică sau Politehnică.",
    discipline: ["Matematică", "Informatică", "Fizică", "Limba engleză", "TIC"],
    competente: ["Programare (C++, Python)", "Algoritmi", "Dezvoltare web", "Baze de date", "Gândire logico-matematică"],
    perspective: ["Facultatea de Informatică", "Politehnică", "Inginerie software", "Data scientist"],
    imagini: ["02_laboratoare/Lab_informatica_1.jpg", "02_laboratoare/Lab_informatica_2.jpg"] },
  { slug: "stiinte-ale-naturii", icon: "🔬", title: "Științe ale Naturii",
    shortDesc: "Biologie, chimie, fizică. Pregătire pentru medicină și științe.",
    fullDesc: "Profilul Științe ale Naturii pregătește pentru cariere în medicină, farmacie, biochimie și cercetare. Laboratoarele au primit dotări noi în 2025, printr-un proiect PNRR.",
    discipline: ["Biologie", "Chimie", "Fizică", "Matematică", "Limba engleză"],
    competente: ["Analiză de laborator", "Metode experimentale", "Chimie organică", "Biologie celulară", "Cercetare"],
    perspective: ["Medicină", "Farmacie", "Biologie", "Chimie", "Biotehnologie"],
    imagini: ["02_laboratoare/Lab_chimie_1.jpg", "02_laboratoare/Lab_fizica_1.jpg"] },
  { slug: "filologie-bilingv-engleza", icon: "🌍", title: "Filologie — bilingv engleză",
    shortDesc: "Limbi moderne, literatură, comunicare. Deschidere internațională.",
    fullDesc: "Pregătire intensivă în limba engleză, literatură universală și comunicare. Elevii pot participa la proiecte Erasmus+.",
    discipline: ["Limba engleză (intensiv)", "Limba română", "Literatură universală", "Limba franceză", "Istorie"],
    competente: ["Engleză la nivel avansat", "Comunicare interculturală", "Traducere", "Redactare academică", "Analiză literară"],
    perspective: ["Litere", "Relații Internaționale", "Comunicare", "Jurnalism", "Traducere"],
    imagini: ["09_clase/Sala_clasa_1.jpg", "07_erasmus/Erasmus_grup_1.jpg"] },
  { slug: "mecanica", icon: "⚙️", title: "Mecanică",
    specializari: ["Tehnician mecanic pentru întreținere și reparații", "Lăcătuș construcții metalice și utilaj tehnologic"],
    shortDesc: "Proiectare, fabricare, mentenanță. Baza industriei.",
    fullDesc: "Pregătire practică în prelucrarea metalelor, CAD și mentenanță industrială. Orele practice se fac în atelierele liceului.",
    discipline: ["Mecanică", "Desen tehnic", "Tehnologie mecanică", "Rezistența materialelor", "Matematică"],
    competente: ["Operare strung/freză", "Desen tehnic CAD", "Citire scheme", "Măsurători de precizie", "Mentenanță"],
    perspective: ["Inginer mecanic", "Operator CNC", "Mentenanță industrială", "Industria auto", "Industria energetică"],
    imagini: ["03_ateliere/Atelier_mecanica_1.jpg", "03_ateliere/Atelier_mecanica_2.jpg"] },
  { slug: "electronica-automatizari", icon: "⚡", title: "Electronică și automatizări",
    specializari: ["Tehnician în automatizări", "Electronist aparate și echipamente"],
    shortDesc: "Circuite, PLC-uri, sisteme automate. Industria viitorului.",
    fullDesc: "Specialiști în circuite electronice, automatizare industrială și programare PLC. Orele practice se fac în laboratorul de electronică.",
    discipline: ["Electronică", "Automatizări", "Măsurări electrice", "Informatică aplicată", "Matematică"],
    competente: ["Proiectare circuite", "Programare PLC", "Sisteme SCADA", "Senzori", "Depanare"],
    perspective: ["Inginer automatist", "Tehnician electronist", "Sectorul energetic", "Industria auto", "Energii regenerabile"],
    imagini: ["02_laboratoare/Lab_electronica_1.jpg", "02_laboratoare/Lab_electronica_2.jpg"] },
  { slug: "electromecanica", icon: "🔧", title: "Electromecanică",
    specializari: ["Tehnician electromecanic", "Electromecanic centrale electrice"],
    shortDesc: "Motoare, generatoare, sisteme energetice. Parteneriat cu Complexul Energetic Oltenia.",
    fullDesc: "Specialiști în motoare electrice, generatoare și sisteme energetice. Parteneriat direct cu Complexul Energetic Oltenia — practică în centrale.",
    discipline: ["Electromecanică", "Mașini electrice", "Instalații electrice", "Automatizări", "Protecția muncii"],
    competente: ["Montaj motoare", "Bobinare", "Instalații de forță", "Securitate electrică", "Diagnosticare"],
    perspective: ["Sectorul energetic", "Electrician industrial", "Energii regenerabile", "Mentenanță centrale"],
    imagini: ["03_ateliere/Atelier_electromecanica_1.jpg", "11_parteneriate/CEO_practica_1.jpg"] },
  { slug: "constructii-instalatii", icon: "🏗️", title: "Construcții Instalații",
    shortDesc: "Proiectare clădiri, instalații sanitare și termice.",
    fullDesc: "Specialiști în proiectarea și execuția construcțiilor civile, instalații sanitare, termice și electrice. Meserie cu cerere mare.",
    discipline: ["Construcții", "Instalații sanitare", "Instalații termice", "Topografie", "Desen tehnic"],
    competente: ["Citire planuri", "Execuție zidărie", "Montaj instalații", "Montaj termice", "Topografie"],
    perspective: ["Constructor", "Instalator", "Diriginte de șantier", "Proiectant", "Antreprenor"],
    imagini: ["03_ateliere/Atelier_constructii_1.jpg", "09_clase/Sala_clasa_2.jpg"],
    faraInscrieri: "În anul școlar 2026–2027 nu s-a format clasă a IX-a la acest profil. Elevii din clasele mai mari își continuă studiile până la absolvire." },
  { slug: "scoala-profesionala", icon: "🔥", title: "Școală Profesională",
    shortDesc: "Sudori și electromecanic centrale.",
    fullDesc: "Două specializări de 3 ani: Sudor și Electromecanic Centrale Electrice. Pregătire 70% practică.",
    discipline: ["Pregătire practică (70%)", "Sudură MIG/MAG/TIG", "Electromecanică", "Protecția muncii", "Matematică aplicată"],
    competente: ["Sudură în toate pozițiile", "Citire desene", "Montaj/demontaj", "Mentenanță", "Certificare profesională"],
    perspective: ["Sudor certificat", "Sectorul energetic", "Mentenanță industrială", "Angajare în Europa"],
    imagini: ["03_ateliere/Atelier_sudura_1.jpg", "11_parteneriate/CEO_centrala_1.jpg"],
    specializari: ["Sudor", "Electromecanic centrale electrice"],
    faraInscrieri: "Școala profesională este în lichidare. Din anul școlar 2026–2027 nu se mai fac înscrieri în clasa a IX-a; elevii din clasele a X-a și a XI-a își continuă studiile până la absolvire." },
];

/** Profilurile la care se fac înscrieri în clasa a IX-a. De aici vine și numărul de profiluri afișat pe site. */
export const PROFILE_ADMITERE = PROFILE.filter(p => !p.faraInscrieri);
/** Profilurile fără clasă a IX-a, cu elevi doar în clasele mai mari. */
export const PROFILE_FARA_INSCRIERI = PROFILE.filter(p => p.faraInscrieri);

/** „Șapte profiluri.” — numărul scris în litere, pentru titluri. */
export function numarInLitere(n: number): string {
  return ["Zero", "Un", "Două", "Trei", "Patru", "Cinci", "Șase", "Șapte", "Opt", "Nouă", "Zece"][n] ?? String(n);
}

/** „1604 elevi”, dar „155 de cadre”: „de” lipsește când numărul se termină în 01–19. */
export function cuNumar(n: number, substantiv: string): string {
  const rest = Math.abs(n) % 100;
  return `${n} ${n === 0 || (rest >= 1 && rest <= 19) ? "" : "de "}${substantiv}`;
}

/** Filiera și profilul fiecărei specializări, pentru etichete. */
export const FILIERA: Record<string, string> = {
  "matematica-informatica": "Teoretic · Real",
  "stiinte-ale-naturii": "Teoretic · Real",
  "filologie-bilingv-engleza": "Teoretic · Uman",
  "electronica-automatizari": "Tehnologic · Tehnic",
  mecanica: "Tehnologic · Tehnic",
  electromecanica: "Tehnologic · Tehnic",
  "constructii-instalatii": "Tehnologic · fără clasa a IX-a",
  "scoala-profesionala": "Profesional · în lichidare",
};

/* ═══ NOUTĂȚI ═══ */
export interface Noutate {
  slug: string; date: string; category: string; title: string; excerpt: string; content: string; image?: string;
  /** Detaliile ca listă: [eticheta, textul]. */
  puncte?: [string, string][];
  sursa?: string;
}

export const NOUTATI: Noutate[] = [
  { slug: "olimpiade-2027", date: "18 decembrie 2026", category: "Concurs", title: "Olimpiadele și concursurile școlare din 2027",
    excerpt: "Ministerul a publicat lista competițiilor și calendarele. Participarea este gratuită.",
    content: "Ministerul Educației și Cercetării a aprobat lista competițiilor școlare din anul școlar 2026-2027 și calendarele lor, publicate pe edu.ro.",
    puncte: [
      ["Costuri", "participarea este gratuită; sunt interzise taxele și orice contribuție cerută elevilor sau părinților, inclusiv cumpărarea de cărți, reviste ori culegeri"],
      ["Înscriere", "elevii vorbesc cu profesorul de la clasă"],
    ],
    sursa: "Ordinul nr. 6217/2026" },
  { slug: "simulari-judetene-ianuarie-2027", date: "10 decembrie 2026", category: "Examen", title: "Simulările județene din ianuarie 2027",
    excerpt: "Evaluarea Națională: 18 - 19 ianuarie. Bacalaureatul: 18 - 20 ianuarie. Prezența este obligatorie.",
    content: "Inspectoratul Școlar Județean Gorj organizează simulări pentru clasele a VIII-a și a XII-a (la seral, a XIII-a). Prezența este obligatorie.",
    puncte: [
      ["Luni, 18 ianuarie", "limba și literatura română, la Evaluarea Națională și la Bacalaureat"],
      ["Marți, 19 ianuarie", "matematică la Evaluarea Națională; proba obligatorie a profilului la Bacalaureat"],
      ["Miercuri, 20 ianuarie", "proba la alegere, la Bacalaureat"],
      ["Program", "de la ora 9:00; 2 ore la Evaluarea Națională, 3 ore la Bacalaureat"],
      ["Rezultate", "30 ianuarie 2027; nu se trec în catalog și nu se contestă"],
    ],
    sursa: "procedura ISJ Gorj, publicată la 10 decembrie 2026" },
  { slug: "admitere-2027", date: "2 decembrie 2026", category: "Admitere", title: "Admiterea la liceu în 2027: regulile și calendarul",
    excerpt: "Se intră pe baza mediei de la Evaluarea Națională. Repartizarea computerizată: 22 iulie 2027.",
    content: "Admiterea în clasa a IX-a pentru anul școlar 2027-2028 se face prin repartizare computerizată, pe baza mediei generale de la Evaluarea Națională și a opțiunilor. Calendarul complet este pe pagina Admitere.",
    puncte: [
      ["Fără concurs separat", "concursul organizat de licee a fost eliminat prin Legea nr. 189/2026"],
      ["Mediile din gimnaziu", "nu intră în media de admitere, dar sunt primul criteriu de departajare la medii egale"],
      ["Filologie bilingv engleză", "probă de limba engleză: înscriere 19 - 21 mai, probe 24 - 28 mai 2027"],
      ["Locurile pentru elevii romi", "recomandarea scrisă de la o organizație a romilor se depune până la 31 martie 2027, la școala la care învață elevul; după această dată nu mai este luată în considerare"],
      ["Opțiuni", "12 - 16 și 19 iulie 2027"],
      ["Repartizare", "22 iulie 2027"],
    ],
    sursa: "Ordinele nr. 5830/2026 (metodologia) și nr. 5831/2026 (calendarul)" },
  { slug: "evaluare-nationala-2027", date: "20 octombrie 2026", category: "Examen", title: "Calendarul Evaluării Naționale 2027",
    excerpt: "Probele scrise: 22, 24 și 25 iunie. Rezultatele finale: 7 iulie 2027.",
    content: "Calendarul Evaluării Naționale pentru absolvenții clasei a VIII-a a fost aprobat.",
    puncte: [
      ["Simulare națională", "16 - 18 martie 2027, cu rezultate pe 30 martie"],
      ["Înscriere", "7 - 11 iunie"],
      ["Limba și literatura română", "22 iunie"],
      ["Matematică", "24 iunie"],
      ["Limba maternă", "25 iunie"],
      ["Rezultate inițiale", "30 iunie, până la ora 12:00"],
      ["Contestații", "30 iunie - 2 iulie"],
      ["Rezultate finale", "7 iulie 2027"],
    ],
    sursa: "Ordinul nr. 5815/2026, Monitorul Oficial nr. 872 din 20 octombrie 2026" },
  { slug: "burse-2026-2027", date: "21 septembrie 2026", category: "Burse", title: "Bursele școlare în anul școlar 2026-2027",
    excerpt: "Bursa de merit: 450 de lei pe lună. Bursele socială și tehnologică: câte 300 de lei pe lună.",
    content: "Sumele au rămas aceleași ca în anul trecut.",
    puncte: [
      ["Bursa de merit", "450 de lei pe lună, pentru cel mult 15% dintre elevii fiecărei clase de gimnaziu și liceu, cu media anului anterior de cel puțin 9,00 și 10 la purtare"],
      ["Bursa socială", "300 de lei pe lună, la cerere, în situațiile prevăzute de lege"],
      ["Bursa tehnologică", "300 de lei pe lună, pentru elevii din învățământul profesional, nu și pentru clasele de liceu tehnologic"],
      ["Absențe", "cu 10 sau mai multe absențe nemotivate într-o lună, bursa pe luna respectivă nu se acordă"],
    ],
    sursa: "HG nr. 732/2025 și HG nr. 738/2026" },
  { slug: "certificare-calificare-2027", date: "3 septembrie 2026", category: "Examen", title: "Examenele de certificare a calificării profesionale 2027",
    excerpt: "Liceul tehnologic: 7 - 10 iunie 2027. Învățământul profesional: 24 - 25 iunie 2027.",
    content: "Examenele sunt pentru absolvenții liceului tehnologic (nivel 4) și ai învățământului profesional (nivel 3).",
    puncte: [
      ["Liceu tehnologic", "înscriere 31 mai - 4 iunie, probe 7 - 10 iunie, rezultate finale 11 iunie 2027"],
      ["Învățământ profesional", "înscriere 22 - 23 iunie, probe 24 - 25 iunie, rezultate finale 28 iunie 2027"],
      ["Sesiunea din august", "înscriere 16 - 17 august, probe 18 - 19 august, rezultate finale 20 august 2027"],
    ],
    sursa: "Ordinul nr. 5214/2026, Monitorul Oficial nr. 745 din 3 septembrie 2026" },
  { slug: "an-scolar-2026-2027", date: "7 septembrie 2026", category: "Eveniment", title: "A început anul școlar 2026-2027",
    excerpt: "Cursurile au început luni, 7 septembrie 2026. Anul școlar are 36 de săptămâni, organizate în 5 module.",
    content: "Cursurile au început luni, 7 septembrie 2026. Anul școlar are 36 de săptămâni, organizate în 5 module separate de vacanțe. Ultima zi de cursuri:",
    puncte: [
      ["Clasa a XII-a (și a XIII-a, la seral)", "4 iunie 2027"],
      ["Clasa a VIII-a", "11 iunie 2027"],
      ["Clasa a IX-a și celelalte clase", "18 iunie 2027"],
      ["Clasele a X-a și a XI-a de la filiera tehnologică și învățământul profesional", "25 iunie 2027"],
    ],
    sursa: "Ordinul nr. 3194/2026" },
  { slug: "bac-2027-calendar", date: "7 septembrie 2026", category: "Examen", title: "Calendarul Bacalaureatului 2027",
    excerpt: "Probele de competențe în aprilie, probele scrise între 14 și 18 iunie 2027.",
    content: "Calendarul bacalaureatului 2027 a fost aprobat.",
    puncte: [
      ["Înscriere", "5 - 9 aprilie 2027"],
      ["Probele de competențe", "12 - 23 aprilie"],
      ["Limba și literatura română", "14 iunie"],
      ["Proba obligatorie a profilului", "15 iunie"],
      ["Proba la alegere", "17 iunie"],
      ["Limba și literatura maternă", "18 iunie"],
      ["Rezultate", "inițiale 23 iunie, contestații 24 - 25 iunie, finale 1 iulie 2027"],
      ["A doua sesiune", "probe scrise 9 - 12 august, rezultate finale 23 august 2027"],
    ],
    sursa: "Ordinul nr. 5211/2026, Monitorul Oficial nr. 758 din 7 septembrie 2026" },
  { slug: "vacante-2026-2027", date: "16 februarie 2026", category: "Calendar", title: "Vacanțele anului școlar 2026-2027",
    excerpt: "Toamnă, iarnă, februarie, primăvară și vară - datele oficiale.",
    content: "Datele sunt cele din ordinul de structură a anului școlar; vacanța din februarie este stabilită de Inspectoratul Școlar Județean Gorj.",
    puncte: [
      ["Toamnă", "24 octombrie - 1 noiembrie 2026"],
      ["Iarnă", "23 decembrie 2026 - 10 ianuarie 2027"],
      ["Februarie, în Gorj", "22 - 26 februarie 2027; cursurile se reiau luni, 1 martie"],
      ["Primăvară", "24 aprilie - 4 mai 2027"],
      ["Vară", "19 iunie - 5 septembrie 2027"],
    ],
    sursa: "Ordinul nr. 3194/2026, Monitorul Oficial nr. 126 din 16 februarie 2026" },
];

/* ═══ TESTIMONIALE ═══ */
export const TESTIMONIALE = [
  { text: "LTT mi-a oferit baza carierei. Profesorii de electronică m-au învățat să gândesc practic. Astăzi lucrez la CEO.", author: "Alexandru M.", role: "Absolvent 2018, inginer la CEO" },
  { text: "Ca părinte, apreciez implicarea profesorilor. Fiul meu a descoperit pasiunea pentru robotică aici.", author: "Maria D.", role: "Părinte" },
  { text: "Practica în ateliere m-a pregătit pentru lumea reală. Am fost angajat înainte să termin liceul.", author: "Andrei P.", role: "Absolvent 2024, Școala Profesională" },
  { text: "Erasmus+ mi-a deschis orizonturi. Am fost în Italia și Spania, am lucrat cu elevi din alte țări.", author: "Elena S.", role: "Elevă clasa a XII-a, Filologie" },
];

/* ═══ EXAMENE ═══
   `pana` = ultima zi a etapei: după ea, pagina Examene o marchează singură ca încheiată. */
export interface Examen { titlu: string; etape: { text: string; pana: string }[]; sursa: string }

export const EXAMENE: Examen[] = [
  { titlu: "Simulări județene, ianuarie 2027", sursa: "procedura ISJ Gorj (10.12.2026). Probele încep la ora 9:00; prezența este obligatorie.", etape: [
    { text: "Bacalaureat, română: 18 ianuarie", pana: "2027-01-18" },
    { text: "Bacalaureat, proba obligatorie a profilului: 19 ianuarie", pana: "2027-01-19" },
    { text: "Bacalaureat, proba la alegere: 20 ianuarie", pana: "2027-01-20" },
    { text: "Evaluare Națională, română: 18 ianuarie", pana: "2027-01-18" },
    { text: "Evaluare Națională, matematică: 19 ianuarie", pana: "2027-01-19" },
    { text: "Rezultate: 30 ianuarie 2027", pana: "2027-01-30" },
  ] },
  { titlu: "Evaluare Națională 2027", sursa: "OM 5815/2026 (MO nr. 872/20.10.2026)", etape: [
    { text: "Simulare națională: 16-18 martie 2027", pana: "2027-03-18" },
    { text: "Înscriere: 7-11 iunie 2027", pana: "2027-06-11" },
    { text: "Limba română: 22 iunie 2027", pana: "2027-06-22" },
    { text: "Matematică: 24 iunie 2027", pana: "2027-06-24" },
    { text: "Limba maternă: 25 iunie 2027", pana: "2027-06-25" },
    { text: "Rezultate inițiale: 30 iunie 2027", pana: "2027-06-30" },
    { text: "Contestații: 30 iunie-2 iulie 2027", pana: "2027-07-02" },
    { text: "Rezultate finale: 7 iulie 2027", pana: "2027-07-07" },
  ] },
  { titlu: "Bacalaureat 2027", sursa: "OM 5211/2026 (MO nr. 758/07.09.2026)", etape: [
    { text: "Simulare națională: 22-25 martie 2027", pana: "2027-03-25" },
    { text: "Înscriere: 5-9 aprilie 2027", pana: "2027-04-09" },
    { text: "Competențe: 12-23 aprilie 2027", pana: "2027-04-23" },
    { text: "Limba română: 14 iunie 2027", pana: "2027-06-14" },
    { text: "Proba obligatorie a profilului: 15 iunie 2027", pana: "2027-06-15" },
    { text: "Proba la alegere: 17 iunie 2027", pana: "2027-06-17" },
    { text: "Limba maternă: 18 iunie 2027", pana: "2027-06-18" },
    { text: "Rezultate inițiale: 23 iunie 2027", pana: "2027-06-23" },
    { text: "Contestații: 24-25 iunie 2027", pana: "2027-06-25" },
    { text: "Rezultate finale: 1 iulie 2027", pana: "2027-07-01" },
  ] },
  { titlu: "Bacalaureat 2027, sesiunea a doua", sursa: "OM 5211/2026", etape: [
    { text: "Înscriere: 12-19 iulie 2027", pana: "2027-07-19" },
    { text: "Competențe digitale: 6 august 2027", pana: "2027-08-06" },
    { text: "Probe scrise: 9-12 august 2027", pana: "2027-08-12" },
    { text: "Rezultate finale: 23 august 2027", pana: "2027-08-23" },
  ] },
  { titlu: "Certificarea calificării 2027", sursa: "OM 5214/2026 (MO nr. 745/03.09.2026)", etape: [
    { text: "Liceu tehnologic, înscriere: 31 mai-4 iunie 2027", pana: "2027-06-04" },
    { text: "Liceu tehnologic, probe: 7-10 iunie 2027", pana: "2027-06-10" },
    { text: "Învățământ profesional, înscriere: 22-23 iunie 2027", pana: "2027-06-23" },
    { text: "Învățământ profesional, probe: 24-25 iunie 2027", pana: "2027-06-25" },
    { text: "Sesiunea din august: 18-19 august 2027", pana: "2027-08-19" },
  ] },
];

/* ═══ ADMITERE ═══ */
/** Dosarul: lista din metodologia admiterii 2026-2027 (OM 6060/2025), publicată de ISJ Gorj.
    La publicarea broșurii pentru 2027 se confruntă din nou. */
export const ADMITERE = {
  documente: [
    "Cererea de înscriere (de la secretariat)",
    "Certificatul de naștere, în copie certificată conform cu originalul la secretariat",
    "Cartea de identitate, dacă elevul o are, în copie certificată la fel",
    "Fișa medicală",
  ],
  nota: "Pentru foaia matricolă și alte acte de studii, întrebați la secretariat. Pentru proba de limba engleză de la clasa bilingvă se depune un dosar separat, în perioada de înscriere la probă.",
};

/** Calendarul admiterii: datele exacte pentru campaniile publicate de minister,
    altfel orientativ pe luni; anul se calculează la randare.
    `principal` = etapele afișate și pe prima pagină. */
interface EtapaAdmitere { data: string; eveniment: string; principal?: boolean; /** ultima zi, pentru marcajul „încheiat” */ pana?: string }
const CALENDAR_ADMITERE: Record<number, EtapaAdmitere[]> = {
  2027: [
    { data: "Până la 31 martie 2027", pana: "2027-03-31", eveniment: "Pentru locurile destinate elevilor romi: recomandarea scrisă de la o organizație a romilor se depune la școala la care învață elevul" },
    { data: "19 - 21 mai 2027", pana: "2027-05-21", eveniment: "Înscrierea la proba de limba engleză, pentru clasa bilingvă" },
    { data: "24 - 28 mai 2027", pana: "2027-05-28", eveniment: "Proba de limba engleză pentru clasa bilingvă (rezultate finale: 2 iunie)", principal: true },
    { data: "22 - 25 iunie 2027", pana: "2027-06-25", eveniment: "Evaluare Națională (rezultate finale: 7 iulie)", principal: true },
    { data: "9 iulie 2027", pana: "2027-07-09", eveniment: "Afișarea ierarhiei pe județ, după media de admitere" },
    { data: "12 - 13 iulie 2027", pana: "2027-07-13", eveniment: "Opțiunile pentru locurile destinate elevilor romi și elevilor cu CES (repartizare: 15 iulie)" },
    { data: "12 - 16 și 19 iulie 2027", pana: "2027-07-19", eveniment: "Completarea opțiunilor", principal: true },
    { data: "22 iulie 2027", pana: "2027-07-22", eveniment: "Repartizare computerizată - etapa I", principal: true },
    { data: "23 - 27 iulie 2027", pana: "2027-07-27", eveniment: "Depunerea dosarelor la liceul la care ați fost repartizați", principal: true },
    { data: "2 august 2027", pana: "2027-08-02", eveniment: "Afișarea locurilor rămase libere" },
    { data: "9 - 12 august 2027", pana: "2027-08-12", eveniment: "Etapa a II-a de admitere", principal: true },
    { data: "Septembrie 2027", eveniment: "Începerea cursurilor", principal: true },
  ],
};

/** Clasele a IX-a propuse de consiliul profesoral pentru anul de admitere indicat.
    E o PROPUNERE, nu planul aprobat: secțiunea o spune explicit și dispare singură după campanie.
    Când planul e aprobat de ISJ Gorj, se corectează lista și se pune `aprobata: true`. */
export const OFERTA_PROPUSA: Record<number, { aprobata: boolean; clase: { slug: string; titlu: string; filiera: string; detaliu?: string }[] }> = {
  2027: {
    aprobata: false,
    clase: [
      { slug: "matematica-informatica", titlu: "Matematică-informatică", filiera: "Teoretic · Real" },
      { slug: "stiinte-ale-naturii", titlu: "Științe ale naturii", filiera: "Teoretic · Real" },
      { slug: "filologie-bilingv-engleza", titlu: "Filologie, bilingv engleză", filiera: "Teoretic · Uman", detaliu: "Cu probă de limba engleză, în mai 2027" },
      { slug: "filologie", titlu: "Filologie", filiera: "Teoretic · Uman" },
      { slug: "electromecanica", titlu: "Electromecanică", filiera: "Tehnologic · Tehnic" },
      { slug: "mecanica", titlu: "Mecanică / Construcții", filiera: "Tehnologic · Tehnic", detaliu: "O clasă cu două specializări, pe grupe" },
    ],
  },
};

/** Profilul are clasă a IX-a în oferta propusă pentru anul de admitere? (true dacă nu există încă o propunere) */
export function inOfertaUrmatoare(slug: string, an: number = anAdmitere()) {
  return OFERTA_PROPUSA[an]?.clase.some(c => c.slug === slug) ?? true;
}

/** Calendarul anului e cel publicat de minister (true) sau doar orientativ pe luni (false). */
export function calendarAdmitereOficial(an: number = anAdmitere()) {
  return an in CALENDAR_ADMITERE;
}

export function calendarAdmitere(an: number = anAdmitere()): EtapaAdmitere[] {
  if (CALENDAR_ADMITERE[an]) return CALENDAR_ADMITERE[an];
  return [
    { data: `Iunie ${an}`, eveniment: "Evaluare Națională", principal: true },
    { data: `Iulie ${an}`, eveniment: "Repartizare computerizată - etapa I", principal: true },
    { data: `Iulie - August ${an}`, eveniment: "Etapa a II-a de admitere", principal: true },
    { data: `Septembrie ${an}`, eveniment: "Începerea cursurilor", principal: true },
  ];
}

/* ═══ TRANSPARENȚĂ ═══ */
/** Documente publicate deja în altă parte (altă pagină a site-ului sau alt site): până la încărcarea lor, lista trimite acolo. */
export const TRANSPARENTA_EXTERN: Record<string, { url: string; unde: string }> = {
  "PDI — Plan de dezvoltare instituțională": { url: "https://www.isjgorj.ro/2026/08/05/pdi-pas-unitati-de-invatamant/", unde: "Pe site-ul ISJ Gorj" },
  "Politica GDPR — Protecția datelor personale": { url: "/gdpr", unde: "Vezi pagina" },
};

export const TRANSPARENTA = [
  "ROF — Regulament de organizare și funcționare",
  "RI — Regulament intern",
  "PDI — Plan de dezvoltare instituțională",
  "Plan managerial anual",
  "RAEI — Raport de evaluare internă a calității",
  "Raport de evaluare externă ARACIP",
  "Raport de activitate anual",
  "Execuție bugetară",
  "Bugetul instituției",
  "Hotărâri Consiliul de Administrație",
  "Declarații de avere și interese",
  "Informații de interes public (Legea 544/2001)",
  "Politica GDPR — Protecția datelor personale",
  "Mobilitatea personalului didactic",
  "Organigrama instituției",
  "Codul de etică",
  "Plan de școlarizare",
  "Proceduri operaționale",
];

/* ═══ GALERIE ═══ */
export const GALERIE_CATEGORII = [
  { slug: "laboratoare", label: "Laboratoare", emoji: "🔬", desc: "Fizică, chimie, informatică, electronică.",
    imagini: ["02_laboratoare/Lab_fizica_1.jpg", "02_laboratoare/Lab_chimie_1.jpg", "02_laboratoare/Lab_informatica_1.jpg", "02_laboratoare/Lab_electronica_1.jpg"] },
  { slug: "ateliere", label: "Ateliere", emoji: "⚙️", desc: "Mecanică, electromecanică, sudură.",
    imagini: ["03_ateliere/Atelier_mecanica_1.jpg", "03_ateliere/Atelier_electromecanica_1.jpg", "03_ateliere/Atelier_sudura_1.jpg"] },
  { slug: "club-robotica", label: "Club Robotică", emoji: "🤖", desc: "Roboți, Arduino, competiții.",
    imagini: ["04_club_robotica/Club_robotica_1.jpg", "04_club_robotica/Club_robotica_2.jpg", "04_club_robotica/Imprimanta_3D_1.jpg"] },
  { slug: "evenimente", label: "Evenimente", emoji: "🎭", desc: "Festivități, concursuri.",
    imagini: ["06_evenimente/Festivitate_absolvire_1.jpg", "06_evenimente/Porti_deschise_1.jpg", "06_evenimente/Olimpiada_1.jpg"] },
  { slug: "sport", label: "Sport", emoji: "⚽", desc: "Sala de sport, teren, competiții.",
    imagini: ["05_sport/Sala_sport_1.jpg", "05_sport/Teren_sport_1.jpg", "05_sport/Competitie_sport_1.jpg"] },
  { slug: "erasmus", label: "Erasmus+", emoji: "🌍", desc: "Mobilitatea din Grecia, septembrie–octombrie 2026.",
    imagini: ["07_erasmus/Erasmus_Grecia_1.jpg", "07_erasmus/Erasmus_Grecia_2.jpg", "07_erasmus/Erasmus_grup_1.jpg"] },
];

/* ═══ EVENIMENTE CALENDAR (fallback static) ═══ */
export const EVENIMENTE_STATICE: { date: string; /** ultima zi, la evenimentele pe mai multe zile */ endDate?: string; title: string; type: string; description: string | null }[] = [
  { date: "2026-09-07", title: "Începutul anului școlar 2026-2027", type: "eveniment", description: "Prima zi de cursuri (OM 3194/2026)." },
  { date: "2026-10-24", endDate: "2026-11-01", title: "Vacanța de toamnă", type: "vacanta", description: null },
  { date: "2026-11-02", title: "Reluarea cursurilor - modulul 2", type: "eveniment", description: null },
  { date: "2026-12-14", endDate: "2026-12-18", title: "Școala altfel", type: "eveniment", description: "La clasele de liceu tehnologic: săptămână de instruire practică." },
  { date: "2026-12-23", endDate: "2027-01-10", title: "Vacanța de iarnă", type: "vacanta", description: null },
  { date: "2027-01-11", title: "Reluarea cursurilor - modulul 3", type: "eveniment", description: null },
  { date: "2027-01-18", endDate: "2027-01-20", title: "Simulări județene (ISJ Gorj)", type: "examen", description: "Bacalaureat: 18 - 20 ianuarie 2027. Evaluare Națională: 18 - 19 ianuarie 2027. Ora 9:00; prezența este obligatorie." },
  { date: "2027-01-30", title: "Rezultatele simulărilor județene", type: "examen", description: null },
  { date: "2027-02-22", endDate: "2027-02-26", title: "Vacanța din februarie (Gorj)", type: "vacanta", description: "Stabilită de ISJ Gorj. Cursurile se reiau luni, 1 martie." },
  { date: "2027-03-01", title: "Reluarea cursurilor - modulul 4", type: "eveniment", description: null },
  { date: "2027-03-16", endDate: "2027-03-18", title: "Simulare Evaluare Națională 2027", type: "examen", description: "Rezultate: 30 martie." },
  { date: "2027-03-22", endDate: "2027-03-25", title: "Simulare Bacalaureat 2027", type: "examen", description: "Rezultate: 9 aprilie." },
  { date: "2027-03-31", title: "Admitere 2027 - ultima zi pentru recomandările elevilor romi", type: "administrativ", description: "Se depun la școala la care învață elevul." },
  { date: "2027-04-05", endDate: "2027-04-09", title: "Bacalaureat 2027 - înscrierea candidaților", type: "examen", description: null },
  { date: "2027-04-12", endDate: "2027-04-23", title: "Bacalaureat 2027 - probele de competențe", type: "examen", description: "Română oral: 12 - 14 aprilie; limba maternă: 14 - 16 aprilie; limba modernă: 19 - 21 aprilie; competențe digitale: 21 - 23 aprilie 2027." },
  { date: "2027-04-19", endDate: "2027-04-23", title: "Săptămâna verde", type: "eveniment", description: "La clasele de liceu tehnologic: săptămână de instruire practică." },
  { date: "2027-04-24", endDate: "2027-05-04", title: "Vacanța de primăvară", type: "vacanta", description: null },
  { date: "2027-05-05", title: "Reluarea cursurilor - modulul 5", type: "eveniment", description: null },
  { date: "2027-05-24", endDate: "2027-05-28", title: "Admitere 2027 - proba de limba engleză (clasa bilingvă)", type: "examen", description: "Înscriere: 19 - 21 mai. Rezultate finale: 2 iunie." },
  { date: "2027-06-01", title: "Ziua Copilului", type: "vacanta", description: "Zi liberă legală: nu se țin cursuri." },
  { date: "2027-06-04", title: "Ultima zi de cursuri - clasa a XII-a", type: "administrativ", description: "Și clasa a XIII-a, la seral." },
  { date: "2027-06-07", endDate: "2027-06-10", title: "Certificarea calificării - liceul tehnologic", type: "examen", description: "Înscriere: 31 mai - 4 iunie. Rezultate finale: 11 iunie." },
  { date: "2027-06-07", endDate: "2027-06-11", title: "Evaluare Națională 2027 - înscrierea candidaților", type: "examen", description: null },
  { date: "2027-06-11", title: "Ultima zi de cursuri - clasa a VIII-a", type: "administrativ", description: null },
  { date: "2027-06-14", title: "Bacalaureat - limba și literatura română", type: "examen", description: null },
  { date: "2027-06-15", title: "Bacalaureat - proba obligatorie a profilului", type: "examen", description: null },
  { date: "2027-06-17", title: "Bacalaureat - proba la alegere", type: "examen", description: null },
  { date: "2027-06-18", title: "Bacalaureat - limba și literatura maternă", type: "examen", description: null },
  { date: "2027-06-18", title: "Încheierea cursurilor", type: "administrativ", description: "Pentru majoritatea claselor, inclusiv clasa a IX-a. Clasele a X-a și a XI-a de la filiera tehnologică și învățământul profesional: 25 iunie 2027." },
  { date: "2027-06-19", endDate: "2027-09-05", title: "Vacanța de vară", type: "vacanta", description: "Clasele a X-a și a XI-a de la filiera tehnologică și învățământul profesional au cursuri până pe 25 iunie." },
  { date: "2027-06-22", title: "Evaluare Națională - limba și literatura română", type: "examen", description: null },
  { date: "2027-06-24", title: "Evaluare Națională - matematică", type: "examen", description: null },
  { date: "2027-06-25", title: "Evaluare Națională - limba maternă", type: "examen", description: null },
  { date: "2027-06-23", title: "Bacalaureat 2027 - rezultatele inițiale", type: "examen", description: "Contestații: 24 - 25 iunie. Rezultate finale: 1 iulie 2027." },
  { date: "2027-06-24", endDate: "2027-06-25", title: "Certificarea calificării - învățământul profesional", type: "examen", description: "Înscriere: 22 - 23 iunie. Rezultate finale: 28 iunie." },
  { date: "2027-06-30", title: "Evaluare Națională 2027 - rezultatele inițiale", type: "examen", description: "Contestații: 30 iunie - 2 iulie. Rezultate finale: 7 iulie 2027." },
  { date: "2027-07-01", title: "Bacalaureat 2027 - rezultatele finale", type: "examen", description: null },
  { date: "2027-07-07", title: "Evaluare Națională 2027 - rezultatele finale", type: "examen", description: null },
  { date: "2027-07-12", endDate: "2027-07-16", title: "Admitere 2027 - completarea opțiunilor", type: "examen", description: "Și luni, 19 iulie." },
  { date: "2027-07-19", title: "Admitere 2027 - ultima zi pentru opțiuni", type: "examen", description: null },
  { date: "2027-07-22", title: "Admitere 2027 - repartizarea computerizată", type: "examen", description: null },
  { date: "2027-07-23", endDate: "2027-07-27", title: "Admitere 2027 - depunerea dosarelor", type: "examen", description: null },
  { date: "2027-08-09", endDate: "2027-08-12", title: "Admitere 2027 - etapa a II-a", type: "examen", description: "Cereri: 9 - 10 august; repartizare: 11 - 12 august 2027." },
  { date: "2027-08-09", endDate: "2027-08-12", title: "Bacalaureat 2027 - sesiunea a doua, probele scrise", type: "examen", description: "Înscriere: 12 - 19 iulie. Rezultate finale: 23 august." },
];
