"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { DarkModeToggle } from "@/components/ui/Widgets";
import { NAV_ITEMS, CONTACT } from "@/lib/constants";

export function Header({ admitere }: { admitere: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // La schimbarea paginii, meniul mobil se închide (în timpul randării, nu într-un efect)
  const [meniuPentru, setMeniuPentru] = useState(pathname);
  if (meniuPentru !== pathname) { setMeniuPentru(pathname); setMenuOpen(false); }

  useEffect(() => {
    if (!menuOpen) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [menuOpen]);

  const activ = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-paper border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[75px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 flex-shrink-0 text-ink">
          <Logo white={false} className="w-[86px] sm:w-[96px] dark:hidden" />
          <Logo white className="w-[86px] sm:w-[96px] hidden dark:block" />
          <span className="hidden sm:block xl:hidden 2xl:block font-heading text-[18px] leading-[1.05]">Liceul Tehnologic<br />Turceni</span>
        </Link>
        {/* Desktop */}
        <nav aria-label="Meniul principal" className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.filter(i => i.href !== "/").map(item => (
            <Link key={item.href} href={item.href} aria-current={activ(item.href) ? "page" : undefined}
              className={`inline-flex items-center min-h-11 rounded-full font-body font-bold text-[16px] whitespace-nowrap px-3.5 transition-colors ${activ(item.href) ? "bg-galben text-night" : "text-ink hover:bg-paper-2"}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden xl:flex items-center gap-3">
          <DarkModeToggle />
          <Link href="/admitere" className="inline-flex items-center min-h-11 rounded-full whitespace-nowrap font-body font-bold text-[16px] text-night bg-accent px-6 hover:bg-accent-hover transition-colors">Admitere {admitere}</Link>
        </div>
        {/* Mobil */}
        <div className="xl:hidden flex items-center gap-1.5">
          <Link href="/admitere" className="inline-flex items-center min-h-11 rounded-full whitespace-nowrap font-body font-bold text-[15px] text-night bg-accent px-4">Admitere {admitere}</Link>
          <button className="w-11 h-11 grid place-content-center gap-[5px]" onClick={() => setMenuOpen(!menuOpen)} aria-label="Meniu" aria-expanded={menuOpen}>
            <span className={`w-6 h-[3px] rounded-full bg-ink transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-6 h-[3px] rounded-full bg-ink transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-[3px] rounded-full bg-ink transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>
      {/* Meniul mobil: `invisible` scoate linkurile din ordinea de Tab când e închis */}
      <div className={`xl:hidden absolute top-full inset-x-0 bg-paper transition-[max-height,visibility] duration-300 overflow-y-auto ${menuOpen ? "max-h-[calc(100svh-75px)] border-b border-line shadow-xl" : "max-h-0 invisible"}`}>
        <nav aria-label="Meniul principal" className="grid sm:grid-cols-2 gap-x-6 px-6 pt-3">
          {NAV_ITEMS.map(item => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} aria-current={activ(item.href) ? "page" : undefined}
              className={`font-heading text-[1.4rem] py-2.5 px-3 rounded-xl ${activ(item.href) ? "bg-galben text-night" : "text-ink"}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-4 px-6 pt-3 pb-6">
          <a href={`tel:+4${CONTACT.telefon.replace(/\D/g, "")}`} className="inline-flex items-center min-h-11 rounded-full bg-paper-2 px-5 font-body font-bold text-[16px] text-ink">Sună: {CONTACT.telefon}</a>
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
}
