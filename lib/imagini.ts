import manifest from "@/public/imagini/MANIFEST.json";

/** Fotografiile din public/imagini care sunt reale. Cât timp o imagine are `"status": "placeholder"`
    în MANIFEST.json, site-ul arată în locul ei un desen colorat. Când fișierul e înlocuit cu o
    fotografie, se schimbă și starea lui în `"real"`: poza apare singură în Galerie și în Ofertă. */
const REALE = new Set(manifest.filter(i => i.status !== "placeholder").map(i => i.path));

export const fotografiiReale = (cai: string[]) => cai.filter(c => REALE.has(c));
