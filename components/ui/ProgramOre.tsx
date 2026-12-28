import { PROGRAM_ORE, graficOre } from "@/lib/constants";

/** Programul orelor pentru gimnaziu și liceu — generat din PROGRAM_ORE (lib/constants.ts). */
export function ProgramOre() {
  const ore = graficOre();
  return (
    <section className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl text-ink mb-3">Programul orelor</h2>
        <p className="font-body text-[16px] text-ink-soft leading-relaxed mb-6">
          Gimnaziu și liceu de zi, numai dimineața. Orele durează {PROGRAM_ORE.durata} de minute, cu pauze de {PROGRAM_ORE.pauza} minute între ele.
          Majoritatea claselor au 6 sau 7 ore pe zi, mai rar 5.
        </p>
        <div className="bg-paper-2 rounded-2xl border border-line overflow-hidden">
          <table className="w-full font-body text-[16px]">
            <caption className="sr-only">Intervalul fiecărei ore de curs</caption>
            <thead>
              <tr className="bg-paper text-left">
                <th scope="col" className="px-5 py-3 font-semibold text-ink">Ora</th>
                <th scope="col" className="px-5 py-3 font-semibold text-ink">Interval</th>
              </tr>
            </thead>
            <tbody>
              {ore.map((o) => (
                <tr key={o.nr} className="border-t border-line">
                  <th scope="row" className="px-5 py-2.5 text-left font-semibold text-ink">{o.nr}</th>
                  <td className="px-5 py-2.5 text-ink-soft tabular-nums">{o.de} – {o.pana}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="font-body text-[16px] text-ink-soft mt-4">
          Ultima oră se termină la {ore[4].pana} (5 ore), {ore[5].pana} (6 ore) sau {ore[6].pana} (7 ore).
        </p>
      </div>
    </section>
  );
}
