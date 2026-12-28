import Image from "next/image";

/** O fotografie din public/imagini, cât containerul ei (care trebuie să fie `relative`). */
export function Fotografie({ src, alt }: { src: string; alt: string }) {
  return <Image src={`/imagini/${src}`} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />;
}
