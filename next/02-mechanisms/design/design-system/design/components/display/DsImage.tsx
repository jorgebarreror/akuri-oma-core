import Image from "next/image";

/** DsImage — the framework image component (next/image), never a raw <img>. */
export function DsImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return <Image src={src} alt={alt} width={width} height={height} className="rounded-md" />;
}
