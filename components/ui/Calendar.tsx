"use client";
import { useState } from "react";

const MONTHS = ["Ianuarie","Februarie","Martie","Aprilie","Mai","Iunie","Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie"];
const DAYS = ["Lu","Ma","Mi","Jo","Vi","Sâ","Du"];

export interface CalEvent { _id?: string; date: string; title: string; type: string; description?: string | null; }

const typeColor: Record<string, string> = { examen: "bg-red-500", eveniment: "bg-blue-500", vacanta: "bg-green-500", competitie: "bg-purple-500", administrativ: "bg-amber-500" };

export function InteractiveCalendar({ events }: { events: CalEvent[] }) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [sel, setSel] = useState<string | null>(null);

  // Navigare peste granițele anului
  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); setSel(null); };
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); setSel(null); };

  const days = new Date(year, month + 1, 0).getDate();
  const first = (new Date(year, month, 1).getDay() + 6) % 7;
  const pad = (n: number) => String(n).padStart(2, "0");
  const dateStr = (d: number) => `${year}-${pad(month + 1)}-${pad(d)}`;
  const eventsFor = (d: number) => events.filter(e => e.date === dateStr(d));
  const monthEvents = events.filter(e => e.date.startsWith(`${year}-${pad(month + 1)}`));
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 bg-paper rounded-2xl border border-line p-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={prev} className="w-10 h-10 rounded-full border border-line hover:bg-paper-2 flex items-center justify-center font-body" aria-label="Luna anterioară">←</button>
          <h2 className="font-heading text-xl font-bold text-ink">{MONTHS[month]} {year}</h2>
          <button onClick={next} className="w-10 h-10 rounded-full border border-line hover:bg-paper-2 flex items-center justify-center font-body" aria-label="Luna următoare">→</button>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map(d => <div key={d} className="text-center font-body text-[14px] font-semibold text-ink-soft py-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1" role="group" aria-label={`Zilele lunii ${MONTHS[month].toLowerCase()} ${year}`}>
          {Array.from({ length: first }).map((_, i) => <div key={`e${i}`} className="h-12" />)}
          {Array.from({ length: days }).map((_, i) => {
            const d = i + 1; const ds = dateStr(d); const ev = eventsFor(d);
            const isSel = sel === ds; const has = ev.length > 0; const isToday = ds === todayStr;
            return (
              <button key={d} onClick={() => setSel(isSel ? null : ds)} aria-pressed={isSel}
                aria-label={`${d} ${MONTHS[month].toLowerCase()}${has ? `, ${ev.length} ${ev.length === 1 ? "eveniment" : "evenimente"}` : ""}`}
                className={`h-12 rounded-2xl font-body text-[16px] relative transition-all focus-visible:ring-2 focus-visible:ring-ink ${
                  isSel ? "bg-ink text-paper font-bold" : has ? "bg-accent-2/15 text-ink font-semibold" : "text-ink-soft hover:bg-paper-2"
                } ${isToday && !isSel ? "ring-2 ring-accent-2/70" : ""}`}>
                {d}
                {has && !isSel && <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {ev.slice(0, 2).map((e, j) => <div key={j} className={`w-1 h-1 rounded-full ${typeColor[e.type] || "bg-gray-400"}`} />)}
                </div>}
              </button>
            );
          })}
        </div>
      </div>
      <div className="lg:col-span-2 bg-paper rounded-2xl border border-line p-6">
        <h2 className="font-heading text-lg font-bold text-ink mb-4">
          {sel ? `${parseInt(sel.split("-")[2])} ${MONTHS[month].toLowerCase()}` : `${MONTHS[month]} — evenimente`}
        </h2>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {(sel ? events.filter(e => e.date === sel) : monthEvents).map((e, i) => (
            <div key={e._id || i} className="p-3 rounded-2xl bg-paper-2 flex gap-3 items-start cursor-pointer" onClick={() => setSel(e.date)}>
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${typeColor[e.type] || "bg-gray-400"}`} />
              <div>
                <div className="font-body text-[14px] text-ink-soft">{parseInt(e.date.split("-")[2])} {MONTHS[parseInt(e.date.split("-")[1]) - 1].toLowerCase()}</div>
                <div className="font-body text-[16px] font-semibold text-ink">{e.title}</div>
                {e.description && <div className="font-body text-[14px] text-ink-soft mt-1">{e.description}</div>}
              </div>
            </div>
          ))}
          {(sel ? events.filter(e => e.date === sel) : monthEvents).length === 0 && (
            <p className="font-body text-[16px] text-ink-soft py-4 text-center">Niciun eveniment în {sel ? "această zi" : "această lună"}.</p>
          )}
        </div>
        <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-3">
          {Object.entries({ examen: "Examene", eveniment: "Evenimente", vacanta: "Vacanțe", competitie: "Competiții", administrativ: "Administrativ" }).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5 font-body text-[14px] text-ink-soft">
              <div className={`w-2 h-2 rounded-full ${typeColor[k]}`} />{v}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
