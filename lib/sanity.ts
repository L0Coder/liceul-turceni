import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityConfig } from "@/sanity/env";

// ═══ HELPER: verifică dacă Sanity e configurat ═══
export function isSanityConfigured() {
  return sanityConfig.projectId !== "not-configured" && sanityConfig.projectId.length > 3;
}

// ═══ CLIENT (lazy — nu crapă dacă nu e configurat) ═══
function getClient() {
  if (!isSanityConfigured()) return null;
  return createClient({
    projectId: sanityConfig.projectId,
    dataset: sanityConfig.dataset,
    apiVersion: sanityConfig.apiVersion,
    useCdn: sanityConfig.useCdn,
  });
}

// ═══ IMAGE URL BUILDER ═══
export function urlFor(source: any) {
  const c = getClient();
  if (!c) return null;
  return createImageUrlBuilder(c).image(source);
}

// Poză din CMS la lățimea la care e afișată (și dublu, pentru ecrane retina): CDN-ul Sanity o
// micșorează, fără s-o mărească, și alege formatul (WebP...). Altfel se trimite fișierul încărcat,
// adesea o poză de telefon de câțiva MB. Pozele locale (/imagini/...) rămân neschimbate.
export function imagineCms(url: string, latime: number): { src: string; srcSet?: string } {
  const b = url.startsWith("https://cdn.sanity.io/images/") ? urlFor(url) : null;
  if (!b) return { src: url };
  const la = (w: number) => b.width(w).fit("max").auto("format").url();
  return { src: la(latime), srcSet: `${la(latime)} 1x, ${la(latime * 2)} 2x` };
}

// ═══ QUERIES ═══
// Toate funcțiile aruncă eroare dacă Sanity nu e configurat.
// fetcher.ts prinde eroarea și folosește date statice.

function query(groq: string, params?: Record<string, any>) {
  const c = getClient();
  if (!c) throw new Error("Sanity not configured");
  return c.fetch(groq, params);
}

export async function getNoutati(limit = 20) {
  return query(
    `*[_type == "noutate" && archived != true] | order(date desc) [0...$limit] {
      _id, title, "slug": slug.current, category, date, excerpt, content,
      "imageUrl": image.asset->url
    }`, { limit }
  );
}

export async function getDocumente() {
  return query(
    `*[_type == "documentOficial"] | order(date desc) {
      _id, title, category, date, description, "fileUrl": fisier.asset->url
    }`
  );
}

export async function getEvenimente() {
  return query(
    `*[_type == "eveniment"] | order(date asc) {
      _id, title, date, endDate, type, description
    }`
  );
}

export async function getArticole() {
  return query(
    `*[_type == "articol"] | order(date desc) {
      _id, title, "slug": slug.current, author, authorRole, date,
      category, excerpt, content, "imageUrl": image.asset->url
    }`
  );
}

export async function getGalerie() {
  return query(
    `*[_type == "galerieItem"] | order(category asc, _createdAt desc) {
      _id, title, category, "imageUrl": image.asset->url, date
    }`
  );
}

export async function getProfesori() {
  return query(
    `*[_type == "profesor"] | order(role asc, name asc) {
      _id, name, role, catedra, description, "imageUrl": image.asset->url
    }`
  );
}

export async function getFaq() {
  return query(
    `*[_type == "faqItem"] | order(order asc) {
      _id, question, answer, category
    }`
  );
}

export async function getSettings() {
  return query(
    `*[_type == "siteSettings"][0] {
      eleviCount, cadreCount, profileCount
    }`
  );
}
