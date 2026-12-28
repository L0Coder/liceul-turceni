"use client";
import { useEffect } from "react";

/** Pentru paginile cu texte pliate (<details>): un link direct (/noutati#burse…) deschide textul,
    iar la tipărire se deschid toate. Fără JavaScript, textele se deschid în continuare la clic. */
export function Pliate() {
  useEffect(() => {
    const dinLink = () => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); }
    };
    let pentruTipar: HTMLDetailsElement[] = [];
    const inainte = () => { pentruTipar = Array.from(document.querySelectorAll<HTMLDetailsElement>("main details:not([open])")); pentruTipar.forEach(d => { d.open = true; }); };
    const dupa = () => { pentruTipar.forEach(d => { d.open = false; }); pentruTipar = []; };
    dinLink();
    window.addEventListener("hashchange", dinLink);
    window.addEventListener("beforeprint", inainte);
    window.addEventListener("afterprint", dupa);
    return () => { window.removeEventListener("hashchange", dinLink); window.removeEventListener("beforeprint", inainte); window.removeEventListener("afterprint", dupa); };
  }, []);
  return null;
}
