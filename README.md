# Liceul Tehnologic Turceni — Site Web

Site web complet pentru Liceul Tehnologic Turceni (înființat 1982), cu panou de administrare (CMS) pentru secretariat, conform cerințelor ARACIP și GDPR.

**Site live:** https://liceul-turceni.vercel.app
**Panou administrare:** https://liceul-turceni.vercel.app/studio
**Cod sursă:** https://github.com/L0Coder/liceul-turceni

---

## Cum rulezi local

```bash
npm install
npm run dev
```

- Site: http://localhost:3000
- Panou administrare: http://localhost:3000/studio

Necesită Node.js 22.12+ (cerut de Sanity 6; Vercel îl ia din `engines` din package.json) și fișierul `.env.local` configurat (vezi secțiunea Sanity CMS).

Verificarea codului: `npm run lint` (ESLint). Nu rulează la publicarea pe Vercel, ca să nu o blocheze.

---

## Structura proiectului

```
app/                            21 pagini publice + studio + 404
├── page.tsx                    Homepage
├── layout.tsx                  Layout global (Header, Footer, CookieBanner, FloatingContact)
├── globals.css                 Stiluri globale + dark mode + print (culorile vin din lib/paleta.ts)
├── not-found.tsx               Pagina 404
├── icon.svg                    Favicon (logo LTT)
├── robots.ts                   robots.txt generat (Allow tot, Disallow /studio)
├── sitemap.ts                  sitemap.xml generat (toate paginile)
├── opengraph-image.tsx         Imagine share social (WhatsApp/Facebook)
│
├── studio/                     Panoul de administrare Sanity (fullscreen)
│
│   ── PAGINI CONȚINUT ──
├── despre/                     Despre noi — istoric, cifre, niveluri, conducere
├── admitere/                   Admitere — documente, calendar, profiluri
├── oferta/                     Oferta educațională — profilurile de liceu detaliate
├── compara/                    Comparator interactiv de profiluri (2-3 side-by-side)
├── noutati/                    Noutăți — citește din Sanity CMS
├── blog/                       Jurnal LTT — citește din Sanity CMS
├── examene/                    Examene + linkuri rezultate oficiale + harta absolvenți
├── calendar/                   Calendar interactiv cu evenimente
├── faq/                        FAQ cu accordion și filtrare
├── galerie/                    Galerie foto pe categorii
├── contact/                    Contact + formular Formspree
├── transparenta/               Documente oficiale PDF — citește din Sanity CMS
├── profesori/                  Echipa didactică — citește din Sanity CMS
│
│   ── PORTALURI PE PUBLICURI ──
├── elevi/                      Portal pentru elevi actuali
├── parinti/                    Portal pentru părinți
├── viitori-elevi/              Portal pentru viitori elevi (cls. VIII)
├── pentru-profesori/           Portal pentru cadre didactice
│
│   ── PAGINI LEGALE / CONFORMITATE ──
├── gdpr/                       Politica de confidențialitate (GDPR)
├── cookies/                    Politica de cookies
└── accesibilitate/             Declarație de accesibilitate (OUG 112/2018)

components/
├── ui/                         Logo, Buton, PaginaAntet, SectionHeader,
│                               GrilaProfiluri, FormularContact, PlaceholderImage,
│                               Calendar, FaqClient, Widgets, CookieBanner,
│                               ScrollToTop, Breadcrumbs
├── layout/                     Header, Footer, PortalPage
└── home/                       Homepage: Sectiuni; Desene (ilustrații SVG colorate); InView

lib/
├── paleta.ts                   Toate culorile site-ului (luminos, întunecat, siglă)
├── constants.ts                Navigare, contact, meta
├── data.ts                     Date statice (profiluri, noutăți, transparență)
├── data-extra.ts               Date statice (FAQ, blog)
├── fetcher.ts                  Sanity cu fallback la date statice
└── sanity.ts                   Sanity client + GROQ queries

sanity/
├── env.ts                      Project ID, dataset
└── schemas/                    7 scheme: noutate, documentOficial, eveniment,
                                articol, galerieItem, profesor+faq, siteSettings

sanity.config.ts                Configurare Sanity Studio
GHID_UTILIZARE.md               Instrucțiuni complete pentru secretariat
```

---

## Sanity CMS — Panoul de administrare

Secretariatul gestionează conținutul din browser la `/studio`, fără cunoștințe tehnice.

### Configurare inițială (o singură dată)

1. Cont pe [sanity.io](https://sanity.io) → proiect nou → copiază **Project ID**
2. Creează `.env.local` în rădăcina proiectului:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=codul_tau
NEXT_PUBLIC_SANITY_DATASET=production
```
3. Pe sanity.io/manage → API → CORS origins → adaugă:
   - `http://localhost:3000` + "Allow credentials"
   - `https://liceul-turceni.vercel.app` + "Allow credentials"
4. Pe Vercel → Settings → Environment Variables → adaugă aceleași două variabile

### Ce gestionează CMS-ul

| Secțiune din panou | Pagina de pe site |
|---|---|
| Noutăți & Anunțuri | /noutati + homepage |
| Documente oficiale (PDF) | /transparenta |
| Evenimente calendar | /calendar |
| Blog — Jurnal LTT | /blog |
| Galerie foto | /galerie |
| Cadre didactice | /profesori |
| FAQ | /faq |
| Setări site (nr. elevi, an școlar) | Homepage statistici |

### Categorii documente ARACIP

Panoul de administrare include 19 categorii de documente, acoperind toate cerințele ARACIP:
ROF, RI, PDI, Plan managerial, RAEI, Evaluare ARACIP, Raport activitate, Execuție bugetară, Buget, Hotărâri CA, Declarații avere/interese, Informații publice (Legea 544), GDPR, Mobilitate personal, Organigramă, Cod de etică, Plan școlarizare, Proceduri operaționale.

### Cum funcționează fallback-ul

Dacă CMS-ul e gol sau neconfigurat → site-ul afișează date demonstrative din cod.
Dacă CMS-ul are conținut → afișează exclusiv ce e în CMS.
Site-ul funcționează mereu, indiferent de starea CMS-ului.

### Conținut care NU e în CMS (e în cod)

- Descrierile profilurilor (`lib/data.ts`). Un profil fără clasă a IX-a primește câmpul `faraInscrieri` (textul notei): dispare din homepage, comparator și admitere, rămâne doar ca notă pe pagina Ofertă, iar numărul de profiluri afișat pe site se recalculează singur
- Testimonialele de pe homepage și graficul absolvenților (`lib/data.ts`) — **fictive, ascunse** până când `CONTINUT_VERIFICAT` din același fișier e trecut pe `true` după înlocuirea lor cu date reale. La fel articolele-exemplu de blog.
- Oferta propusă pentru clasa a IX-a de anul viitor (`OFERTA_PROPUSA` în `lib/data.ts`), afișată pe pagina Admitere cu mențiunea că e o propunere. După aprobarea planului de școlarizare se corectează lista și se pune `aprobata: true`; secțiunea dispare singură la 1 septembrie
- Calendarul admiterii (`CALENDAR_ADMITERE`) și cardurile de pe pagina Examene (`EXAMENE`), în `lib/data.ts`; se actualizează în fiecare toamnă, după publicarea ordinelor
- Anunțurile din cod (`NOUTATI`): `puncte` afișează detaliile ca listă, `sursa` apare dedesubt; primele patru se văd întregi, restul la clic
- Evenimentele din calendar (`EVENIMENTE_STATICE`): `endDate` pentru vacanțe și perioade; aceeași opțiune există în panou („Ultima zi”)
- Etapele trecute de pe paginile Admitere și Examene se marchează singure „încheiat” (câmpul `pana`), iar prima pagină arată doar ce urmează
- Informațiile din portaluri (Elevi, Părinți, etc.)
- Datele de contact (telefon, adresă, email) (`lib/constants.ts`)
- Programul orelor pentru gimnaziu și liceu — ora de început, durata orei și a pauzei (`PROGRAM_ORE` în `lib/constants.ts`); tabelul de pe paginile Elevi/Părinți și răspunsul din FAQ se generează automat
- Paginile legale (GDPR, Cookies, Accesibilitate)
- Structura paginilor, design, logo
- Culorile site-ului — toate într-un singur fișier, `lib/paleta.ts` (coduri hex, cu un comentariu pentru fiecare). Tailwind le transformă în clase (`bg-accent`, `text-ink`...), deci o culoare schimbată acolo se schimbă peste tot. Pentru text, verifică contrastul (minim 4,5:1 față de fundal)

Pentru a modifica acestea, trebuie editat codul și dat `git push`.

Afirmațiile de pe site care așteaptă confirmarea pe sursa oficială (politica GDPR, declarația de accesibilitate, calendarele 2027, panoul `/studio`) sunt listate, cu locul de verificare, în [`docs/de-verificat.md`](docs/de-verificat.md).

---

## Conformitate legală

### GDPR (Regulamentul UE 2016/679)
- Pagină dedicată `/gdpr` cu: operator de date, DPO, scopuri prelucrare, temei legal, drepturi persoane vizate, protecția minorilor, transfer date
- Banner de cookies la prima vizită cu Accept/Refuză
- Pagină `/cookies` cu detalii despre fiecare tip de cookie
- Honeypot anti-spam pe formularul de contact (fără CAPTCHA intruziv)

### Accesibilitate (OUG 112/2018, aprobată prin Legea 90/2019; Directiva UE 2016/2102)
- Declarație de accesibilitate la `/accesibilitate`
- Skip-to-content, navigare cu tastatura, focus vizibil
- Atribute aria, structură semantică HTML
- Suport `prefers-reduced-motion`
- Contrast verificat, text redimensionabil

### Transparență instituțională (Legea 544/2001, ARACIP)
- Pagina `/transparenta` cu 18 categorii de documente
- Upload PDF prin CMS cu categorii ARACIP
- Link descărcare directă

---

## SEO și partajare socială

Site-ul include (generate automat, nu necesită întreținere):
- **Favicon** (`icon.svg`) — logo LTT în tab-ul browserului
- **robots.txt** — permite indexarea, blochează `/studio`
- **sitemap.xml** — toate paginile listate pentru Google
- **OpenGraph image** — imagine cu logo + „N profiluri de liceu · județul Gorj · din 1982” (N se calculează din date) care apare când cineva dă share pe WhatsApp/Facebook
- **Schema.org "School"** — Google înțelege structurat că e o școală (adresă, telefon, coordonate GPS, an înființare)
- **theme-color** — bara browserului mobil ia culoarea brandului

## Homepage citește din CMS

Homepage-ul afișează automat (revalidare 60s):
- **Ultimele 3 anunțuri** din secțiunea Noutăți a panoului — când secretariatul publică un anunț, apare și pe prima pagină
- **Statisticile** din Setări site (număr elevi, cadre, profiluri, ani) — actualizate anual din panou



1. Cont pe [formspree.io](https://formspree.io) → formular nou → copiază Form ID (ex. `xpzvqkld`)
2. În Vercel → Settings → Environment Variables adaugă `NEXT_PUBLIC_FORMSPREE_ID` cu acel cod
3. Redeploy — mesajele ajung pe emailul configurat în Formspree

Până atunci formularul nu pierde mesaje: deschide aplicația de email a vizitatorului, cu mesajul completat, către adresa secretariatului.

---

## Imagini

**Prin CMS (recomandat pentru galerie):** Studio → Galerie foto → Upload → Publish. Ajung pe CDN Sanity automat.

**Prin cod (profiluri și galerie):** cât timp o imagine din `public/imagini/` are `"status": "placeholder"` în `MANIFEST.json`, site-ul arată în locul ei un desen colorat. Pui fotografia cu același nume, în același folder, schimbi starea în `"real"`, apoi `git push`: poza apare singură în Galerie și în Ofertă.

**Culori:** vii pe paginile pentru elevi, sobre pe cele oficiale. Fiecare profil și fiecare categorie de anunțuri are culoarea ei, în `lib/paleta.ts`. Pe suprafețele colorate textul e mereu bleumarin (`night`), nu alb.

---

## Conectarea domeniului liceulturceni.ro

Adresa site-ului e definită într-un singur loc (`SITE_URL` din `lib/constants.ts`) si
alimenteaza sitemap-ul, robots.txt, breadcrumbs, OpenGraph si Schema.org. Toate trebuie
sa indice acelasi domeniu, altfel Google si retelele sociale primesc semnale
contradictorii, iar imaginea de partajare apare rupta.

La mutarea pe domeniul propriu **nu se modifica niciun fisier**:

1. Vercel → Settings → Domains → adauga `liceulturceni.ro` si `www.liceulturceni.ro`
2. Vercel → Settings → Environment Variables → adauga:
   `NEXT_PUBLIC_SITE_URL` = `https://www.liceulturceni.ro`
3. Redeploy

**Indexarea în Google e legată de aceeași variabilă.** Cât timp `NEXT_PUBLIC_SITE_URL`
nu e setată, site-ul (copia de lucru de pe vercel.app, cu conținut demonstrativ)
trimite `noindex` și `robots.txt` blochează totul, ca să nu apară în căutări sub
numele liceului. Setarea variabilei la lansare face site-ul indexabil automat.

## Deploy și actualizare

**Conținut (noutăți, PDF-uri, poze, FAQ):** Secretariatul publică din `/studio` → apare pe site în 60 secunde. Fără git, fără redeploy.

**Cod (structură, design, componente):**
```bash
git add .
git commit -m "descriere"
git push
```
Vercel redeploy automat în 1-2 minute.

---

## Funcționalități

**21 pagini publice** cu navigare pe publicuri (Elevi, Părinți, Viitori elevi, Profesori) + 3 pagini legale (GDPR, Cookies, Accesibilitate)

**CMS:** Sanity Studio integrat — secretariatul gestionează conținut din browser

**Interactivitate:** mod întunecat (numai la cerere, din buton; site-ul pornește mereu luminos), homepage cu ilustrații colorate, calendar interactiv, comparator de profiluri, FAQ cu accordion și filtrare, buton scroll-to-top, breadcrumbs cu schema.org SEO, Google Maps pe pagina de contact

**Comunicare:** Formular de contact (Formspree), buton floating Telefon + Email + FAQ, linkuri instituționale (ISJ Gorj, Ministerul Educației și Cercetării, ARACIP, PlusEdu)

**Conformitate:** GDPR cu aviz de informare, banner cookies, declarație de accesibilitate (OUG 112/2018), documente ARACIP cu 19 categorii, transparență Legea 544/2001

**Tehnic:** Responsive, print CSS, accesibilitate (skip-to-content, aria, focus-visible), SEO (metadata pe fiecare pagină), revalidare CMS 60 secunde, fallback la date statice

**Backup:** Cod pe GitHub, conținut pe Sanity (cloud, cu version history), deploy-uri pe Vercel (reversibile)

---

## Tehnologii

- **Next.js 16** + React 19 + TypeScript
- **Tailwind CSS** — stilizare
- **Sanity v6** — CMS headless
- **Formspree** — formular contact
- **Vercel** — hosting gratuit
- **Bricolage Grotesque + DM Sans** — fonturi

---

## Date reale verificate

- **Înființat:** 1 septembrie 1982
- **Elevi:** 1604 | **Cadre didactice:** 155
- **Director:** Prof. Manolache Mihai
- **Directori adjuncți:** Prof. Bîcleșeanu Marin, Prof. înv. primar Bivolaru Elena-Cristina
- **Adresa:** Str. Culturii nr. 1, Turceni 217530, Gorj (`ADRESA` în `lib/constants.ts`)
- **Telefon:** 0253-335012 | **Email:** licturceni@yahoo.com
- **Evaluare Națională 2026:** media 6,28 (plusedu.ro, 46 de absolvenți; 2025: 7,20)
- **Rezultate BAC:** consultați [plusedu.ro](https://www.plusedu.ro/i/liceul-tehnologic-turceni), fostul BacPlus
- **Conducere:** vezi `lib/constants.ts` (sursă unică, se propagă în Despre/Profesori/Contact)
- **Modernizare 2025:** dotare PNRR — mobilier, laptopuri, table interactive, echipamente digitale (2.163.924 lei)

---

## Ghid pentru secretariat

Fișierul `GHID_UTILIZARE.md` conține instrucțiuni complete:
- Cum postezi anunțuri, urci PDF-uri, adaugi evenimente
- Cum gestionezi galeria, profesorii, FAQ
- Categoriile de documente ARACIP
- Cum actualizezi datele anuale
- Greșeli frecvente de evitat
- Întrebări tehnice frecvente
- Calendar de activități (zilnic/săptămânal/lunar/anual)
- Informații despre paginile legale (GDPR, Cookies, Accesibilitate)

Poate fi printat și lăsat la secretariat.
