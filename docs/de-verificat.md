# De verificat pe site

Afirmații publicate pe site care așteaptă confirmarea și cele confirmate la ultima verificare.
Fiecare rând spune **unde se verifică** și **unde se modifică**. După verificare se bifează și se trec data și sursa;
dacă ceva e greșit, se corectează în fișierul indicat.

Ultima verificare: **27 decembrie 2026** (edu.ro, isjgorj.ro, dataprotection.ro și adr.gov.ro deschise direct;
legislatie.just.ro nu a răspuns; ordinele marcate „skill” au fost citite pe textul oficial în skillul scoala-ro).

## 1. Politica de confidențialitate (`app/gdpr/page.tsx`) — pentru responsabilul cu protecția datelor (DPO)

Textul Regulamentului se citește pe eur-lex.europa.eu, forma consolidată a Regulamentului (UE) 2016/679.

- [ ] **Temeiul pentru mesajele din formularul de contact:** art. 6 alin. (1) lit. e) (sarcină de interes public).
      Că interesul legitim (lit. f) nu e disponibil autorităților publice în îndeplinirea atribuțiilor e confirmat în
      skillul jurist-ro (art. 6 alin. (1) ultimul paragraf, 27.10.2026). Rămâne de stabilit **norma** pe care se
      sprijină sarcina (de exemplu, regimul petițiilor).
- [ ] **Temeiul pentru documentele de pe pagina Transparență:** art. 6 alin. (1) lit. c) (obligație legală).
      De confirmat **care act impune publicarea** fiecărui tip de document (ROFUIP, Legea 198/2023, Legea 544/2001).
- [ ] **Calitatea de operator** a liceului (art. 4 pct. 7) și lista drepturilor (art. 15–22), cu limita ștergerii (art. 17 alin. (3)).
- [ ] **Termenul de răspuns:** „în cel mult o lună”, prelungire „cu două luni atunci când este necesar”, anunțată în prima lună,
      iar refuzul comunicat tot într-o lună, cu căile de atac (art. 12 alin. (3)–(4)). Formularea urmează textul citat
      în skillul jurist-ro (verificat 27.10.2026); de reconfirmat pe eur-lex.
- [ ] **Incidentele de securitate:** formularea trimite la art. 33 și 34, fără cifre; de confirmat procedura internă.
- [ ] **Transferurile în afara SEE:** dacă Vercel și Formspree au mecanisme valabile (clauze contractuale standard,
      Cadrul UE-SUA), pe vercel.com/legal și formspree.io/legal.
- [ ] **Formspree e folosit efectiv?** Doar dacă pe Vercel e setată variabila `NEXT_PUBLIC_FORMSPREE_ID`.
      Dacă nu, formularul deschide aplicația de email, iar Formspree se poate scoate din pagină.
- [ ] **Sanity:** unde stochează datele (sanity.io/legal).
- [x] **Datele de contact ANSPDCP** (adresă, telefon, fax, email): confirmate pe dataprotection.ro, 27.12.2026.
- [ ] **DPO:** decizia de desemnare există? Dacă liceul are o adresă de email dedicată DPO, se trece în `lib/constants.ts` (`DPO`).
- [ ] **Practica fotografiilor:** formularul de acord e distribuit anual? Eliminarea în 5 zile lucrătoare e respectată?

## 2. Politica de cookies (`app/cookies/page.tsx`)

- [ ] **„Strict necesare, nu necesită consimțământ”** pentru cele două preferințe din browser: de confirmat pe
      Legea nr. 506/2004 (legislatie.just.ro), prevederea despre stocarea informațiilor în echipamentul utilizatorului.

## 3. Calendare, examene și admitere (`lib/data.ts`)

- [x] **Evaluarea Națională 2027:** OM 5815/2026, MO 872/20.10.2026 (skill, confruntat pe Portal 11.12.2026).
- [x] **Bacalaureatul 2027, ambele sesiuni și simularea:** OM 5211/2026, MO 758/07.09.2026 (skill).
- [x] **Certificarea calificării 2027:** OM 5214/2026, MO 745/03.09.2026 (skill, pe Portal 11.12.2026).
- [x] **Admiterea 2027:** OM 5831/2026, MO 893/26.10.2026, calendarul, și OM 5830/2026, MO 993 bis/02.12.2026,
      metodologia (skill, pe Portal 11.12.2026).
- [ ] **Depunerea dosarelor, 23–27.07.2027:** trei surse secundare concordante (27.12.2026), nu textul ordinului.
      Se confirmă pe OM 5831/2026 sau în broșura ISJ Gorj pentru 2027. În `CALENDAR_ADMITERE`, în calendar și în FAQ.
- [ ] **Dosarul de înscriere** (`ADMITERE.documente`): lista din metodologia 2026–2027 (OM 6060/2025, broșura ISJ Gorj).
      Se confruntă cu OM 5830/2026 și cu secretariatul (foaia matricolă, fotografii).
- [ ] **Oferta propusă pentru clasa a IX-a 2027–2028** (`OFERTA_PROPUSA`): propunerea consiliului profesoral, 22.12.2026.
      După aprobarea planului se corectează lista și se pune `aprobata: true`.
- [x] **Clasele a IX-a din 2026–2027:** cele șase specializări și câte 28 de locuri, confirmate pe planul de
      școlarizare publicat de ISJ Gorj (27.12.2026).
- [x] **Probe suplimentare de admitere la liceele tehnologice:** liceul nu le organizează în 2027 (comunicat 1.11.2026).
- [x] **Vacanța din februarie, Gorj: 22–26.02.2027:** Hotărârea CA a ISJ Gorj nr. 17/06.04.2026 (skill, 13.12.2026).
- [x] **Simulările județene, 18–20.01.2027:** procedura ISJ Gorj publicată la 10.12.2026, citită la 27.12.2026.
- [x] **Școala altfel (14–18.12.2026) și Săptămâna verde (19–23.04.2027):** decizia unității (skill, 24.09.2026).
- [x] **Bursele 2026–2027:** HG 732/2025 și HG 738/2026; sumele, confirmate pe edu.ro la 27.12.2026.
- [ ] **Evaluările naționale la clasele a II-a, a IV-a și a VI-a, 2027:** exista numai un proiect de ordin
      (17.12.2026), deci nu apar pe site. Se caută ordinul în ianuarie 2027.
- [ ] **Rezultatele recente** (pagina Examene): site-ul trimite la plusedu.ro (fostul BacPlus). Dacă se doresc cifre
      pe site, pentru 2026 acolo apar: Bacalaureat 59,4% promovare, media 6,56; Evaluare Națională, media 6,28.

## 4. Declarația de accesibilitate (`app/accesibilitate/page.tsx`)

- [x] **Actul normativ:** OUG nr. 112/2018, aprobată prin Legea nr. 90/2019 (adr.gov.ro, 27.12.2026).
- [x] **Autoritatea pentru plângeri:** Autoritatea pentru Digitalizarea României,
      monitorizare.accesibilitateweb@adr.gov.ro (adr.gov.ro, 27.12.2026).
- [ ] **Termenul de răspuns de 15 zile lucrătoare** (angajament al liceului): actul ar prevedea 30 de zile de la
      înregistrare (rezumat de căutare, 27.12.2026), deci angajamentul e mai strict. De confirmat pe text.
- [ ] **Actualizarea declarației:** actul ar cere elaborarea anuală și actualizarea în 3 zile de la o modificare
      (aceeași sursă); normele din 2022 cer și notificarea ADR. De confirmat și de verificat dacă liceul a notificat.

## 5. Afirmații despre dotări și activități — de confirmat la școală

Scoase de pe site la 28.12.2026, pentru că nu aveau o dovadă: certificările Cambridge, „laboratoare echipate modern”,
strungurile, frezele și CNC-ul din ateliere, „locuri fruntașe la concursuri naționale de robotică”, „rată ridicată de
angajare”. Dacă școala le confirmă, se pun la loc în `lib/data.ts`.

- [ ] **Clubul de robotică** (FAQ, `lib/data-extra.ts`): două întâlniri pe săptămână, laborator dedicat, Arduino,
      Raspberry Pi, imprimantă 3D.
- [ ] **Practica la firme** și partenerii (FAQ, pagina Viitori elevi).

## 6. Platforma

- [ ] **Google:** site-ul rămâne neindexat (decizie din 28.12.2026) până la mutarea pe domeniul propriu.
- [ ] **Panoul `/studio`:** proiectul Sanity nu e conectat; pagina spune asta. Se conectează după pașii din README.

- [ ] **Panoul `/studio` după trecerea la Sanity 6:** autentificare, deschiderea unui anunț, editare, publicare.
- [ ] **Conținutul din CMS** (anunțuri, evenimente, documente): la zi și fără date personale inutile.
- [x] **Conducerea, din ianuarie 2027:** rămâne aceeași (confirmat de școală, 27.12.2026). Lista e în
      `lib/constants.ts` (`CONDUCERE`).
- [x] **Adresa:** Str. Culturii nr. 1, Turceni 217530 (strada, confirmată de școală la 28.12.2026; codul poștal, din antetul
      documentului liceului publicat de ISJ Gorj în mai 2026). Se modifică în `ADRESA` din `lib/constants.ts`.
- [ ] **Numărul de elevi (1604) și de cadre didactice (155):** de confirmat pentru 2026–2027. Planul de acțiune al
      școlii dă, pentru 2024–2025, 1.606 elevi și 104 cadre didactice. Se modifică în `lib/fetcher.ts` sau în panou.
- [ ] **Documentele de pe pagina Transparență:** 17 din 18 poziții apar „În curând”; se încarcă din `/studio`. PDI-ul trimite la
      pagina ISJ Gorj unde e publicat (28.12.2026): de confirmat că e versiunea în vigoare (`TRANSPARENTA_EXTERN`).
