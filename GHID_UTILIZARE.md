# Ghid de utilizare — Panoul de administrare al site-ului LTT

Acest ghid este destinat secretariatului și personalului care gestionează conținutul site-ului Liceului Tehnologic Turceni.

---

## 1. Cum accesez panoul de administrare?

Deschide în browser una din adresele:
- **De pe orice calculator:** https://liceul-turceni.vercel.app/studio
- **De pe calculatorul local:** http://localhost:3000/studio

Ambele duc în același loc — datele sunt stocate în cloud (Sanity.io). Nu contează de unde accesezi panoul — modificările apar pe site-ul live.

Te loghezi cu contul Google sau GitHub. Dacă nu ai acces, cere administratorului să te invite (vezi secțiunea 11).

---

## 2. Ce conținut pot gestiona?

Din panoul din stânga ai acces la:

| Secțiune din panou | Ce apare pe site | Pagina de pe site |
|---|---|---|
| **Noutăți & Anunțuri** | Anunțuri, comunicări, evenimente | /noutati + homepage (ultimele 3) |
| **Documente oficiale** | PDF-uri descărcabile (ARACIP, transparență) | /transparenta |
| **Evenimente calendar** | Evenimente în calendarul interactiv | /calendar |
| **Blog — Jurnal LTT** | Articole de la elevi/profesori | /blog |
| **Galerie foto** | Fotografii pe categorii | /galerie |
| **Cadre didactice** | Lista profesorilor și conducerii | /profesori |
| **FAQ** | Întrebări și răspunsuri | /faq |
| **Setări site** | Număr elevi, cadre, an școlar | Homepage (secțiunea statistici) |

---

## 3. Cum postez un anunț / o noutate?

1. În panoul din stânga, click pe **"Noutăți & Anunțuri"**
2. Click pe **"+"** (sau "Create new") din partea de sus
3. Completează câmpurile:
   - **Titlu** (obligatoriu): ex. "Înscrierile pentru 2026-2027 sunt deschise"
   - **Slug**: click pe **"Generate"** — se creează automat din titlu. Nu modifica manual.
   - **Categorie** (obligatoriu): alege din listă (Admitere, Eveniment, Examen, Proiect, etc.)
   - **Data publicării** (obligatoriu): selectează data
   - **Rezumat scurt**: 1-2 propoziții — apare pe pagina principală
   - **Conținut complet**: textul integral al anunțului
   - **Imagine**: opțional — click "Upload" și alege o poză de pe calculator
4. Click **"Publish"** (butonul verde din dreapta sus)

**Anunțul apare pe site în maxim 60 de secunde** — atât pe pagina Noutăți, cât și pe **prima pagină** (ultimele 3 anunțuri apar automat pe homepage).

**Important:** Dacă nu dai "Publish", anunțul rămâne ca draft (ciornă) și NU apare pe site.

---

## 4. Cum urc un document oficial (PDF)?

Aceasta e funcția principală pentru conformitatea cu cerințele ARACIP și Legea 544/2001.

1. Click pe **"Documente oficiale"** → **"+"**
2. Completează:
   - **Titlu**: ex. "RAEI 2025-2026" sau "Hotărâre CA nr. 15 din 20.03.2026"
   - **Categorie**: alege din lista ARACIP (vezi mai jos)
   - **Fișier PDF**: click "Upload" → selectează PDF-ul de pe calculator
   - **Data documentului**: opțional dar recomandat
   - **Descriere scurtă**: opțional
3. Click **"Publish"**

**PDF-ul apare pe pagina de Transparență cu link de descărcare.**

### Categorii de documente disponibile (conform ARACIP)

| Categorie | Ce trebuie urcat |
|---|---|
| **ROF** | Regulament de organizare și funcționare |
| **RI** | Regulament intern |
| **PDI** | Plan de dezvoltare instituțională |
| **Plan managerial** | Planul managerial anual al directorului |
| **RAEI** | Raportul de evaluare internă a calității |
| **Evaluare ARACIP** | Raportul de evaluare externă ARACIP |
| **Raport activitate** | Raportul de activitate anual |
| **Execuție bugetară** | Execuția bugetară trimestrială/anuală |
| **Buget** | Bugetul instituției |
| **Hotărâri CA** | Hotărârile Consiliului de Administrație |
| **Declarații** | Declarații de avere și interese |
| **Informații publice** | Conform Legii 544/2001 |
| **GDPR** | Documente protecția datelor |
| **Mobilitate personal** | Mobilitatea personalului didactic |
| **Organigramă** | Organigrama instituției |
| **Cod de etică** | Codul de etică al personalului |
| **Plan școlarizare** | Planul de școlarizare anual |
| **Proceduri** | Proceduri operaționale |

**Sfaturi:**
- PDF-urile nu trebuie să depășească 10 MB
- Verifică că PDF-ul se deschide corect înainte de a-l urca
- Folosește titluri clare: "RAEI 2025-2026" nu "raei_final_v2.pdf"
- La începutul fiecărui an școlar, urcă documentele noi (RAEI, plan managerial, execuție bugetară)

---

## 5. Cum adaug un eveniment în calendar?

1. Click pe **"Evenimente calendar"** → **"+"**
2. Completează:
   - **Titlu**: ex. "Ședința cu părinții — modulul III"
   - **Data (prima zi)** (obligatoriu): selectează
   - **Ultima zi**: doar pentru vacanțe și perioade; calendarul colorează toate zilele dintre ele
   - **Tip** (obligatoriu): alege (Examen, Eveniment, Vacanță, Administrativ, Competiție)
   - **Descriere**: opțional
3. Click **"Publish"**

**Evenimentul apare în calendarul interactiv, colorat după tip.**

---

## 6. Cum public un articol pe blog?

1. Click pe **"Blog — Jurnal LTT"** → **"+"**
2. Completează:
   - **Titlu**: ex. "Experiența mea la Erasmus+ în Grecia"
   - **Slug**: click "Generate"
   - **Autor**: numele elevului/profesorului
   - **Rol autor**: ex. "Elevă clasa a XII-a, Filologie"
   - **Data publicării**: selectează
   - **Categorie**: alege (Erasmus+, Club Robotică, Viața la LTT, etc.)
   - **Rezumat scurt**: 1-2 propoziții
   - **Conținut**: textul complet. Lasă o linie goală între paragrafe.
   - **Imagine**: urcă o fotografie relevantă
3. Click **"Publish"**

**Dacă un elev/profesor trimite un text pe email:**
Copiezi textul în câmpul "Conținut", pui numele lor la "Autor", și publici tu din panou.

---

## 7. Cum adaug fotografii în galerie?

1. Click pe **"Galerie foto"** → **"+"**
2. Completează:
   - **Titlu**: ex. "Laborator chimie — experiment pH"
   - **Categorie** (obligatoriu): alege (Laboratoare, Ateliere, Club Robotică, etc.)
   - **Fotografie** (obligatoriu): click "Upload" → selectează poza
   - **Data**: opțional
3. Click **"Publish"**

**Sfaturi pentru fotografii:**
- Dimensiune minimă recomandată: 1200 px lățime
- Format: JPG sau PNG
- Fotografii bine iluminate, fără blur
- **IMPORTANT GDPR:** Nu urcați fotografii cu elevi minori fără acordul scris al părinților!

---

## 8. Cum adaug sau editez un profesor?

1. Click pe **"Cadre didactice"** → **"+"** (sau click pe un profesor existent)
2. Completează: Nume, Funcție, Catedra, Fotografie (opțional), Descriere (opțional)
3. Click **"Publish"**

Profesorii cu funcția "Director" sau "Director adjunct" apar în secțiunea de conducere. Restul apar grupați pe catedre.

---

## 9. Cum actualizez datele anuale?

La începutul fiecărui an școlar:
1. **"Setări site"** → actualizează: Număr elevi, Număr cadre, Perioada admitere

**Nu mai trebuie completate manual:** anul școlar, anul admiterii și numărul de ani de activitate se calculează automat din data curentă și se actualizează singure la 1 septembrie. Numărul de profiluri se calculează din oferta educațională: când un profil nu mai are clasă a IX-a (cum sunt, în 2026–2027, Construcții instalații și școala profesională), persoana care întreține site-ul îl marchează în `lib/data.ts` cu o notă „fără înscrieri”, iar numărul se schimbă peste tot. Profilul rămâne pe pagina Ofertă, ca notă pentru elevii din clasele mai mari.
2. Click **"Publish"**

---

## 10. Cum arhivez un anunț vechi?

1. Deschide anunțul din **"Noutăți & Anunțuri"**
2. Bifează **"Arhivat"**
3. Click **"Publish"**

Anunțul nu mai apare pe site dar rămâne în baza de date.

**Recomandare:** La începutul fiecărui an școlar, arhivează anunțurile din anul precedent.

---

## 11. Cum invit alte persoane să aibă acces?

1. Mergi pe **sanity.io/manage** → selectează proiectul
2. Click pe **"Members"** → **"Invite member"**
3. Introdu emailul → alege rolul:
   - **Administrator**: acces total (director, admin IT)
   - **Editor**: postează și editează conținut (secretariat)
   - **Viewer**: doar citește (opțional)

---

## 12. Paginile legale ale site-ului

Site-ul are 3 pagini legale care asigură conformitatea cu legislația:

| Pagina | Adresa | Ce conține | Cine o actualizează |
|---|---|---|---|
| **GDPR** | /gdpr | Politica de confidențialitate, DPO, drepturi persoane vizate | Administratorul tehnic + DPO |
| **Cookies** | /cookies | Ce cookies folosim, cum se dezactivează | Administratorul tehnic |
| **Accesibilitate** | /accesibilitate | Declarație conformitate OUG 112/2018, WCAG 2.1 | Administratorul tehnic |

**Aceste pagini sunt în codul site-ului, nu în CMS.** Dacă trebuie modificate (ex: se schimbă DPO-ul, se adaugă Google Analytics), contactați administratorul tehnic.

**Banner de cookies:** La prima vizită pe site, apare un banner cu "Accept" / "Refuză". Alegerea se salvează — nu mai apare la vizitele următoare. Nu necesită intervenție din partea secretariatului.

---

## 13. Ce se întâmplă cu conținutul demonstrativ?

Site-ul are conținut demonstrativ (texte exemplu, noutăți de test). Acest conținut apare automat atât timp cât panoul Sanity e gol.

**Odată ce adaugi primul anunț real, conținutul demonstrativ dispare** pentru acel tip de conținut.

**Excepție — conținutul fictiv e ascuns de la început.** Testimonialele („Ce spun cei care ne cunosc”), graficul „Unde ajung elevii noștri” și articolele-exemplu din Jurnal LTT au fost scrise ca demonstrație și nu vin de la oameni reali, așa că nu apar pe site. Testimonialele și graficul nu au loc în panoul Sanity: se modifică în cod, în `lib/data.ts`. Ca să le publicați, cereți persoanei care întreține site-ul să le înlocuiască cu texte și cifre reale (cu acordul celor citați) și să treacă pe `true` comutatorul corespunzător din `CONTINUT_VERIFICAT`, în același fișier. Articolele reale de blog se publică normal din panou și apar imediat.

**Ordinea recomandată de migrare:**
1. Adaugă noutățile/anunțurile reale
2. Urcă documentele oficiale (PDF-urile ARACIP: ROF, RAEI, buget, etc.)
3. Adaugă cadrele didactice
4. Adaugă întrebări FAQ reale
5. Urcă fotografii în galerie
6. Actualizează setările site (număr elevi, an școlar)

---

## 14. Cum recuperez ceva șters din greșeală?

Sanity păstrează istoricul tuturor modificărilor.
1. Deschide documentul
2. Click pe iconița de ceas (**History**) din dreapta sus
3. Navighează la versiunea anterioară
4. Click **"Restore"**

---

## 15. Greșeli frecvente de evitat

**NU face:**
- Nu șterge documentul "Setări site" — e unic
- Nu modifica "Slug" după publicare — linkurile vechi nu vor mai funcționa
- Nu urca fotografii cu elevi minori fără acordul scris al părinților (GDPR!)
- Nu urca PDF-uri mai mari de 10 MB
- Nu lăsa câmpurile obligatorii goale

**FA:**
- Verifică textul înainte de Publish — apare imediat pe site
- Pune date la toate anunțurile — ajută la sortare
- Folosește categorii consistente
- Arhivează anunțurile vechi în loc să le ștergi
- Urcă imagini de calitate bună (min. 1200px lățime)
- La început de an școlar, urcă documentele ARACIP actualizate

---

## 16. Întrebări tehnice frecvente

**Î: Am publicat un anunț dar nu apare pe site.**
R: Așteaptă 60 de secunde și reîncarcă pagina (Ctrl+F5). Verifică că ai dat "Publish".

**Î: Am urcat un PDF dar nu se descarcă.**
R: Verifică că fișierul nu e corupt. Dacă e ok, șterge-l și urcă-l din nou.

**Î: Nu mă pot loga în panou.**
R: Verifică contul Google/GitHub. Cere administratorului să te reinvite.

**Î: Vreau să schimb textul din pagina GDPR.**
R: Contactează administratorul tehnic — paginile legale sunt în codul site-ului.

**Î: Apare un banner de cookies pe site. E normal?**
R: Da. Apare o singură dată, la prima vizită. După ce vizitatorul alege Accept sau Refuză, nu mai apare.

**Î: Trebuie să fac ceva pentru ARACIP pe site?**
R: Urcă documentele solicitate (ROF, RAEI, plan managerial, etc.) în secțiunea "Documente oficiale" din panou, alegând categoria corectă. PDF-urile vor apărea pe pagina de Transparență.

**Î: Site-ul arată diferit pe telefonul meu.**
R: E normal — se adaptează la ecran. Pe telefon, meniul e la iconița ☰.

**Î: Cine contactez dacă ceva nu funcționează?**
R: Administratorul tehnic al site-ului.

---

## 17. Rezumat rapid — ce fac periodic?

**Zilnic / la nevoie:**
- Postez anunțuri noi
- Urc documente oficiale

**Săptămânal:**
- Verific că anunțurile recente sunt publicate
- Adaug evenimente noi în calendar

**Lunar:**
- Adaug fotografii noi în galerie
- Verific dacă sunt articole de blog de publicat

**La început de an școlar:**
- Actualizez Setări site (număr elevi, cadre, an școlar)
- Arhivez anunțurile din anul precedent
- Verific și actualizez lista de cadre didactice
- Actualizez calendarul cu evenimentele noului an
- Urc documentele ARACIP noi (RAEI, plan managerial, execuție bugetară)

**La început de modul:**
- Adaug datele simulărilor și examenelor în calendar
- Public anunțuri despre ședințele cu părinții

**Anual (conformitate):**
- Verific că pagina de Transparență are toate documentele ARACIP actualizate
- Verific cu administratorul tehnic dacă paginile GDPR/Cookies/Accesibilitate necesită actualizare
