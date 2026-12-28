import Link from "next/link";

/* Butoanele site-ului: `ButonPlin` pentru acțiunea principală și `LinkSubliniat` pentru cea secundară.
   Pe suprafețe colorate se folosește ton="night". */

const TON = {
  accent: "bg-accent text-night hover:bg-accent-hover",
  night: "bg-night text-white hover:bg-white hover:text-night",
  galben: "bg-galben text-night hover:bg-white",
} as const;

export function ButonPlin({ href, children, ton = "accent", onClick, type }: {
  href?: string; children: React.ReactNode; ton?: keyof typeof TON; onClick?: () => void; type?: "submit" | "button";
}) {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-body font-bold text-[16px] leading-tight transition-colors ${TON[ton]}`;
  const inner = <>{children}<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></>;
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type={type ?? "button"} onClick={onClick} className={cls}>{inner}</button>;
}

/** `pe`: suprafața pe care stă linkul (pagina obișnuită, o culoare plină sau fundal bleumarin). */
export function LinkSubliniat({ href, children, pe = "pagina" }: {
  href: string; children: React.ReactNode; pe?: "pagina" | "culoare" | "night";
}) {
  const culoare = { pagina: "text-ink decoration-accent", culoare: "text-night decoration-night/50", night: "text-white decoration-galben" }[pe];
  return (
    <Link href={href} className={`inline-block font-body font-bold text-[16px] py-2.5 underline decoration-[3px] underline-offset-[6px] hover:decoration-[5px] ${culoare}`}>{children}</Link>
  );
}

export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`ltt-kicker flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className="w-6 h-1.5 rounded-full bg-accent" />{children}
    </div>
  );
}
