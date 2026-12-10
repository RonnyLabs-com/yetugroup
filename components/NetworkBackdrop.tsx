"use client";

import { useEffect, useRef } from "react";

/**
 * The Africa network animation as a 3D stage behind its parent section (the business list).
 *
 *  - Scrolling through the parent plays the 60 frames forward, so Africa lights up as you go.
 *  - The frame sits on a tilted plane (perspective) that straightens and moves closer as you scroll,
 *    and leans slightly toward the pointer.
 *  - A field of glowing particles at different depths drifts past at different speeds (parallax).
 *  - When the host dispatches a "netblast" event, the stage blasts: a shockwave ring and flash come
 *    out of Africa and the particles are thrown outward.
 *
 * Reduced-motion visitors get a still, fully lit frame.
 */
const COUNT = 60;
const W = 1280, H = 720;
const frameSrc = (i: number) => `/assets/network/frames/n${String(i + 1).padStart(2, "0")}.jpg`;
// where Africa sits in the source frames (fraction of width / height)
const AFRICA = { x: 0.52, y: 0.42 };

type Dot = { x: number; y: number; z: number; vx: number; vy: number; tw: number };

type Props = {
  /** maps scroll progress (0..1) of the host to animation progress (0..1); defaults to straight through */
  frameAt?: (p: number) => number;
};

export default function NetworkBackdrop({ frameAt }: Props) {
  const frameAtRef = useRef(frameAt);
  frameAtRef.current = frameAt;
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<HTMLCanvasElement>(null);
  const blastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current, canvas = canvasRef.current, dotsCv = dotsRef.current;
    // the element whose scroll drives the animation: the nearest [data-netbg-host], else the parent
    const blastBox = blastRef.current, host = (root?.closest("[data-netbg-host]") as HTMLElement | null) ?? root?.parentElement;
    const ctx = canvas?.getContext("2d"), dctx = dotsCv?.getContext("2d");
    if (!root || !stage || !canvas || !dotsCv || !blastBox || !host || !ctx || !dctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 900px)").matches;
    const frames: (HTMLImageElement | null)[] = Array(COUNT).fill(null);
    let current = reduce ? COUNT - 1 : 0;
    let progress = reduce ? 1 : 0;

    /* ---------- frames ---------- */
    const draw = () => {
      let img = frames[current];
      for (let d = 1; !img && d < COUNT; d++) img = frames[current - d] ?? frames[current + d] ?? null;
      if (!img) return;
      const cw = canvas.width, ch = canvas.height;
      // keep the whole continent comfortably in view: fit ~70% of the height (desktop) or most of the width (phones)
      const portrait = cw < ch;
      const s = portrait ? cw / (W * 0.68) : (ch * 0.7) / H, w = W * s, h = H * s;
      const x = cw / 2 - w * AFRICA.x;
      const y = ch * 0.48 - h * AFRICA.y;
      ctx.fillStyle = "#020b0b";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, x, y, w, h);
      // fade the frame's edges into the dark so no straight line shows
      const fade = (x0: number, y0: number, x1: number, y1: number, rx: number, ry: number, rw: number, rh: number) => {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, "rgba(2,11,11,1)");
        g.addColorStop(1, "rgba(2,11,11,0)");
        ctx.fillStyle = g;
        ctx.fillRect(rx, ry, rw, rh);
      };
      const fx = w * 0.16, fy = h * 0.2;
      fade(x, 0, x + fx, 0, x - 1, y - 1, fx + 1, h + 2);                 // left
      fade(x + w, 0, x + w - fx, 0, x + w - fx, y - 1, fx + 1, h + 2);    // right
      fade(0, y, 0, y + fy, x - 1, y - 1, w + 2, fy + 1);                 // top
      fade(0, y + h, 0, y + h - fy, x - 1, y + h - fy, w + 2, fy + 1);    // bottom
    };
    const load = (i: number) => {
      if (frames[i]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { frames[i] = img; if (Math.abs(i - current) < 3) draw(); };
      img.src = frameSrc(i);
    };

    /* ---------- particles ---------- */
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    {
      const sc = sprite.getContext("2d")!;
      const grad = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(220,255,230,1)");
      grad.addColorStop(0.12, "rgba(110,255,170,1)");
      grad.addColorStop(0.35, "rgba(31,215,96,.45)");
      grad.addColorStop(1, "rgba(31,215,96,0)");
      sc.fillStyle = grad;
      sc.fillRect(0, 0, 64, 64);
    }
    const dots: Dot[] = Array.from({ length: reduce ? 0 : small ? 45 : 110 }, () => ({
      x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: 0.25 + Math.random() * 0.75, vx: 0, vy: 0, tw: Math.random() * 6.28,
    }));

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      for (const cv of [canvas, dotsCv]) {
        cv.width = Math.round(cv.clientWidth * dpr);
        cv.height = Math.round(cv.clientHeight * dpr);
      }
      draw();
    };

    /* ---------- 3D stage transform ---------- */
    let px = 0, py = 0, tx = 0, ty = 0; // pointer target / eased
    const onPointer = (e: PointerEvent) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; };

    let lastScroll = scrollY, scrollVel = 0;
    const update = () => {
      const r = host.getBoundingClientRect();
      const run = r.height - innerHeight;
      const raw = run <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / run));
      progress = frameAtRef.current ? frameAtRef.current(raw) : raw;
      const next = Math.round(progress * (COUNT - 1));
      if (next !== current) { current = next; draw(); }
    };

    /* ---------- blast ---------- */
    let flash = 0;
    const blast = () => {
      if (reduce) return;
      flash = 1;
      const ring = document.createElement("span");
      ring.className = "netbg__ring";
      blastBox.appendChild(ring);
      ring.addEventListener("animationend", () => ring.remove(), { once: true });
      // throw the particles outward from Africa
      for (const d of dots) {
        const dx = d.x - (AFRICA.x * 2 - 1), dy = d.y - (AFRICA.y * 2 - 1);
        const len = Math.hypot(dx, dy) || 1;
        const f = (0.035 / d.z) * (1.2 - Math.min(1, len));
        d.vx += (dx / len) * f; d.vy += (dy / len) * f;
      }
    };

    /* ---------- animation loop (only while the section is on screen) ---------- */
    let raf = 0, running = false, t = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      t += 1 / 60;
      update();
      scrollVel += ((scrollY - lastScroll) - scrollVel) * 0.2;
      lastScroll = scrollY;

      // stage: tilted back at the start, straightening and moving closer as the list goes on
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      const tilt = small ? 0.5 : 1;
      const rx = (26 - progress * 18) * tilt + py * -5 * tilt;
      const ry = px * 7 * tilt;
      const z = -120 + progress * 100;
      const sc = 0.92 + progress * 0.08;
      stage.style.transform = `translate3d(0,0,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;

      // flash after a blast
      flash *= 0.92;
      canvas.style.filter = flash > 0.02 ? `brightness(${(1 + flash * 0.8).toFixed(2)}) saturate(${(1 + flash * 0.4).toFixed(2)})` : "";

      // particles: drift up with the scroll (closer ones faster), wrap around, ease back after a blast
      const cw = dotsCv.width, ch = dotsCv.height;
      dctx.clearRect(0, 0, cw, ch);
      dctx.globalAlpha = 1;
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy - (scrollVel / innerHeight) * (0.9 / d.z) - 0.0006 / d.z;
        d.vx *= 0.94; d.vy *= 0.94;
        if (d.y < -1.1) d.y += 2.2; if (d.y > 1.1) d.y -= 2.2;
        if (d.x < -1.1) d.x += 2.2; if (d.x > 1.1) d.x -= 2.2;
        const sx = (d.x * 0.5 + 0.5 + px * 0.04 / d.z) * cw;
        const sy = (d.y * 0.5 + 0.5 + py * 0.04 / d.z) * ch;
        const rad = (1.1 / d.z) * (devicePixelRatio > 1 ? 1.6 : 1);
        const a = (0.25 + 0.55 * (1 - d.z)) * (0.7 + 0.3 * Math.sin(t * 2 + d.tw));
        // a pre-drawn glow sprite is far cheaper than canvas shadowBlur on every dot, every frame
        const g = rad * 7;
        dctx.globalAlpha = a;
        dctx.drawImage(sprite, sx - g / 2, sy - g / 2, g, g);
      }
    };
    const start = () => { if (!running && !reduce) { running = true; lastScroll = scrollY; raf = requestAnimationFrame(tick); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    /* ---------- observers ---------- */
    load(current);
    const near = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { for (let i = 0; i < COUNT; i++) load(i); near.disconnect(); }
    }, { rootMargin: "800px 0px" });
    near.observe(host);

    const onScreen = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    onScreen.observe(host);

    // the host fires "netblast" when something new arrives (e.g. the next business)
    host.addEventListener("netblast", blast);

    size();
    if (reduce) draw();
    addEventListener("resize", size);
    addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      stop(); near.disconnect(); onScreen.disconnect();
      host.removeEventListener("netblast", blast);
      removeEventListener("resize", size); removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="netbg" ref={rootRef} aria-hidden="true">
      <div className="netbg__sticky">
        <div className="netbg__stage" ref={stageRef}>
          <canvas className="netbg__canvas" ref={canvasRef} />
          <div className="netbg__blast" ref={blastRef} />
        </div>
        <canvas className="netbg__dots" ref={dotsRef} />
        <div className="netbg__shade" />
      </div>
    </div>
  );
}
