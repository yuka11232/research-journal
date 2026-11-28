"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Photograph } from "@/data/content";
import { Photo } from "./photo";

export function Gallery({ photos, className = "", captions = true }: { photos: Photograph[]; className?: string; captions?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const captionId = useId();
  const count = photos.length;
  function change(delta: number) { setLoaded(false); setSelected(i=>i === null ? null : (i + delta + count) % count); }

  useEffect(()=>{
    if (selected === null) return;
    returnFocus.current = document.activeElement as HTMLElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight" && count > 1) change(1);
      if (event.key === "ArrowLeft" && count > 1) change(-1);
      if (event.key === "Tab") {
        const items=Array.from(dialog.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
      }
    }
    document.addEventListener("keydown",keydown);
    return ()=>{ document.body.style.overflow=previousOverflow; document.removeEventListener("keydown",keydown); returnFocus.current?.focus(); };
  // The effect deliberately tracks opening/closing rather than the current image.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[selected === null, count]);

  if (!count) return null;
  return <>
    <div className={`image-gallery ${className}`}>{photos.map((photo,i)=><figure key={photo.src}>
      <button className="gallery-image" aria-label={`Open image: ${photo.caption}`} onClick={()=>{setLoaded(false);setSelected(i);}}><Photo photo={photo}/><span className="expand-image"><Maximize2 size={16}/><span>View photograph</span></span></button>
      {captions && <figcaption>{photo.caption}</figcaption>}
    </figure>)}</div>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" aria-describedby={captionId} ref={dialog} onClick={e=>{if(e.target===e.currentTarget)setSelected(null);}}>
      <div className="lightbox-top"><span className="annotation">From the photographic archive · {selected + 1} / {count}</span><button ref={closeButton} className="icon-button" onClick={()=>setSelected(null)} aria-label="Close image viewer"><X size={25}/></button></div>
      <div className="lightbox-stage">
        {count>1 && <button className="lightbox-prev icon-button" onClick={()=>change(-1)} aria-label="Previous photograph"><ChevronLeft size={28}/></button>}
        {!loaded && <span className="image-loading" role="status">Loading photograph…</span>}
        <img key={photos[selected].src} src={photos[selected].src} width={photos[selected].width} height={photos[selected].height} alt={photos[selected].alt} onLoad={()=>setLoaded(true)} onError={()=>setLoaded(true)} className={loaded?"loaded":""}/>
        {count>1 && <button className="lightbox-next icon-button" onClick={()=>change(1)} aria-label="Next photograph"><ChevronRight size={28}/></button>}
      </div>
      <p id={captionId} className="lightbox-caption" aria-live="polite">{photos[selected].caption}</p>
      {count>1 && <div className="lightbox-thumbnails">{photos.map((photo,i)=><button key={photo.src} aria-label={`View photograph ${i+1}: ${photo.caption}`} aria-pressed={i===selected} onClick={()=>{setLoaded(false);setSelected(i);}}><Photo photo={photo} sizes="90px"/></button>)}</div>}
    </div>}
  </>;
}
