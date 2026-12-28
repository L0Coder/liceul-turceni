import { anAdmitere } from "@/lib/constants";
import { inOfertaUrmatoare } from "@/lib/data";

/** Avertisment pe profilurile care funcționează acum, dar nu apar în oferta propusă pentru admiterea următoare. */
export function NotaOferta({ slug, className = "" }: { slug: string; className?: string }) {
  if (inOfertaUrmatoare(slug)) return null;
  const an = anAdmitere();
  return <span className={`inline-block rounded-lg bg-night text-white font-body font-bold text-[14px] leading-snug px-2.5 py-1 ${className}`}>Nu e în oferta propusă pentru {an}–{an + 1}</span>;
}
