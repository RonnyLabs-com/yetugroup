"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FRAME_COUNT, FRAME_H, FRAME_W, fmt, frameSrc, framesFor, isDark, nowMinutes, phaseFor,
} from "@/lib/daycycle";
import HeroShape from "./HeroShape";

export default function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLImageElement>(null);
  const bRef = useRef<HTMLImageElement>(null);
  const clockRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const cache = useRef(new Map<number, Promise<string>>());
  const token = useRef(0);

  // null = live clock
  const [preview, setPreview] = useState<number | null>(null);
  const [mins, setMins] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const previewRef = useRef<number | null>(null);
  previewRef.current = preview;

  const load = useCallback((i: number) => {
    const c = cache.current;
    if (!c.has(i)) {
      c.set(i, new Promise(res => {
        const img = new Image();
        img.onload = img.onerror = () => res(frameSrc(i));
        img.src = frameSrc(i);
      }));
    }
    return c.get(i)!;
  }, []);

  const render = useCallback(async () => {
    const A = aRef.current, B = bRef.current;
    if (!A || !B) return;
    const m = previewRef.current ?? nowMinutes();
    const hour = m / 60;
    const { from, to, mix } = framesFor(hour);
    const my = ++token.current;
    if (!A.getAttribute("src")) { // first paint: don't wait on the preloader
      A.addEventListener("load", () => A.classList.add("ready"), { once: true });
      A.src = frameSrc(from);
    }
    const [srcA, srcB] = await Promise.all([load(from), load(to)]);
    if (my !== token.current) return; // a newer render started
    if (A.getAttribute("src") !== srcA) A.src = srcA;
    if (B.getAttribute("src") !== srcB) B.src = srcB;
    A.classList.add("ready");
    B.style.opacity = from === to ? "0" : mix.toFixed(3);
    document.documentElement.dataset.theme = isDark(hour) ? "dark" : "light";
    setMins(m);
  }, [load]);

  // ?time=HH:MM preview
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("time");
    if (q && /^\d{1,2}:\d{2}$/.test(q)) {
      const [h, m] = q.split(":").map(Number);
      setPreview((h % 24) * 60 + Math.min(m, 59));
    }
  }, []);

  // photo stage emulates object-fit: cover with object-position 60% 60%
  useEffect(() => {
    const size = () => {
      const media = mediaRef.current, stage = stageRef.current;
      if (!media || !stage) return;
      const W = media.clientWidth, H = media.clientHeight;
      const s = Math.max(W / FRAME_W, H / FRAME_H);
      const w = FRAME_W * s, h = FRAME_H * s;
      Object.assign(stage.style, { width: w + "px", height: h + "px", left: (W - w) * .6 + "px", top: (H - h) * .6 + "px" });
    };
    size();
    addEventListener("resize", size);
    return () => removeEventListener("resize", size);
  }, []);

  // re-render whenever the preview changes
  useEffect(() => { render(); }, [preview, render]);

  // live updates
  useEffect(() => {
    if (bRef.current) bRef.current.style.transition = "opacity 1.2s ease";
    const id = setInterval(() => { if (previewRef.current == null) render(); }, 20000);
    const vis = () => { if (!document.hidden) render(); };
    document.addEventListener("visibilitychange", vis);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", vis); };
  }, [render]);

  // close the panel when clicking elsewhere
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!clockRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) for (let i = 0; i < FRAME_COUNT; i++) load(i); // warm cache for scrubbing
  };

  const scrub = (v: number) => {
    if (bRef.current) bRef.current.style.transition = "none";
    setPreview(v);
  };

  const backToLive = () => {
    history.replaceState(null, "", location.pathname);
    setPreview(null);
  };

  const hour = mins == null ? null : mins / 60;
  const time = mins == null ? "--:--" : fmt(mins);
  const phase = hour == null ? "Live" : (preview == null ? "Live · " : "Preview · ") + phaseFor(hour);

  return (
    <section className="hero" id="hero">
      <div className="hero__media" ref={mediaRef} aria-hidden="true">
        {/* the stage has the photo's exact size/position */}
        <div className="hero__stage" ref={stageRef}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero__frame" ref={aRef} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero__frame" ref={bRef} alt="" />
        </div>
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <HeroShape />

      <div className="wrap hero__content">
        <p className="eyebrow eyebrow--green">Yetu Group</p>
        <h1>Building Africa’s<br />Next-Generation<br />Businesses</h1>
        <p className="hero__lead">A diversified African group creating technology, services and real-world solutions that improve how people live, work, shop, move and connect.</p>
        <div className="hero__actions">
          <a href="#businesses" className="btn btn--green">Our Businesses <i className="arrow" /></a>
          <a href="#about" className="btn btn--ghost">About Yetu Group</a>
        </div>
      </div>

      {/* live clock chip */}
      <div className="clock" ref={clockRef}>
        <button className="clock__chip" onClick={toggle} aria-expanded={open} aria-controls="clockPanel">
          <span className={"clock__dot" + (preview != null ? " preview" : "")} />
          <span>{phase}</span>
          <span className="clock__sep">·</span>
          <span id="clockTime">{time}</span>
        </button>
        <div className="clock__panel" id="clockPanel" hidden={!open}>
          <label htmlFor="clockRange">Preview another time of day</label>
          <input
            type="range" id="clockRange" ref={rangeRef} min={0} max={1439} step={1}
            value={Math.floor(mins ?? 0)}
            onChange={e => scrub(Number(e.target.value))}
            onPointerUp={() => { if (bRef.current) bRef.current.style.transition = "opacity 1.2s ease"; }}
          />
          <div className="clock__row">
            <span id="clockPreview">{time}</span>
            <button className="clock__live" onClick={backToLive}>Back to live</button>
          </div>
        </div>
      </div>
    </section>
  );
}
