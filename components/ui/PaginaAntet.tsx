import { Kicker } from "./Buton";
import { Breadcrumbs } from "./Breadcrumbs";

const FUNDAL = { sobru: "ltt-nuanta text-ink", galben: "bg-galben text-night", turcoaz: "bg-turcoaz text-night", portocaliu: "bg-portocaliu text-night", albastru: "bg-albastru text-night", verde: "bg-verde text-night", roz: "bg-roz text-night" } as const;

/** Antetul paginilor interioare. Paginile pentru elevi primesc o `culoare` și un desen;
    cele oficiale (examene, transparență, GDPR...) rămân „sobre”. */
export function PaginaAntet({ traseu, titlu, subtitlu, eticheta, culoare = "sobru", desen, children }: {
  /** numele paginii în „Acasă › …”; lipsește pe paginile-portal */
  traseu?: string; titlu: React.ReactNode; subtitlu?: React.ReactNode; eticheta?: string; culoare?: keyof typeof FUNDAL;
  desen?: React.ReactNode; children?: React.ReactNode;
}) {
  const viu = culoare !== "sobru";
  return (
    <section className={`px-6 ${traseu ? "pt-2 pb-12 md:pb-16" : "py-12 md:py-16"} ${FUNDAL[culoare]} ${viu ? "ltt-plin" : "border-b border-line"}`}>
      {traseu && <div className="max-w-6xl mx-auto mb-7 md:mb-9"><Breadcrumbs pagina={traseu} /></div>}
      <div className={`max-w-6xl mx-auto ${desen ? "grid md:grid-cols-[1.4fr_1fr] gap-8 items-center" : ""}`}>
        <div>
          {eticheta && (viu
            ? <div className="ltt-kicker">{eticheta}</div>
            : <Kicker className="text-ink-soft">{eticheta}</Kicker>)}
          <h1 className="font-heading text-[2.6rem] sm:text-6xl md:text-[4.2rem] leading-[1.02] mt-3 max-w-4xl text-balance">{titlu}</h1>
          {subtitlu && <p className={`font-body text-[18px] leading-[1.65] max-w-2xl mt-5 ${viu ? "text-night" : "text-ink-soft"}`}>{subtitlu}</p>}
          {children && <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-7">{children}</div>}
        </div>
        {desen && <div className="hidden md:block justify-self-center w-full max-w-[300px]">{desen}</div>}
      </div>
    </section>
  );
}
