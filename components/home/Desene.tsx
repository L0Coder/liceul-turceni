/* Desenele colorate ale site-ului: contur bleumarin și suprafețe pline, din paleta comună (lib/paleta.ts).
   Stau pe fundaluri colorate și țin locul fotografiilor cât timp nu există fotografii reale
   (vezi lib/imagini.ts). Sunt decorative: textul de lângă ele spune tot ce trebuie. */

import type { JSX } from "react";
import { comune } from "@/lib/paleta";

const { night: N, galben: G, turcoaz: T, portocaliu: O, roz: R, verde: V, albastru: A, violet: M, crem: K } = comune;
const ALB = "#ffffff";
const contur = { stroke: N, strokeWidth: 3.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

type D = { className?: string };

function Cadru({ className = "", vb = "0 0 240 240", children }: D & { vb?: string; children: React.ReactNode }) {
  return <svg viewBox={vb} className={className} aria-hidden="true"><g fill="none" {...contur}>{children}</g></svg>;
}

/** Roată dințată: n dinți, rază interioară r1, exterioară r2. */
function roata(cx: number, cy: number, r1: number, r2: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const w = (Math.PI / n) * 0.55;
    const pt = (r: number, t: number) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    pts.push(`${i === 0 ? "M" : "L"}${pt(r1, a - w * 1.4)}`, `L${pt(r2, a - w)}`, `L${pt(r2, a + w)}`, `L${pt(r1, a + w * 1.4)}`);
  }
  return pts.join(" ") + " Z";
}

/* ═══ PERSONAJE ═══ */

/** Un membru (braț): contur bleumarin gros, cu culoarea deasupra. */
function Brat({ d, c }: { d: string; c: string }) {
  return <><path d={d} stroke={N} strokeWidth={17} /><path d={d} stroke={c} strokeWidth={10.5} /></>;
}

/** Elev desenat simplu; (x, y) = punctul dintre tălpi, înălțime de circa 150. */
function Elev({ x, y, s = 1, piele, par, bluza, pantaloni, ghiozdan, fata = false, salut = false, carte }: {
  x: number; y: number; s?: number; piele: string; par: string; bluza: string; pantaloni: string; ghiozdan: string;
  fata?: boolean; salut?: boolean; carte?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fata && <path d="M-21 -128 Q-27 -98 -19 -88 L19 -88 Q27 -98 21 -128 Z" fill={par} />}
      <rect x="-29" y="-101" width="58" height="50" rx="13" fill={ghiozdan} />
      <path d="M-15 -52 L-15 -6 L-2 -6 L0 -40 L2 -6 L15 -6 L15 -52 Z" fill={pantaloni} />
      <path d="M-19 0 L-2 0 L-2 -8 L-14 -8 Q-19 -6 -19 0 Z M19 0 L2 0 L2 -8 L14 -8 Q19 -6 19 0 Z" fill={ALB} />
      <path d="M-20 -46 L-20 -86 Q-20 -102 -6 -102 L6 -102 Q20 -102 20 -86 L20 -46 Z" fill={bluza} />
      {salut
        ? <><Brat d="M17 -90 Q36 -98 38 -128" c={bluza} /><circle cx="38" cy="-133" r="7" fill={piele} /></>
        : <Brat d="M18 -88 Q29 -72 18 -58" c={bluza} />}
      <Brat d="M-18 -88 Q-29 -72 -16 -60" c={bluza} />
      {carte && <><rect x="-16" y="-78" width="32" height="25" rx="3" fill={carte} /><path d="M-9 -70 L9 -70 M-9 -63 L4 -63" strokeWidth={2.5} /></>}
      <circle cx="0" cy="-121" r="19" fill={piele} />
      {fata
        ? <path d="M-19 -118 Q-23 -146 0 -145 Q23 -146 19 -118 Q14 -131 4 -132 Q-10 -131 -19 -118 Z" fill={par} />
        : <path d="M-19 -122 Q-22 -146 2 -145 Q24 -144 19 -122 Q13 -133 -2 -131 Q-13 -131 -19 -122 Z" fill={par} />}
      <circle cx="-6.5" cy="-119" r="2.4" fill={N} stroke="none" /><circle cx="6.5" cy="-119" r="2.4" fill={N} stroke="none" />
      <path d="M-6 -111.5 Q0 -106 6 -111.5" strokeWidth={2.5} />
    </g>
  );
}

function RobotMic({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -102 L0 -117" /><circle cx="0" cy="-121" r="5.5" fill={O} />
      <Brat d="M-29 -48 Q-46 -46 -46 -28" c={T} /><Brat d="M29 -48 Q46 -56 46 -76" c={T} />
      <rect x="-27" y="-102" width="54" height="40" rx="12" fill={ALB} />
      <circle cx="-10" cy="-83" r="6" fill={A} /><circle cx="10" cy="-83" r="6" fill={A} />
      <path d="M-8 -71 Q0 -66 8 -71" strokeWidth={2.5} />
      <rect x="-31" y="-60" width="62" height="42" rx="10" fill={T} />
      <circle cx="0" cy="-39" r="9" fill={G} />
      <rect x="-36" y="-17" width="72" height="17" rx="8.5" fill={M} />
      <circle cx="-22" cy="-8.5" r="2.6" fill={ALB} /><circle cx="0" cy="-8.5" r="2.6" fill={ALB} /><circle cx="22" cy="-8.5" r="2.6" fill={ALB} />
    </g>
  );
}

/* ═══ CLĂDIREA LICEULUI ═══ */
export function DesenScoala({ className = "", cuElevi = true }: D & { cuElevi?: boolean }) {
  const fereastra = (x: number, y: number) => (
    <g key={`${x}-${y}`}><rect x={x} y={y} width="30" height="38" rx="3" fill={A} /><path d={`M${x + 15} ${y} v38 M${x} ${y + 19} h30`} strokeWidth={2.5} /></g>
  );
  return (
    <Cadru className={className} vb="0 0 640 500">
      {/* soarele și norii */}
      <g className="ltt-soare"><circle cx="548" cy="82" r="38" fill={O} />
        {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <path key={i} d={`M${(548 + 50 * Math.cos(a)).toFixed(1)} ${(82 + 50 * Math.sin(a)).toFixed(1)} L${(548 + 63 * Math.cos(a)).toFixed(1)} ${(82 + 63 * Math.sin(a)).toFixed(1)}`} />; })}</g>
      <path className="ltt-nor" d="M62 118 Q58 94 82 94 Q90 72 114 80 Q138 70 146 94 Q170 94 166 118 Z" fill={ALB} />
      <path className="ltt-nor" style={{ animationDelay: "-4s" }} d="M400 74 Q398 56 416 56 Q424 40 442 48 Q460 44 464 60 Q480 60 478 74 Z" fill={ALB} />
      {/* dealul */}
      <path d="M10 432 Q160 372 320 392 Q500 372 630 432 L630 470 Q630 490 610 490 L30 490 Q10 490 10 470 Z" fill={V} />
      {/* copacii */}
      <path d="M66 412 L66 350" strokeWidth={9} /><circle cx="66" cy="318" r="40" fill={T} /><path d="M66 350 L66 316 M66 334 L82 320" />
      <path d="M582 412 L582 344" strokeWidth={9} /><circle cx="582" cy="308" r="44" fill={T} /><path d="M582 344 L582 306 M582 328 L566 314" />
      {/* aripile */}
      <rect x="112" y="236" width="150" height="176" fill={K} /><rect x="378" y="236" width="150" height="176" fill={K} />
      <path d="M102 238 L112 212 L262 212 L262 238 Z M378 238 L378 212 L528 212 L538 238 Z" fill={O} />
      {[122, 165, 208].map((x) => [256, 318].map((y) => fereastra(x, y)))}
      {[402, 445, 488].map((x) => [256, 318].map((y) => fereastra(x, y)))}
      {/* corpul central */}
      <rect x="250" y="176" width="140" height="236" fill={ALB} />
      <path d="M236 178 L320 118 L404 178 Z" fill={O} />
      <circle cx="320" cy="156" r="12" fill={G} /><path d="M320 149 L320 156 L325 159" strokeWidth={2.5} />
      {[262, 305, 348].map((x) => fereastra(x, 194))}
      <rect x="270" y="250" width="100" height="28" rx="6" fill={N} />
      <text x="320" y="271" textAnchor="middle" fill={ALB} stroke="none" fontSize="20" fontWeight="800" fontFamily="var(--font-heading)">LTT</text>
      <path d="M286 412 L286 326 Q286 292 320 292 Q354 292 354 326 L354 412 Z" fill={T} /><path d="M320 292 L320 412" />
      <circle cx="311" cy="358" r="2.5" fill={N} /><circle cx="329" cy="358" r="2.5" fill={N} />
      <path d="M268 412 L372 412 L384 426 L256 426 Z" fill={ALB} />
      {/* steagul */}
      <path d="M320 118 L320 28" />
      <g><rect x="322" y="30" width="19" height="34" fill="#1c4fa0" stroke="none" /><rect x="341" y="30" width="19" height="34" fill="#ffd100" stroke="none" /><rect x="360" y="30" width="19" height="34" fill="#d0202e" stroke="none" /><rect x="322" y="30" width="57" height="34" /></g>
      {cuElevi && <>
        <Elev x={150} y={474} s={0.98} piele="#f3c6a0" par="#5b3a21" bluza={R} pantaloni={A} ghiozdan={G} fata carte={G} />
        <Elev x={232} y={480} s={1.02} piele="#e0a87c" par="#1f1a17" bluza={G} pantaloni="#3d5a80" ghiozdan={O} salut />
        <Elev x={416} y={478} s={1} piele="#f6d2b1" par="#c76b2b" bluza={A} pantaloni="#3d5a80" ghiozdan={R} fata salut />
        <RobotMic x={512} y={480} s={0.86} />
      </>}
    </Cadru>
  );
}

/* ═══ CELE PATRU ETAPE ═══ */
export function DesenCaiet({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M22 62 Q72 46 118 64 L118 190 Q72 174 22 188 Z" fill={ALB} />
      <path d="M118 64 Q168 46 218 62 L218 188 Q168 174 118 190 Z" fill={K} />
      <path d="M38 86 Q68 77 100 86 M38 106 Q68 97 100 106 M38 126 Q60 119 82 123" strokeWidth={3} />
      <circle cx="58" cy="152" r="11" fill={T} /><path d="M78 163 L89 142 L100 163 Z" fill={R} />
      <g transform="translate(168 122) rotate(45)"><rect x="-11" y="-58" width="22" height="84" fill={G} /><path d="M-11 26 L0 48 L11 26 Z" fill={K} /><rect x="-11" y="-72" width="22" height="16" rx="4" fill={R} /><path d="M-3 41 L0 48 L3 41 Z" fill={N} /></g>
    </Cadru>
  );
}
export function DesenBalon({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M96 34 L96 96 L42 186 Q34 208 58 208 L182 208 Q206 208 198 186 L144 96 L144 34 Z" fill={ALB} />
      <path d="M71 138 Q96 128 120 138 Q146 148 169 138 L198 186 Q206 208 182 208 L58 208 Q34 208 42 186 Z" fill={V} />
      <path d="M84 34 L156 34" strokeWidth={8} />
      <circle cx="92" cy="178" r="9" fill={ALB} /><circle cx="128" cy="166" r="6" fill={ALB} /><circle cx="152" cy="186" r="7" fill={ALB} />
      <circle cx="120" cy="96" r="6" fill={G} /><circle cx="128" cy="62" r="4.5" fill={G} />
      <path d="M96 58 L108 58 M96 78 L108 78" />
    </Cadru>
  );
}
export function DesenAtelier({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d={roata(98, 132, 56, 72, 11)} fill={ALB} /><circle cx="98" cy="132" r="23" fill={G} /><circle cx="98" cy="132" r="7" fill={N} />
      <g transform="translate(156 118) rotate(-52)">
        <path d="M-88 -10 L34 -10 C40 -30 70 -38 90 -22 L70 -9 L70 9 L90 22 C70 38 40 30 34 10 L-88 10 A10 10 0 0 1 -88 -10 Z" fill={A} />
        <circle cx="-76" cy="0" r="3.5" fill={ALB} />
      </g>
    </Cadru>
  );
}
export function DesenToca({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M70 106 L70 148 Q120 176 170 148 L170 106 Z" fill={A} />
      <path d="M22 88 L120 46 L218 88 L120 130 Z" fill={ALB} />
      <circle cx="120" cy="88" r="5" fill={N} />
      <path d="M120 88 L186 106 L190 148" stroke={N} strokeWidth={4} /><path d="M181 146 L190 176 L199 146 Z" fill={G} />
      <rect x="54" y="188" width="132" height="24" rx="12" fill={K} /><path d="M112 188 L128 188 L128 212 L112 212 Z" fill={R} />
    </Cadru>
  );
}

/* ═══ PROFILURILE ═══ */
function Laptop({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <rect x="44" y="48" width="152" height="108" rx="12" fill={ALB} /><rect x="58" y="62" width="124" height="80" rx="5" fill={N} />
      <path d="M94 86 L76 102 L94 118 M146 86 L164 102 L146 118" stroke={G} strokeWidth={6} /><path d="M128 82 L112 122" stroke={R} strokeWidth={6} />
      <path d="M20 160 L220 160 L212 184 Q210 188 204 188 L36 188 Q30 188 28 184 Z" fill={K} /><path d="M100 172 L140 172" />
    </Cadru>
  );
}
function Microscop({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M50 212 L190 212 Q190 192 172 192 L68 192 Q50 192 50 212 Z" fill={ALB} />
      <path d="M150 192 Q206 142 156 84 L142 98 Q176 142 134 176 Z" fill={G} />
      <g transform="rotate(-24 118 92)"><rect x="98" y="36" width="42" height="84" rx="9" fill={ALB} /><rect x="104" y="20" width="30" height="18" rx="5" fill={R} /><rect x="106" y="120" width="26" height="18" rx="4" fill={T} /></g>
      <rect x="82" y="158" width="86" height="13" rx="6" fill={A} /><circle cx="128" cy="151" r="6" fill={R} />
    </Cadru>
  );
}
function Carte({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M22 100 Q72 84 120 102 L120 206 Q72 190 22 204 Z" fill={ALB} /><path d="M120 102 Q168 84 218 100 L218 204 Q168 190 120 206 Z" fill={K} />
      <path d="M40 124 Q70 115 102 124 M40 144 Q70 135 102 144 M40 164 Q64 157 86 161 M138 124 Q168 115 200 124 M138 144 Q168 135 200 144" strokeWidth={3} />
      <path d="M56 24 L138 24 Q150 24 150 36 L150 62 Q150 74 138 74 L96 74 L78 92 L78 74 L56 74 Q44 74 44 62 L44 36 Q44 24 56 24 Z" fill={G} />
      <text x="97" y="60" textAnchor="middle" fill={N} stroke="none" fontSize="30" fontWeight="800" fontFamily="var(--font-heading)">Hello</text>
    </Cadru>
  );
}
function Cip({ className = "" }: D) {
  return (
    <Cadru className={className}>
      {[86, 109, 131, 154].map((v) => <path key={v} d={`M${v} 66 L${v} 40 M${v} 174 L${v} 200 M66 ${v} L40 ${v} M174 ${v} L200 ${v}`} strokeWidth={6} />)}
      <rect x="62" y="62" width="116" height="116" rx="14" fill={ALB} /><rect x="86" y="86" width="68" height="68" rx="8" fill={G} />
      <path d="M124 98 L106 124 L120 124 L115 144 L135 116 L121 116 Z" fill={R} />
      {[[86, 34], [154, 206], [34, 109], [206, 131]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill={T} />)}
    </Cadru>
  );
}
function Roti({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d={roata(98, 138, 54, 70, 10)} fill={ALB} /><circle cx="98" cy="138" r="26" fill={A} /><circle cx="98" cy="138" r="8" fill={N} />
      <path d={roata(178, 68, 29, 40, 8)} fill={G} /><circle cx="178" cy="68" r="12" fill={ALB} />
    </Cadru>
  );
}
function Motor({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M58 180 L46 208 L86 208 M142 180 L154 208 L116 208" fill={N} />
      <rect x="164" y="122" width="56" height="16" rx="5" fill={ALB} />
      <rect x="36" y="82" width="132" height="98" rx="16" fill={ALB} /><rect x="78" y="58" width="48" height="26" rx="5" fill={R} />
      {[60, 80, 102, 124, 144].map((x) => <path key={x} d={`M${x} 98 L${x} 164`} />)}
      <path d="M196 26 L170 66 L190 66 L178 98 L210 54 L190 54 Z" fill={G} />
    </Cadru>
  );
}
function Casca({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <path d="M44 146 Q44 66 120 66 Q196 66 196 146 Z" fill={O} /><path d="M102 146 L102 60 Q120 52 138 60 L138 146 Z" fill={ALB} />
      <rect x="26" y="146" width="188" height="24" rx="12" fill={ALB} />
      {[50, 97, 144].map((x) => <rect key={x} x={x} y="186" width="47" height="24" rx="3" fill={R} />)}
    </Cadru>
  );
}

/* ═══ VIAȚA LA LICEU ═══ */
export function DesenRobot({ className = "" }: D) {
  return <Cadru className={className}><RobotMic x={120} y={220} s={1.6} /></Cadru>;
}
export function DesenMinge({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <circle cx="104" cy="128" r="74" fill={ALB} /><path d="M104 98 L132 118 L121 152 L87 152 L76 118 Z" fill={N} />
      <path d="M104 98 L104 54 M132 118 L176 108 M121 152 L144 190 M87 152 L64 190 M76 118 L32 108" />
      <path d="M160 30 L212 30 L206 62 Q202 78 186 78 Q170 78 166 62 Z" fill={G} /><path d="M186 78 L186 96 M172 98 L200 98" />
    </Cadru>
  );
}
export function DesenGlob({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <circle cx="112" cy="130" r="78" fill={A} />
      <path d="M66 82 Q92 66 112 80 Q120 100 100 110 Q92 132 72 124 Q50 118 44 108 Q50 92 66 82 Z M128 124 Q160 112 182 128 Q180 164 152 184 Q132 176 136 156 Q118 142 128 124 Z" fill={V} />
      <path d="M150 62 L222 28 L196 92 L182 70 Z" fill={ALB} /><path d="M182 70 L222 28 M182 70 L178 88 L190 82" />
      <path d="M138 78 Q126 88 118 102" strokeDasharray="2 9" />
    </Cadru>
  );
}
export function DesenElevi({ className = "" }: D) {
  return (
    <Cadru className={className} vb="0 0 300 220">
      <Elev x={72} y={208} s={1.2} piele="#e0a87c" par="#1f1a17" bluza={ALB} pantaloni={A} ghiozdan={R} salut />
      <Elev x={160} y={210} s={1.25} piele="#f3c6a0" par="#5b3a21" bluza={T} pantaloni="#3d5a80" ghiozdan={O} fata carte={ALB} />
      <Elev x={240} y={208} s={1.18} piele="#f6d2b1" par="#c76b2b" bluza={R} pantaloni="#3d5a80" ghiozdan={A} fata salut />
    </Cadru>
  );
}
export function DesenAvizier({ className = "" }: D) {
  return (
    <Cadru className={className}>
      <rect x="22" y="44" width="196" height="146" rx="12" fill={K} />
      <g transform="rotate(-5 74 96)"><rect x="42" y="66" width="62" height="60" fill={ALB} /><path d="M52 90 L94 90 M52 104 L82 104" strokeWidth={3} /></g>
      <g transform="rotate(4 160 92)"><rect x="126" y="64" width="70" height="48" fill={T} /><path d="M138 84 L184 84 M138 97 L170 97" strokeWidth={3} /></g>
      <rect x="62" y="138" width="56" height="38" fill={R} /><path d="M140 136 L192 130 L194 170 L144 176 Z" fill={ALB} />
      {[[74, 68, O], [161, 66, O], [90, 140, A], [167, 134, G]].map(([x, y, c]) => <circle key={`${x}`} cx={x as number} cy={y as number} r="6" fill={c as string} />)}
    </Cadru>
  );
}

/** Desenul fiecărui profil, după slug. */
export const DESEN_PROFIL: Record<string, (p: D) => JSX.Element> = {
  "matematica-informatica": Laptop,
  "stiinte-ale-naturii": Microscop,
  "filologie-bilingv-engleza": Carte,
  filologie: DesenCaiet,
  "electronica-automatizari": Cip,
  mecanica: Roti,
  electromecanica: Motor,
  "constructii-instalatii": Casca,
};

/** Desenul și culoarea fiecărei categorii din Galerie. */
export const SCENA_GALERIE: Record<string, { Desen: (p: D) => JSX.Element; culoare: string }> = {
  laboratoare: { Desen: DesenBalon, culoare: T },
  ateliere: { Desen: DesenAtelier, culoare: O },
  "club-robotica": { Desen: DesenRobot, culoare: G },
  evenimente: { Desen: DesenElevi, culoare: V },
  sport: { Desen: DesenMinge, culoare: A },
  erasmus: { Desen: DesenGlob, culoare: R },
};
