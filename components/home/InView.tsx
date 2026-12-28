"use client";
import { useEffect, useRef, useState } from "react";

/** Adaugă .is-in când elementul intră în ecran (o singură dată): textul urcă ușor la loc. */
export function InView({ children, className = "", threshold = 0.08, style }: {
  children: React.ReactNode; className?: string; threshold?: number; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold });
    o.observe(el);
    return () => o.disconnect();
  }, [threshold]);
  return <div ref={ref} style={style} className={`${className} ${v ? "is-in" : ""}`}>{children}</div>;
}
