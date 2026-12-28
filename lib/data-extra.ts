import { PROGRAM_ORE, graficOre, ADRESA } from "./constants";
/* ═══ FAQ ═══ */
export interface FAQItem { question: string; answer: string; category: "admitere" | "scoala" | "examene" | "general"; }

export const FAQ_DATA: FAQItem[] = [
  { category: "admitere", question: "Când încep înscrierile pentru admitere?", answer: "Pentru 2027: opțiunile se completează în 12 - 16 și 19 iulie, repartizarea computerizată are loc pe 22 iulie, iar dosarele se depun la liceu în 23 - 27 iulie. La clasa de filologie bilingv engleză se dă înainte o probă de limba engleză: înscriere 19 - 21 mai, probe 24 - 28 mai. Ziua Porților Deschise se anunță în secțiunea Noutăți." },
  { category: "admitere", question: "Ce documente sunt necesare?", answer: "Cererea de înscriere, certificatul de naștere și cartea de identitate, dacă elevul o are (în copie certificată conform cu originalul la secretariat; nu e nevoie de copie legalizată) și fișa medicală. Pentru foaia matricolă și alte acte de studii, întrebați la secretariat." },
  { category: "admitere", question: "Cum se calculează media de admitere?", answer: "Media de admitere este media generală de la Evaluarea Națională. Media claselor V-VIII nu intră în calcul, dar este primul criteriu de departajare la medii egale. În 2027 liceele nu mai organizează concurs propriu de admitere: posibilitatea a fost eliminată prin Legea nr. 189/2026." },
  { category: "admitere", question: "Câte locuri sunt pe profil?", answer: "Câte 28 de locuri într-o clasă a IX-a de zi. În 2026-2027 au fost șase clase, câte una la fiecare profil. Numărul de clase se stabilește în fiecare an prin planul de școlarizare. Există și locuri distincte pentru elevii romi și pentru elevii cu CES. Pentru locurile destinate elevilor romi, recomandarea scrisă de la o organizație a romilor se depune până la 31 martie 2027, la școala la care învață elevul." },
  { category: "admitere", question: "Se mai fac înscrieri la școala profesională?", answer: "Nu. Școala profesională este în lichidare: din anul școlar 2026–2027 nu se mai fac înscrieri în clasa a IX-a. Elevii din clasele a X-a și a XI-a își termină studiile normal. La admitere se aleg profilurile de liceu, teoretic sau tehnologic." },
  { category: "admitere", question: "Există burse?", answer: "Da, la cursurile de zi: bursa de merit (450 de lei pe lună), bursa socială (300 de lei) și, pentru elevii din învățământul profesional, bursa tehnologică (300 de lei). Bursa de merit cere media de cel puțin 9,00 și 10 la purtare și se acordă pentru cel mult 15% dintre elevii clasei; în clasa a IX-a se ia în calcul media de admitere. Bursa socială se cere la secretariat, în primele 25 de zile calendaristice de la începerea cursurilor. Condițiile complete: edu.ro și secretariat." },
  { category: "admitere", question: "Ce bacalaureat vor da elevii care intră acum la liceu?", answer: "Elevii care au început clasa a IX-a în 2026-2027 sau o vor începe mai târziu dau bacalaureatul în noua structură, aprobată prin Ordinul nr. 4138/2026, care se aplică din 2030. Printre noutăți: competențe în două limbi moderne și cel puțin patru probe scrise, dintre care una, la o disciplină din afara specializării, se notează cu admis sau respins." },
  { category: "scoala", question: "Ce orar au elevii?", answer: `Gimnaziul și liceul au cursuri numai dimineața, de la ora ${PROGRAM_ORE.start}. Orele durează ${PROGRAM_ORE.durata} de minute, cu pauze de ${PROGRAM_ORE.pauza} minute între ele. Majoritatea claselor au 6 sau 7 ore pe zi, mai rar 5. Ultima oră se termină la ${graficOre()[4].pana} (5 ore), ${graficOre()[5].pana} (6 ore) sau ${graficOre()[6].pana} (7 ore).` },
  { category: "scoala", question: "Există activități extrașcolare?", answer: "Club Robotică, echipe sportive, Erasmus+, olimpiade, voluntariat." },
  { category: "scoala", question: "Cum funcționează Clubul de Robotică?", answer: "2 întâlniri/săptămână, laborator dedicat, Arduino, Raspberry Pi, imprimantă 3D, competiții naționale." },
  { category: "scoala", question: "Există cantină sau after-school?", answer: "Nu avem cantină proprie, dar sunt magazine alimentare în apropiere. Nu există after-school organizat." },
  { category: "scoala", question: "Elevii fac practică la firme?", answer: "Da. Profilurile tehnice fac practică la Complexul Energetic Oltenia și la alți parteneri." },
  { category: "examene", question: "Care e rata de promovare la BAC?", answer: "Rezultatele variază de la an la an. Pe pagina Examene găsiți linkuri către sursa oficială (bacalaureat.edu.ro) și către PlusEdu, fostul BacPlus, cu statistici complete pe ani și specializări." },
  { category: "examene", question: "Când sunt simulările?", answer: "Simulările județene: 18 - 19 ianuarie 2027 pentru Evaluarea Națională și 18 - 20 ianuarie 2027 pentru Bacalaureat. Simulările naționale: 16 - 18 martie 2027 pentru Evaluarea Națională și 22 - 25 martie 2027 pentru Bacalaureat. Detalii pe pagina Examene." },
  { category: "general", question: "Cum ajung la liceu?", answer: `${ADRESA.strada}, ${ADRESA.localitate}. Orașul este pe drumul județean DJ 674. Se ajunge și cu transportul public din Târgu Jiu.` },
  { category: "general", question: "Cum contactez secretariatul?", answer: "Tel: 0253-335012, Email: licturceni@yahoo.com. Luni-Vineri, 8:00-16:00." },
];

/* ═══ BLOG ═══ */
export interface BlogPost { slug: string; title: string; date: string; author: string; authorRole: string; excerpt: string; content: string; category: string; image?: string; }

export const BLOG_POSTS: BlogPost[] = [
  { slug: "experienta-erasmus-italia", title: "Experiența mea Erasmus+ în Italia", date: "5 martie 2026",
    author: "Elena S.", authorRole: "Elevă clasa a XII-a, Filologie",
    excerpt: "Două săptămâni în Roma m-au schimbat perspectiva.",
    content: "Am plecat în Italia cu emoții — era prima călătorie fără familie. Dar din momentul în care am ajuns la Fiumicino, totul a fost o aventură.\n\nAm lucrat alături de elevi din Spania, Portugalia și Turcia pe un proiect despre energia verde. Am vizitat o fermă solară, am construit maquete de turbine și am prezentat în fața unui juriu internațional.\n\nCe m-a impresionat cel mai mult? Că elevii din alte țări nu sunt diferiți de noi. Am legat prietenii care durează.\n\nCând m-am întors, încrederea mea în engleză crescuse enorm. Dar mai important, am înțeles că lumea e mult mai mică decât pare de pe băncile școlii din Turceni.",
    category: "Erasmus+", image: "07_erasmus/Erasmus_Grecia_1.jpg" },
  { slug: "cum-am-construit-primul-robot", title: "Cum am construit primul nostru robot", date: "20 februarie 2026",
    author: "Mihai P.", authorRole: "Elev clasa a XI-a, Mate-Info",
    excerpt: "De la un kit Arduino la concursurile naționale de robotică.",
    content: "Totul a început în octombrie, când profesorul ne-a arătat un videoclip de la First Tech Challenge. Am zis: 'Noi putem face asta?'\n\nPrimele luni au fost haotice. Nu știam să lipim, nu înțelegeam senzorii, iar codul C++ avea mai multe bug-uri decât linii.\n\nDar încet-încet am învățat. Ana s-a ocupat de mecanică, eu de programare, Vlad de electronică. Fiecare joi rămâneam până la 8 în laborator.\n\nCând robotul a funcționat autonom prima dată — a mers 3 metri și a ridicat un cub — am sărit toți de bucurie. La competiție am obținut un rezultat de care suntem mândri. Anul viitor vrem și mai mult.",
    category: "Club Robotică", image: "04_club_robotica/Club_robotica_2.jpg" },
  { slug: "o-zi-profil-mecanica", title: "O zi din viața unui elev la Mecanică", date: "10 februarie 2026",
    author: "Andrei P.", authorRole: "Elev clasa a XII-a, Mecanică",
    excerpt: "De la ore de matematică la strung.",
    content: "Ziua începe la 7:30. Primele ore sunt de matematică — și la mecanică facem mate. Trebuie să calculez toleranțe, unghiuri, viteze.\n\nOrele 3 și 4 sunt cele care mă fac să vin cu plăcere: atelierul. Astăzi lucrăm la strung. Profesorul ne arată cum se fixează semifabricatul, cum se alege viteza.\n\nDupă pauză avem tehnologie și desen tehnic — e ca o altă limbă, dar fascinant.\n\nCe îmi place cel mai mult? La sfârșitul zilei am ceva concret în mână — o piesă pe care am făcut-o eu, de la zero.",
    category: "Viața la LTT", image: "03_ateliere/Atelier_mecanica_2.jpg" },
];
