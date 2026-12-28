import { ImageResponse } from "next/og";
import { sigla, tema } from "@/lib/paleta";

/** Iconița de pe ecranul telefonului, când cineva salvează site-ul acolo: sigla pe bleumarin. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: tema.luminos.footer }}>
        <svg width="146" height="73" viewBox="68 20 270 135">
          <path d="M80 30 L80 120 L100 140 L162 140" stroke="#ffffff" fill="none" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M162 28h84v28h-28v82h-28V56h-28z" fill={sigla.orange} />
          <path d="M246 28h84v28h-28v82h-28V56h-28z" fill={sigla.teal} />
        </svg>
      </div>
    ),
    size,
  );
}
