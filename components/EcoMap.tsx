"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type EcoBiz = { name: string; slug: string; tag: string; summary: string; connects: string[]; icon: ReactNode };

/**
 * YetuLabs as a glowing core with the other businesses orbiting it on a tilted ring (3D: nodes at the
 * back are smaller and fainter, nodes at the front larger and on top). Pointing at or focusing a business
 * pauses the orbit, lights up its real connections and shows its details in the side panel.
 */
type Geo = { w: number; h: number; cx: number; cy: number; rx: number; ry: number };
// a wide, flat orbit on desktop; a taller one on phones so the businesses don't crowd the core
const WIDE: Geo = { w: 640, h: 440, cx: 320, cy: 220, rx: 250, ry: 118 };
const TALL: Geo = { w: 640, h: 640, cx: 320, cy: 320, rx: 250, ry: 215 };

const Name = ({ name }: { name: string }) => <>Yetu<span className="green-text">{name.slice(4)}</span></>;

export default function EcoMap({ hub, ring }: { hub: EcoBiz; ring: EcoBiz[] }) {
  const all = [hub, ...ring];
  const [sel, setSel] = useState<string>(hub.name);
  const [geo, setGeo] = useState<Geo>(WIDE);
  useEffect(() => {
    const mq = matchMedia("(max-width: 600px)");
    const pick = () => setGeo(mq.matches ? TALL : WIDE);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);
  const hovering = useRef(false);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const linkRefs = useRef<(SVGPathElement | null)[]>([]);
  const spokeRefs = useRef<(SVGPathElement | null)[]>([]);
  const pos = useRef(ring.map(() => ({ x: 0, y: 0, d: 1 })));

  // every pair that is connected (either side lists the other), excluding the hub
  const links = useMemo(() => {
    const out: [number, number][] = [], seen = new Set<string>();
    ring.forEach((b, i) => b.connects.forEach(c => {
      const j = ring.findIndex(r => r.name === c);
      if (j < 0) return;
      const k = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(k)) { seen.add(k); out.push(i < j ? [i, j] : [j, i]); }
    }));
    return out;
  }, [ring]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = -Math.PI / 2, raf = 0, last = performance.now(), visible = true;

    const { w: VB_W, h: VB_H, cx: CX, cy: CY, rx: RX, ry: RY } = geo;
    const place = () => {
      const n = ring.length;
      ring.forEach((_, i) => {
        const a = angle + (i * 2 * Math.PI) / n;
        const x = CX + RX * Math.cos(a), y = CY + RY * Math.sin(a);
        const d = (Math.sin(a) + 1) / 2; // 0 = back, 1 = front
        pos.current[i] = { x, y, d };
        const el = nodeRefs.current[i];
        if (el) {
          const s = 0.74 + d * 0.36;
          el.style.left = `${(x / VB_W) * 100}%`;
          el.style.top = `${(y / VB_H) * 100}%`;
          el.style.transform = `translate(-50%, -50%) scale(${s.toFixed(3)})`;
          el.style.zIndex = String(d > 0.5 ? 20 + Math.round(d * 10) : 1 + Math.round(d * 10));
          el.style.opacity = (0.55 + d * 0.45).toFixed(2);
        }
        const sp = spokeRefs.current[i];
        if (sp) sp.setAttribute("d", `M${CX} ${CY} Q${(CX + x) / 2} ${(CY + y) / 2 - 30} ${x.toFixed(1)} ${y.toFixed(1)}`);
      });
      links.forEach(([i, j], k) => {
        const a = pos.current[i], b = pos.current[j], p = linkRefs.current[k];
        if (!p) return;
        // bow the curve away from the centre so links read as arcs around the core
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const ox = (mx - CX) * 0.35, oy = (my - CY) * 0.35 - 18;
        p.setAttribute("d", `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx + ox).toFixed(1)} ${(my + oy).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
      });
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!hovering.current && visible) angle += dt * 0.12;
      place();
    };

    place();
    if (reduce) return;
    const box = document.querySelector(".eco__map");
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (box) io.observe(box);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [ring, links, geo]);

  const current = all.find(b => b.name === sel) ?? hub;
  const isHub = current.name === hub.name;
  const related = new Set(isHub ? ring.map(r => r.name) : [current.name, ...current.connects]);

  return (
    <div className="eco">
      <div
        className={"eco__map" + (isHub ? "" : " eco__map--focus")}
        style={{ aspectRatio: `${geo.w} / ${geo.h}` }}
        onPointerLeave={() => { hovering.current = false; }}
      >
        <div className="eco__floor" aria-hidden="true" />
        <svg className="eco__svg" viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
          <defs>
            <linearGradient id="ecoLink" x1="0" x2="1">
              <stop offset="0" stopColor="#12b84a" />
              <stop offset="1" stopColor="#1fd760" />
            </linearGradient>
          </defs>
          {/* orbit rings */}
          <ellipse className="eco__orbit" cx={geo.cx} cy={geo.cy} rx={geo.rx} ry={geo.ry} />
          <ellipse className="eco__orbit eco__orbit--inner" cx={geo.cx} cy={geo.cy} rx={geo.rx * 0.62} ry={geo.ry * 0.62} />
          {/* hub spokes */}
          {ring.map((b, i) => (
            <path key={b.name} ref={el => { spokeRefs.current[i] = el; }}
                  className={"eco__spoke" + (related.has(b.name) ? " on" : "")} />
          ))}
          {/* business-to-business links */}
          {links.map(([i, j], k) => {
            const on = !isHub && (ring[i].name === current.name || ring[j].name === current.name);
            return <path key={k} ref={el => { linkRefs.current[k] = el; }} className={"eco__link" + (on ? " on" : "")} />;
          })}
        </svg>

        <button type="button" className={"eco__core" + (isHub ? " active" : "")}
                onPointerEnter={() => { hovering.current = true; setSel(hub.name); }}
                onFocus={() => setSel(hub.name)} onClick={() => setSel(hub.name)}
                aria-pressed={isHub}>
          <span className="eco__pulse" aria-hidden="true" /><span className="eco__pulse eco__pulse--2" aria-hidden="true" />
          <span className="eco__core-icon"><svg viewBox="0 0 24 24">{hub.icon}</svg></span>
          <b><Name name={hub.name} /></b>
          <small>Shared platform</small>
        </button>

        {ring.map((b, i) => (
          <button type="button" key={b.name} ref={el => { nodeRefs.current[i] = el; }}
                  className={"eco__node" + (b.name === current.name ? " active" : "") + (related.has(b.name) ? " related" : "")}
                  onPointerEnter={() => { hovering.current = true; setSel(b.name); }}
                  onFocus={() => { hovering.current = true; setSel(b.name); }}
                  onBlur={() => { hovering.current = false; }}
                  onClick={() => setSel(b.name)}
                  aria-pressed={b.name === current.name}>
            <span className="eco__node-icon"><svg viewBox="0 0 24 24">{b.icon}</svg></span>
            <b>{b.name}</b>
          </button>
        ))}
      </div>

      <aside className="eco__panel" aria-live="polite">
        <span className="eco__panel-icon"><svg viewBox="0 0 24 24">{current.icon}</svg></span>
        <p className="eco__panel-tag">{isHub ? "At the centre" : current.tag}</p>
        <h3><Name name={current.name} /></h3>
        <p>{isHub ? "YetuLabs builds the shared technology, data and secure identity that every Yetu business runs on." : current.summary}</p>
        <p className="eco__panel-label">{isHub ? "Powers all seven businesses" : "Works closely with"}</p>
        <div className="eco__panel-chips">
          {(isHub ? ring.map(r => r.name) : current.connects).map(c => (
            <button type="button" key={c} onClick={() => setSel(c)} className="eco__chip">{c}</button>
          ))}
        </div>
        <a href={`/businesses/${current.slug}`} className="link">Visit {current.name} <i className="arrow" /></a>
      </aside>
    </div>
  );
}
