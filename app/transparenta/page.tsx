import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/lib/constants";
import { SectionHeader, AnimatedSection } from "@/components/ui/SectionHeader";
import { fetchDocumente } from "@/lib/fetcher";
import { PaginaAntet } from "@/components/ui/PaginaAntet";

export const metadata: Metadata = { title: "Transparență instituțională", description: "Documente oficiale LTT." };
export const revalidate = 60;

export default async function TransparentaPage() {
  const documente = await fetchDocumente();
  const lipsesc = documente.some((d: any) => !d.fileUrl && !d.extern);

  return (
    <div className="pt-[75px]">
      <Breadcrumbs items={[{ label: "Transparență" }]} />
      <PaginaAntet eticheta="Documente publice" titlu="Transparență instituțională" subtitlu="Regulamente, rapoarte, buget, hotărâri și alte documente de interes public ale liceului." />
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionHeader label="Documente" title="Informații publice" subtitle={lipsesc ? "Documentele marcate „În curând” nu sunt încă publicate aici. Până atunci, le puteți solicita liceului, ca mai jos." : "Conform Legii 544/2001."} />
          </AnimatedSection>
          <AnimatedSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 border-t border-line">
              {documente.map((doc: any) => {
                const cls = "font-body text-[16px] text-ink py-4 border-b border-line flex items-center gap-4";
                const url = doc.fileUrl ?? doc.extern?.url;
                const stare = doc.fileUrl ? "PDF ↓" : doc.extern ? `${doc.extern.unde} ${url.startsWith("/") ? "→" : "↗"}` : "În curând";
                const inner = <><span className="flex-1">{doc.title}</span><span className={`ltt-kicker text-right ${url ? "ltt-accent" : "text-ink-soft"}`}>{stare}</span></>;
                if (url?.startsWith("/")) return <Link key={doc._id} href={url} className={`${cls} hover:underline underline-offset-4`}>{inner}</Link>;
                return url
                  ? <a key={doc._id} href={url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:underline underline-offset-4`}>{inner}</a>
                  : <div key={doc._id} className={cls}>{inner}</div>;
              })}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div id="solicitare" className="scroll-mt-28 mt-14 p-8 rounded-3xl bg-paper-2 max-w-3xl">
              <h3 className="font-heading text-2xl text-ink mb-3">Solicitare informații publice</h3>
              <p className="font-body text-[16px] text-ink-soft leading-relaxed">
                Conform Legii 544/2001, puteți solicita informații la adresa: {CONTACT.adresa} sau pe email la{" "}
                <a href="mailto:licturceni@yahoo.com" className="font-semibold ltt-accent underline underline-offset-2 hover:decoration-2">licturceni@yahoo.com</a>. Răspunsul se dă în 10 zile sau, când solicitarea este complexă, în cel mult 30 de zile de la înregistrare; în acest caz vă înștiințăm în primele 10 zile.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
