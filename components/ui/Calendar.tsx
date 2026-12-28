"use client";
import { useState } from "react";

const MONTHS = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const DAYS = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];

export interface CalEvent { _id?: string; date: string; endDate?: string | null; title: string; type: string; description?: string | null; }

/** Culoarea fiecărui tip, ca fundal; textul de pe ea e mereu bleumarin. */
const TIP: Record<string, { culoare: string; nume: string }> = {
  examen: { culoare: "bg-portocaliu", nume: "Examene" },
  vacanta: { culoare: "bg-verde", nume: "Vacanțe și zile libere" },
  eveniment: { culoare: "bg-albastru", nume: "Evenimente" },
  competitie: { culoare: "bg-violet", nume: "Competiții" },
  administrativ: { culoare: "bg-galben", nume: "Administrativ" },
};
const culoare = (tip: string) => TIP[tip]?.culoare ?? "bg-galben";

const pad = (n: number) => String(n).padStart(2, "0");
const sfarsit = (e: CalEvent) => e.endDate || e.date;
const ziLuna = (iso: string) => `${parseInt(iso.slice(8))} ${MONTHS[parseInt(iso.slice(5, 7)) - 1].toLowerCase()}`;
const interval = (e: CalEvent) => (sfarsit(e) === e.date ? ziLuna(e.date)
  : e.date.slice(0, 7) === sfarsit(e).slice(0, 7) ? `${parseInt(e.date.slice(8))} – ${ziLuna(sfarsit(e))}` : `${ziLuna(e.date)} – ${ziLuna(sfarsit(e))}`);

/** `azi` vine de la server (ora României), ca luna afișată la încărcare să fie aceeași pe server și în browser. */
export function InteractiveCalendar({ events, azi }: { events: CalEvent[]; azi: string }) {
  const [an, setAn] = useState(parseInt(azi.slice(0, 4)));
  const [luna, setLuna] = useState(parseInt(azi.slice(5, 7)) - 1);
  const [ales, setAles] = useState<string | null>(null);

  const muta = (d: number) => {
    const t = new Date(an, luna + d, 1);
    setAn(t.getFullYear()); setLuna(t.getMonth()); setAles(null);
  };

  const zile = new Date(an, luna + 1, 0).getDate();
  const decalaj = (new Date(an, luna, 1).getDay() + 6) % 7;
  const prima = `${an}-${pad(luna + 1)}-01`, ultima = `${an}-${pad(luna + 1)}-${pad(zile)}`;
  const inZiua = (iso: string) => events.filter(e => e.date <= iso && iso <= sfarsit(e));
  const lista = ales ? inZiua(ales) : events.filter(e => e.date <= ultima && sfarsit(e) >= prima);
  const buton = "w-11 h-11 rounded-full border-2 border-chenar text-ink hover:bg-galben hover:text-night hover:border-galben grid place-items-center font-bold transition-colors";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 rounded-3xl ltt-caseta p-4 sm:p-7">
        <div className="flex items-center justify-between mb-5">
          <button onClick={() => muta(-1)} className={buton} aria-label="Luna anterioară">←</button>
          <h2 aria-live="polite" className="font-heading text-2xl text-ink">{MONTHS[luna]} {an}</h2>
          <button onClick={() => muta(1)} className={buton} aria-label="Luna următoare">→</button>
        </div>
        <div aria-hidden="true" className="grid grid-cols-7 gap-1 mb-1">
          {DAYS.map(d => <div key={d} className="text-center font-body text-[14px] font-bold text-ink-soft py-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1" role="group" aria-label={`Zilele lunii ${MONTHS[luna].toLowerCase()} ${an}`}>
          {Array.from({ length: decalaj }, (_, i) => <div key={`gol${i}`} />)}
          {Array.from({ length: zile }, (_, i) => {
            const iso = `${an}-${pad(luna + 1)}-${pad(i + 1)}`;
            const ev = inZiua(iso);
            // vacanța colorează ziua numai dacă nu e și altceva în ea
            const principal = ev.find(e => e.type !== "vacanta") ?? ev[0];
            return (
              <button key={iso} onClick={() => setAles(ales === iso ? null : iso)} aria-pressed={ales === iso}
                aria-label={`${ziLuna(iso)}${iso === azi ? ", astăzi" : ""}${ev.length ? `: ${ev.map(e => e.title).join("; ")}` : ""}`}
                className={`h-12 rounded-xl font-body text-[16px] transition-colors ${principal ? `${culoare(principal.type)} text-night font-bold` : "text-ink hover:bg-paper"} ${
                  ales === iso ? "ring-[3px] ring-ink" : iso === azi ? "ring-2 ring-chenar" : ""}`}>
                {i + 1}
              </button>
            );
          })}
        </div>
        <ul aria-label="Legenda" className="flex flex-wrap gap-x-5 gap-y-2 mt-6">
          {Object.entries(TIP).map(([k, t]) => (
            <li key={k} className="flex items-center gap-2 font-body text-[15px] text-ink-soft"><span aria-hidden="true" className={`w-3.5 h-3.5 rounded ${t.culoare}`} />{t.nume}</li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-2 rounded-3xl ltt-caseta p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-heading text-2xl text-ink">{ales ? ziLuna(ales) : `În ${MONTHS[luna].toLowerCase()}`}</h2>
          {ales && <button onClick={() => setAles(null)} className="min-h-11 font-body font-bold text-[15px] text-ink underline underline-offset-4">Toată luna</button>}
        </div>
        <ul className="grid gap-3">
          {lista.map(e => (
            <li key={e._id || e.date + e.title} className="flex gap-3.5 rounded-2xl bg-paper p-4">
              <span aria-hidden="true" className={`w-1.5 rounded-full shrink-0 ${culoare(e.type)}`} />
              <div>
                <div className="font-body text-[15px] font-bold text-ink-soft">{interval(e)}</div>
                <div className="font-body text-[17px] font-bold leading-snug text-ink">{e.title}</div>
                {e.description && <div className="font-body text-[15px] leading-snug text-ink-soft mt-1">{e.description}</div>}
              </div>
            </li>
          ))}
        </ul>
        {lista.length === 0 && <p className="font-body text-[16px] text-ink-soft py-2">Niciun eveniment în {ales ? "această zi" : "această lună"}.</p>}
      </div>
    </div>
  );
}
