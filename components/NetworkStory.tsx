"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** 60 frames of the Africa network animation, played by scrolling instead of time. */
const COUNT = 60;
const W = 1280, H = 720;
const frameSrc = (i: number) => `/assets/network/frames/n${String(i + 1).padStart(2, "0")}.jpg`;

type Stage = { title: string; text: string };

const DEFAULT_STAGES: Stage[] = [
  { title: "It starts with everyday needs", text: "Across Africa, millions of people need services that are simpler, faster and built for the way they live." },
  { title: "8 businesses light it up", text: "Finance, commerce, mobility, property, media, travel and more. Each Yetu business powers a part of everyday life." },
  { title: "Connected by YetuLabs", text: "One shared platform for technology, data and secure identity links every business together." },
  { title: "Across East Africa and beyond", text: "A growing ecosystem, from Nairobi to the rest of the continent and the world." },
];

type Props = {
  eyebrow?: string;
  title?: ReactNode;
  stages?: Stage[];
  link?: { href: string; label: string };
};

export default function NetworkStory({
  eyebrow = "Our Network",
  title = <>One Network.<br />One Africa.</>,
  stages: STAGES = DEFAULT_STAGES,
  link = { href: "/about", label: "Discover Our Story" },
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frames = useRef<(HTMLImageElement | null)[]>(Array(COUNT).fill(null));
  const current = useRef(0);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const section = sectionRef.current, canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);

    // draw the nearest loaded frame, scaled to cover the canvas
    const draw = () => {
      const i = current.current;
      let img = frames.current[i];
      for (let d = 1; !img && d < COUNT; d++) img = frames.current[i - d] ?? frames.current[i + d] ?? null;
      if (!img) return;
      const cw = canvas.width, ch = canvas.height;
      // fit ~90% of the height (keeps Africa clear of the nav) and sit on the bottom edge
      // on tall (phone) canvases size by width so the whole continent stays in view
      const portrait = cw < ch * 1.1;
      const s = portrait ? cw / (W * 0.6) : Math.max(cw / W, (ch * 0.9) / H);
      const w = W * s, h = H * s;
      const x = portrait ? cw / 2 - w * 0.53 : (cw - w) / 2; // Africa sits slightly right of centre in the source
      const y = portrait ? (ch - h) / 2 : ch - h;
      ctx.fillStyle = "#020b0b";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, x, y, w, h);
    };

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw();
    };

    const load = (i: number) => {
      if (frames.current[i]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { frames.current[i] = img; if (Math.abs(i - current.current) < 3) draw(); };
      img.src = frameSrc(i);
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const run = r.height - innerHeight;
      const p = reduce || run <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / run));
      current.current = Math.round(p * (COUNT - 1));
      setProgress(p);
      setStage(Math.min(STAGES.length - 1, Math.floor(p * STAGES.length * 0.999)));
      draw();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    // first and last frames right away, the rest once the section is near
    load(0); load(COUNT - 1);
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { for (let i = 0; i < COUNT; i++) load(i); io.disconnect(); }
    }, { rootMargin: "800px 0px" });
    io.observe(section);

    size(); update();
    addEventListener("resize", size);
    if (!reduce) addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect(); cancelAnimationFrame(raf);
      removeEventListener("resize", size); removeEventListener("scroll", onScroll);
    };
  }, [STAGES.length]);

  return (
    <section className={"net" + (still ? " net--still" : "")} ref={sectionRef} aria-labelledby="netTitle">
      <div className="net__sticky">
        <canvas className="net__canvas" ref={canvasRef} aria-hidden="true" />
        <div className="net__shade" aria-hidden="true" />
        <div className="wrap net__content">
          <p className="eyebrow eyebrow--green">{eyebrow}</p>
          <h2 id="netTitle">{title}</h2>
          <ol className="net__stages">
            {STAGES.map((s, i) => (
              <li key={s.title} className={i === stage ? "active" : i < stage ? "past" : undefined}>
                <span className="net__num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {i === STAGES.length - 1 && (
                    <Link href={link.href} className="link net__link">{link.label} <i className="arrow" /></Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className="net__bar" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
        </div>
      </div>
    </section>
  );
}
