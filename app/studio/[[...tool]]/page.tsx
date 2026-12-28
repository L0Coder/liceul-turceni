import Link from "next/link";
import { isSanityConfigured } from "@/lib/sanity";
import { Panou } from "@/components/ui/Panou";

export default function StudioPage() {
  if (isSanityConfigured()) return <Panou />;
  return (
    <div className="h-full overflow-auto bg-paper text-ink grid place-content-center px-6 text-center">
      <h1 className="font-heading text-4xl">Panoul nu este conectat încă</h1>
      <p className="font-body text-[17px] text-ink-soft leading-relaxed mt-4 max-w-md mx-auto">
        Pentru publicarea din panou trebuie creat proiectul Sanity și setat Project ID pe Vercel. Pașii sunt în README, la „Sanity CMS”.
      </p>
      <p className="mt-6"><Link href="/" className="font-body font-bold text-[16px] underline decoration-accent decoration-[3px] underline-offset-[6px]">Înapoi la site</Link></p>
    </div>
  );
}
