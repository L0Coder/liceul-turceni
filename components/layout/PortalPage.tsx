import Link from "next/link";
import { SectionHeader, AnimatedSection } from "@/components/ui/SectionHeader";
import { PaginaAntet } from "@/components/ui/PaginaAntet";

interface PortalItem { icon?: string; label: string; href: string; desc: string; external?: boolean; }
interface PortalSection { title: string; items: PortalItem[]; }
interface Props { title: string; subtitle: string; sections: PortalSection[]; culoare?: React.ComponentProps<typeof PaginaAntet>["culoare"]; desen?: React.ReactNode; children?: React.ReactNode; }

/** Pagină-portal (elevi, părinți, profesori): secțiuni de linkuri, ca un cuprins. */
export function PortalPage({ title, subtitle, sections, culoare, desen, children }: Props) {
  return (
    <div className="pt-[75px]">
      <PaginaAntet culoare={culoare} desen={desen} titlu={title} subtitlu={subtitle} />
      {sections.map((section, si) => (
        <section key={section.title} className={`py-12 md:py-14 px-6 ${si % 2 === 0 ? "" : "ltt-nuanta"}`}>
          <div className="max-w-6xl mx-auto">
            <AnimatedSection><SectionHeader title={section.title} /></AnimatedSection>
            <AnimatedSection>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.items.map((item) => {
                  const inner = (
                    <>
                      <span>
                        <span className="block font-heading text-xl text-ink group-hover:underline decoration-2 underline-offset-4">{item.label}</span>
                        <span className="block font-body text-[16px] text-ink-soft mt-0.5">{item.desc}</span>
                      </span>
                      <span aria-hidden="true" className="shrink-0 w-10 h-10 rounded-full bg-galben text-night grid place-items-center font-bold">{item.external ? "↗" : "→"}</span>
                    </>
                  );
                  const cls = `group flex justify-between items-center gap-6 h-full rounded-3xl px-6 py-5 hover:-translate-y-0.5 transition-transform ${si % 2 === 0 ? "bg-paper-2" : "bg-paper"}`;
                  return (
                    <li key={item.label}>
                      {item.external
                        ? <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                        : <Link href={item.href} className={cls}>{inner}</Link>}
                    </li>
                  );
                })}
              </ul>
            </AnimatedSection>
          </div>
        </section>
      ))}
      {children}
    </div>
  );
}
