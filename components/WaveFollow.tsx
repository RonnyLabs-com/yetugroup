"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Makes the wavy section edges follow the mouse: each wave slides sideways so its crest glides
 * under the cursor, with a soft ease. When the mouse is still for a while (or on touch screens)
 * the waves go back to drifting on their own. The CSS reads the offsets from --wave-xa / --wave-xb.
 *
 * Every component on the page (hero, sections, call-to-action and footer) floats on the waves with
 * a motion of its own:
 *  - it rides the waves above and below it: where a wave rises the component lifts, where it dips
 *    it settles, more strongly the closer it is to that wave;
 *  - it bobs gently on its own rhythm, as if floating;
 *  - it follows all of that through its own spring, so each one lags and overshoots a little
 *    differently and the page moves like water rather than in lockstep.
 */

// wave heights every 60 units across one 1440-wide tile (0 = top of the curve strip, 60 = bottom),
// sampled from the two wave paths in globals.css
const WAVE_A = [36.8, 40.4, 42.3, 42.5, 41.6, 40.3, 39.2, 38.7, 38.8, 39.3, 39.5, 38.8, 36.8, 33.2, 28.3, 22.7, 17.4, 13.3, 11.2, 11.7, 14.6, 19.5, 25.5, 31.6, 36.8];
const WAVE_B = [34.8, 31.2, 28.9, 28.0, 28.0, 28.3, 28.1, 26.9, 24.5, 21.2, 17.7, 14.9, 13.8, 14.9, 18.4, 24.0, 30.7, 37.6, 43.4, 47.1, 48.2, 46.9, 43.5, 39.2, 34.8];
const MEAN_A = 31, MEAN_B = 30;
const CREST_A = 1100 / 1440; // where the highest point sits in each wave tile (share of its width)
const CREST_B = 715 / 1440;
const IDLE_MS = 4000;
const LIFT = 0.8;    // how strongly components ride a wave right next to them (1 = as much as the edge moves)
const FAR = 0.25;    // share of the wave motion a component keeps however far it is from a wave
const REACH = 600;   // px from a wave over which its pull fades down to FAR

const CURVED = "section + section, section + .site-end";
const ODD = "section + section + section:nth-of-type(odd)";
const SKIP = "svg, canvas, video, iframe, script, style, nav, [aria-hidden='true'], .net, [data-netbg-host]";

type Edge = { b: boolean } | null;
type Block = { el: HTMLElement; top: Edge; bottom: Edge; riders: Rider[] };
type Rider = {
  el: HTMLElement; cx: number; dTop: number; dBottom: number;
  y: number; v: number; x: number; vx: number;  // current offset and speed (spring state)
  k: number; damp: number;                        // spring stiffness and damping, different per component
  amp: number; speed: number; phase: number;      // its own gentle bob
};

/** a repeatable pseudo-random number in [0, 1) for component i, so each one has its own character */
const rand = (i: number, salt: number) => { const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453; return s - Math.floor(s); };

/** the components inside a block: the smallest sensible pieces (cards, headings, text, buttons, images) */
function collect(root: HTMLElement, vw: number, vh: number, out: HTMLElement[]) {
  for (const child of root.children) {
    const el = child as HTMLElement;
    if (el.matches(SKIP)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.display === "contents" && !el.children.length) continue;
    if (cs.position === "absolute" || cs.position === "fixed" || cs.position === "sticky") continue;
    if (cs.display === "contents") { collect(el, vw, vh, out); continue; }
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (cs.display === "inline") continue; // inline bits (words, links in a sentence) can't move on their own
    const small = r.width <= vw * 0.6 && r.height <= vh * 0.6;
    // a heading, paragraph or button whose insides are only text and icons moves as one
    const textLike = [...el.children].every(c => getComputedStyle(c).display === "inline" || (c as HTMLElement).matches("i, br, svg, img, small, b"));
    if (small || textLike) out.push(el);
    else collect(el, vw, vh, out);
  }
}

export default function WaveFollow() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    root.classList.add("wave-js");

    let w = 1440, curve = 64, a = 0, b = 0, raf = 0, last = performance.now();
    let mx = -1, lastMove = -Infinity;
    let blocks: Block[] = [];
    const prev = new Map<HTMLElement, Rider>();

    const readSizes = () => {
      const cs = getComputedStyle(root);
      w = parseFloat(cs.getPropertyValue("--wave-w")) || 1440;
      curve = parseFloat(cs.getPropertyValue("--curve")) || 64;
    };

    // find every block of the page in order (hero, sections, the call-to-action + footer end) and its components
    const measure = () => {
      readSizes();
      const vw = innerWidth, vh = innerHeight;
      const tops = [...document.querySelectorAll<HTMLElement>("body section, body .site-end")]
        .filter(el => !el.parentElement?.closest("section, .site-end"));
      prev.clear();
      blocks.forEach(bl => bl.riders.forEach(r => prev.set(r.el, r)));
      const seen = new Set<HTMLElement>();
      let n = 0;
      blocks = tops.map((el, i) => {
        const next = tops[i + 1];
        const top: Edge = el.matches(CURVED) ? { b: el.matches(ODD) } : null;
        const bottom: Edge = next && next.matches(CURVED) ? { b: next.matches(ODD) } : null;
        const r = el.getBoundingClientRect();
        const bw = top ? parseFloat(getComputedStyle(el).borderTopWidth || "0") : 0;
        const els: HTMLElement[] = [];
        collect(el, vw, vh, els);
        const riders = els.map(c => {
          seen.add(c);
          const old = prev.get(c);
          const cr = c.getBoundingClientRect();
          const oy = old ? old.y : 0, ox = old ? old.x : 0; // remove the current offset to get its resting place
          const i2 = n++;
          return {
            el: c, cx: cr.left - ox + cr.width / 2,
            dTop: Math.max(0, cr.top - oy - (r.top + bw)), dBottom: Math.max(0, r.bottom - (cr.bottom - oy)),
            y: oy, v: old ? old.v : 0, x: ox, vx: old ? old.vx : 0,
            k: 26 + rand(i2, 1) * 40, damp: 4.5 + rand(i2, 2) * 3.5,
            amp: 1.2 + rand(i2, 3) * 2.3, speed: 0.55 + rand(i2, 4) * 0.7, phase: rand(i2, 5) * Math.PI * 2,
          } satisfies Rider;
        });
        return { el, top, bottom, riders };
      });
      // anything that dropped out (removed or now too big) goes back to rest
      prev.forEach((r, el) => { if (!seen.has(el)) el.style.translate = ""; });
    };

    // the wave's height (in px, relative to its average) at screen x
    const heightAt = (x: number, edge: { b: boolean }) => {
      const off = edge.b ? b : a, wave = edge.b ? WAVE_B : WAVE_A, mean = edge.b ? MEAN_B : MEAN_A;
      const u = ((x - off) % w + w) % w / w * 24;
      const i = Math.floor(u), f = u - i;
      return (wave[i] + (wave[Math.min(24, i + 1)] - wave[i]) * f - mean) * curve / 60;
    };
    const pull = (d: number) => { const f = Math.max(0, 1 - d / REACH); return FAR + (1 - FAR) * f * f; };

    // move toward the target by the shortest way round, since the wave repeats every w pixels
    const toward = (cur: number, target: number, k: number) => {
      let d = (target - cur) % w;
      if (d > w / 2) d -= w; else if (d < -w / 2) d += w;
      return cur + d * k;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      if (fine.matches && mx >= 0 && now - lastMove < IDLE_MS) {
        const k = 1 - Math.exp(-dt * 3.2); // frame-rate independent ease
        a = toward(a, mx - CREST_A * w, k);
        b = toward(b, mx - CREST_B * w, k);
      } else {
        a -= (w / 22) * dt; // same drift speeds as the CSS fallback
        b += (w / 28) * dt;
      }
      a %= w; b %= w;
      root.style.setProperty("--wave-xa", `${a.toFixed(1)}px`);
      root.style.setProperty("--wave-xb", `${b.toFixed(1)}px`);

      const vh = innerHeight, t = now / 1000;
      for (const bl of blocks) {
        const r = bl.el.getBoundingClientRect();
        if (r.bottom < -150 || r.top > vh + 150) continue; // off screen
        for (const rd of bl.riders) {
          // where the waves want it, plus its own bob
          let ty = 0;
          if (bl.top) ty += heightAt(rd.cx, bl.top) * LIFT * pull(rd.dTop);
          if (bl.bottom) ty += heightAt(rd.cx, bl.bottom) * LIFT * pull(rd.dBottom);
          ty += Math.sin(t * rd.speed + rd.phase) * rd.amp;
          const tx = Math.sin(t * rd.speed * 0.6 + rd.phase * 1.7) * rd.amp * 0.5;
          // its own spring: each component catches up at its own pace, with a little overshoot
          rd.v += ((ty - rd.y) * rd.k - rd.v * rd.damp) * dt; rd.y += rd.v * dt;
          rd.vx += ((tx - rd.x) * rd.k - rd.vx * rd.damp) * dt; rd.x += rd.vx * dt;
          rd.el.style.translate = `${rd.x.toFixed(2)}px ${rd.y.toFixed(2)}px`;
        }
      }
    };

    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX; lastMove = performance.now(); } };
    const onLeave = () => { lastMove = -Infinity; };
    let measureT = 0;
    const later = () => { clearTimeout(measureT); measureT = window.setTimeout(measure, 200); };

    measure();
    const late = window.setTimeout(measure, 1200); // again once fonts and images have settled
    const ro = new ResizeObserver(later); // page height changes: content loaded, filters, accordions
    ro.observe(document.body);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    addEventListener("resize", later);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late); clearTimeout(measureT); ro.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      removeEventListener("resize", later);
      blocks.forEach(bl => bl.riders.forEach(r => { r.el.style.translate = ""; }));
      root.classList.remove("wave-js");
    };
  }, [path]);
  return null;
}
