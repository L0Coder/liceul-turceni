/**
 * Fetcher cu fallback — încearcă Sanity, dacă nu e configurat sau e gol, folosește datele statice.
 * Astfel site-ul funcționează mereu, cu sau fără CMS.
 */
import {
  getNoutati, getDocumente, getEvenimente, getArticole,
  getGalerie, getProfesori, getFaq, getSettings, isSanityConfigured,
} from "./sanity";
import { aniDeActivitate, anScolarCurent } from "./constants";
import { NOUTATI, TESTIMONIALE, EXAMENE, ADMITERE, TRANSPARENTA, TRANSPARENTA_EXTERN, GALERIE_CATEGORII, PROFILE, PROFILE_ADMITERE, EVENIMENTE_STATICE, CONTINUT_VERIFICAT } from "./data";
import { FAQ_DATA, BLOG_POSTS } from "./data-extra";

// Wrapper sigur — nu crapă dacă Sanity nu e configurat.
// Tipul e dictat de `fallback` (care are shape-ul corect), nu de fetcher (care e any din GROQ).
async function safeFetch<T>(fetcher: () => Promise<unknown>, fallback: T): Promise<T> {
  if (!isSanityConfigured()) return fallback;
  try {
    const result = await fetcher();
    if (!result || (Array.isArray(result) && result.length === 0)) return fallback;
    return result as T;
  } catch (err) {
    console.warn("[CMS] Fallback la date statice:", err);
    return fallback;
  }
}

// ═══ FORMATARE DATE ═══
// Sanity livrează date ISO (2026-03-15). Datele statice sunt deja în română.
// Convertim ISO → "15 Martie 2026" pentru afișare consistentă.
// În română lunile se scriu cu literă mică: „7 septembrie 2026”.
const LUNI_RO = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
  "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];

export function formatDateRO(date: string | null | undefined): string {
  if (!date) return "";
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!isoMatch) return date; // deja în format românesc (date statice)
  const [, y, m, d] = isoMatch;
  return `${parseInt(d)} ${LUNI_RO[parseInt(m) - 1]} ${y}`;
}

// Aplică formatarea pe câmpul `date` al fiecărui element dintr-o listă
function withRoDates<T extends { date?: string | null }>(items: T[]): T[] {
  return items.map(item => ({ ...item, date: formatDateRO(item.date) } as T));
}

// ═══ FUNCȚII PUBLICE — importate de pagini ═══

export async function fetchNoutati() {
  const staticData = NOUTATI.map(n => ({
    _id: n.slug, title: n.title, slug: n.slug, category: n.category,
    date: n.date, excerpt: n.excerpt, content: n.content,
    imageUrl: n.image ? `/imagini/${n.image}` : null, puncte: n.puncte, sursa: n.sursa,
  }));
  const result = await safeFetch(getNoutati, staticData);
  return withRoDates(result);
}

export async function fetchDocumente() {
  const staticData = TRANSPARENTA.map((t, i) => ({
    _id: `doc-${i}`, title: t, category: "altele", date: null, description: null, fileUrl: null as string | null, extern: TRANSPARENTA_EXTERN[t],
  }));
  const result = await safeFetch(getDocumente, staticData);
  return withRoDates(result);
}

export async function fetchEvenimente() {
  // NU formatăm data aici — calendarul filtrează după ISO (2026-03-18)
  // și afișează formatul românesc intern.
  return safeFetch(getEvenimente, EVENIMENTE_STATICE);
}

export async function fetchArticole() {
  // Articolele-exemplu (fictive) apar doar dacă școala le-a validat — vezi CONTINUT_VERIFICAT.
  const staticData = (CONTINUT_VERIFICAT.articoleDemo ? BLOG_POSTS : []).map(p => ({
    _id: p.slug, title: p.title, slug: p.slug, author: p.author,
    authorRole: p.authorRole, date: p.date, category: p.category,
    excerpt: p.excerpt, content: p.content,
    imageUrl: p.image ? `/imagini/${p.image}` : null,
  }));
  const result = await safeFetch(getArticole, staticData);
  return withRoDates(result);
}

export async function fetchGalerie(): Promise<Array<{ _id: string; title: string; category: string; imageUrl: string | null; date: string | null }>> {
  return safeFetch(getGalerie, []);
}

export async function fetchProfesori(): Promise<Array<{ _id: string; name: string; role: string; catedra: string | null; description: string | null; imageUrl: string | null }>> {
  return safeFetch(getProfesori, []);
}

export async function fetchFaq() {
  const staticData = FAQ_DATA.map((f, i) => ({
    _id: `faq-${i}`, question: f.question, answer: f.answer, category: f.category,
  }));
  return safeFetch(getFaq, staticData);
}

export async function fetchSettings() {
  const cms = await safeFetch(getSettings, {
    eleviCount: 1604, cadreCount: 155, profileCount: 8,
  });
  // Anii de activitate și anul școlar NU se editează manual: sunt calculate
  // din data curentă, ca să nu rămână în urmă la 1 septembrie.
  // Numărul de profiluri se calculează din profilurile cu admitere (lib/data.ts), nu din CMS:
  // așa nu poate rămâne „8” după ce un profil nu mai are clasă a IX-a.
  return { ...cms, profileCount: PROFILE_ADMITERE.length, aniExcelenta: String(aniDeActivitate()), anScolar: anScolarCurent() };
}

// Re-export date statice care nu sunt în CMS (încă)
export { PROFILE, TESTIMONIALE, EXAMENE, ADMITERE, GALERIE_CATEGORII };
