"use client";

import { useEffect, useRef, useState } from "react";

type Shot = { src: string; alt: string; width: number; height: number };

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open === null) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
      lastFocus.current?.focus();
    };
  }, [open]);

  const shot = open === null ? null : shots[open];

  return (
    <>
      <div className="showcase">
        {shots.map((item, index) => (
          <button key={item.src} type="button" className="showcase-item" onClick={() => setOpen(index)}>
            <img src={asset(item.src)} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {shot ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.alt} onClick={() => setOpen(null)}>
          <button ref={closeRef} type="button" className="lightbox-close" onClick={() => setOpen(null)}>
            Close
          </button>
          <img src={asset(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} onClick={(event) => event.stopPropagation()} />
        </div>
      ) : null}
    </>
  );
}
