import type { Photograph } from "@/data/content";

export function Photo({ photo, className = "", eager = false, sizes = "(max-width: 700px) 100vw, 50vw" }: { photo: Photograph; className?: string; eager?: boolean; sizes?: string }) {
  const isPortrait = photo.src.includes("nihal-portrait");
  const smallWidth = Math.round(Math.min(photo.width, 720, 720 * photo.width / photo.height));
  return <img src={photo.src} srcSet={isPortrait ? undefined : `${photo.src.replace(".webp", "-small.webp")} ${smallWidth}w, ${photo.src} ${photo.width}w`} sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} className={className} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />;
}
