"use client";

import { useEffect, useRef } from "react";

export function HeroFrame({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = ref.current;
    if (!image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const shift = Math.min(28, window.scrollY * 0.06);
        image.style.transform = `translate3d(0, ${shift}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="hero-frame">
      <img ref={ref} src={src} alt={alt} width={width} height={height} fetchPriority="high" decoding="async" />
    </div>
  );
}
