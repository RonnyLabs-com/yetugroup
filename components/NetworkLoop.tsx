"use client";

import { useEffect, useRef } from "react";

/**
 * The orbiting-rings tail of the Africa network animation as a quiet, muted background loop.
 * It only plays while on screen, and shows the still poster for reduced-motion visitors.
 */
export default function NetworkLoop({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={"netloop " + className}
      muted loop playsInline preload="none"
      poster="/assets/network/loop-poster.jpg"
      aria-hidden="true" tabIndex={-1}
    >
      <source src="/assets/network/loop.webm" type="video/webm" />
      <source src="/assets/network/loop.mp4" type="video/mp4" />
    </video>
  );
}
