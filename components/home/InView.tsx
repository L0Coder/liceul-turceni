"use client";
import { useEffect, useRef } from "react";

/** Conținutul (`.ltt-rise`) urcă ușor la loc când intră în ecran.
    E vizibil din HTML; îl ascundem abia după ce rulează JavaScript-ul și numai dacă e sub marginea ecranului.
    Astfel textul nu depinde niciodată de scripturi: rețea slabă, scripturi blocate sau JavaScript oprit. */
export function InView({ children, className = "", threshold = 0.08, style }: {
  children: React.ReactNode; className?: string; threshold?: number; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("ltt-asteapta");
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove("ltt-asteapta"); o.disconnect(); } }, { threshold });
    o.observe(el);
    return () => { o.disconnect(); el.classList.remove("ltt-asteapta"); };
  }, [threshold]);
  return <div ref={ref} style={style} className={className}>{children}</div>;
}
