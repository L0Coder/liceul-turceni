"use client";
import { useEffect } from "react";

/** Un link direct (/noutati#burse…) către un anunț pliat îl și deschide. */
export function DeschideAnunt() {
  useEffect(() => {
    const deschide = () => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); }
    };
    deschide();
    window.addEventListener("hashchange", deschide);
    return () => window.removeEventListener("hashchange", deschide);
  }, []);
  return null;
}
