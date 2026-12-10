"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import NetworkBackdrop from "./NetworkBackdrop";

export type StoryBiz = {
  name: string; slug: string; tag: string; summary: string; offers: string[]; connects: string[]; icon: ReactNode;
  brand?: { name: string; src: string; w: number; h: number };
  art?: { src: string; w: number; h: number };
  logo?: { src: string; w: number; h: number };
};

/**
 * The business list as a pinned scroll story, like the homepage network section:
 * the screen stays put while you scroll; Africa forms first (no business yet), then each stretch of
 * scrolling brings in the next business with a blast, replacing the one before it in place.
 *
 * Falls back to a normal stacked list for reduced motion and for screens too short to hold a card.
 */
const SEG = 85; // vh of scrolling per step (the intro + one per business)
const INTRO_SHARE = 0.4; // share of the animation (Africa forming, the first blast) played during the intro

const Name = ({ name }: { name: string }) => <>Yetu<span className="green-text">{name.slice(4)}</span></>;
const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;

function Card({ b, i, n, bySlug }: { b: StoryBiz; i: number; n: number; bySlug: Record<string, string> }) {
  return (
    <div className="wrap bz__inner">
      <div className="bz__body">
        <p className="ab-kicker"><span />{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {b.tag}</p>
        <h2><Name name={b.name} /></h2>
        <p className="bz__summary">{b.summary}</p>
        <h3 className="bz__label">What we offer</h3>
        <ul className="bz__offers">{b.offers.map(o => <li key={o}><Check />{o}</li>)}</ul>
        <div className="bz__connects">
          <span>Works with</span>
          {b.connects.map(c => <a key={c} href={`#${bySlug[c]}`} className="bz__chip">{c}</a>)}
        </div>
        <Link href={`/businesses/${b.slug}`} className="link bz__more">Visit {b.name} <i className="arrow" /></Link>
      </div>
      <div className="bz__visual" aria-hidden="true">
        <svg className="bz__bands" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice">
          <path d="M250 0h90L200 300h-90z" fill="url(#bzBand)" />
          <path d="M360 0h60L300 300h-60z" fill="url(#bzBand)" opacity=".6" />
        </svg>
        <div className="bz__glow" />
        {b.logo
          ? <Image className="bz__logo" src={b.logo.src} alt={`${b.name} logo`} width={b.logo.w} height={b.logo.h} unoptimized />
          : b.art
          ? <Image className="bz__art" src={b.art.src} alt="" width={b.art.w} height={b.art.h} sizes="(max-width: 900px) 80vw, 460px" />
          : <span className="bz__icon"><svg viewBox="0 0 24 24">{b.icon}</svg></span>}
        {b.brand && (
          <span className="bz__brand">
            <Image src={b.brand.src} alt="" width={b.brand.w} height={b.brand.h} unoptimized />
            <b>{b.brand.name}</b>
          </span>
        )}
        <span className="bz__wordmark"><Name name={b.name} /></span>
      </div>
    </div>
  );
}

export default function BizStory({ items }: { items: StoryBiz[] }) {
  const n = items.length;
  const hostRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1); // -1 = intro, Africa only
  const [pinned, setPinned] = useState(true);
  const [step, setStep] = useState(0); // 0..n, for the progress bar
  const bySlug = Object.fromEntries(items.map(b => [b.name, b.slug]));

  // intro plays the first part of the animation; the businesses share the rest
  const frameAt = useCallback((p: number) => {
    const seg = p * (n + 1);
    return seg < 1 ? seg * INTRO_SHARE : INTRO_SHARE + ((seg - 1) / n) * (1 - INTRO_SHARE);
  }, [n]);

  // pinned only when motion is welcome and the screen is tall enough for a card
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setPinned(!motion.matches && innerHeight >= 600);
    decide();
    addEventListener("resize", decide);
    return () => removeEventListener("resize", decide);
  }, []);

  // which business is on stage, from the scroll position
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      const run = r.height - innerHeight;
      const p = run <= 0 ? 0 : Math.min(1, Math.max(0, -r.top / run));
      const seg = p * (n + 1);
      setStep(Math.min(n, seg));
      setActive(Math.min(n - 1, Math.floor(seg) - 1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [n, pinned]);

  // "#yetufinance"-style links (chips, overview cards, other sections) scroll to the point where that
  // business is on stage; the browser's own anchor jump doesn't land reliably inside the pinned section
  useEffect(() => {
    if (!pinned) return;
    const host = hostRef.current;
    if (!host) return;
    const index = (hash: string) => items.findIndex(b => `#${b.slug}` === hash);
    const go = (i: number, smooth: boolean) => {
      const top = host.getBoundingClientRect().top + scrollY + ((i + 1.35) * SEG * innerHeight) / 100;
      scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const i = index(a.getAttribute("href") ?? "");
      if (i < 0) return;
      e.preventDefault();
      history.replaceState(null, "", `#${items[i].slug}`);
      go(i, true);
    };
    document.addEventListener("click", onClick);
    // typing or following a #business link while already on the page
    const onHash = () => { const i = index(location.hash); if (i >= 0) go(i, true); };
    addEventListener("hashchange", onHash);
    // arriving with a hash (e.g. from a card on another page): jump once the page has settled
    const start = index(location.hash);
    let timer = 0;
    let timer2 = 0;
    // jump once the page settles, then once more after late layout shifts (fonts, images)
    const jump = () => {
      clearTimeout(timer); clearTimeout(timer2);
      timer = window.setTimeout(() => go(start, false), 120);
      timer2 = window.setTimeout(() => go(start, false), 900);
    };
    if (start >= 0) { if (document.readyState === "complete") jump(); else addEventListener("load", jump, { once: true }); }
    return () => { document.removeEventListener("click", onClick); removeEventListener("hashchange", onHash); removeEventListener("load", jump); clearTimeout(timer); clearTimeout(timer2); };
  }, [items, pinned]);

  // a blast every time a new business arrives
  const prev = useRef(-1);
  useEffect(() => {
    if (pinned && active >= 0 && active !== prev.current) hostRef.current?.dispatchEvent(new Event("netblast"));
    prev.current = active;
  }, [active, pinned]);

  // keep the active chip in view in the scrolling chip row (phones)
  useEffect(() => {
    const row = rowRef.current, chip = active >= 0 ? row?.children[active] as HTMLElement | undefined : undefined;
    if (row && chip) row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <section
      ref={hostRef}
      className={"bz-list bz-story" + (pinned ? " bz-story--pinned" : "")}
      style={pinned ? { height: `calc(100vh + ${(n + 1) * SEG}vh)` } : undefined}
      data-netbg-host=""
      aria-label="Our businesses in detail"
    >
      <div className="bz-story__sticky">
        <NetworkBackdrop frameAt={frameAt} />

        <nav className="bz-nav" aria-label="Businesses">
          <div className="wrap">
            <div className="bz-nav__row" ref={rowRef}>
              {items.map((b, i) => (
                <a key={b.slug} href={`#${b.slug}`} className={i === active ? "active" : undefined}
                   aria-current={i === active ? "true" : undefined}>
                  Yetu<b>{b.name.slice(4)}</b>
                </a>
              ))}
            </div>
            {pinned && (
              <div className="bz-story__progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${(step / n).toFixed(4)})` }} />
              </div>
            )}
          </div>
        </nav>

        <div className="bz-story__stage">
          {pinned && (
            <div className={"bz-story__intro" + (active < 0 ? " is-active" : " is-past")}>
              <p className="eyebrow eyebrow--green">Eight Businesses</p>
              <h2>Scroll to meet the Yetu family</h2>
              <span className="bz-story__hint" aria-hidden="true"><i /></span>
            </div>
          )}
          {items.map((b, i) => (
            <article
              key={b.slug}
              id={pinned ? `${b.slug}-card` : b.slug}
              className={"bz" + (i % 2 ? " bz--flip" : "") + (pinned ? (i === active ? " is-active" : i < active ? " is-past" : " is-next") : "")}
              inert={pinned && i !== active ? true : undefined}
            >
              <Card b={b} i={i} n={n} bySlug={bySlug} />
            </article>
          ))}
        </div>
      </div>

      {/* shared gradient for the diagonal bands on every visual panel */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="bzBand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1fd760" stopOpacity=".5" />
            <stop offset="1" stopColor="#12b84a" stopOpacity=".06" />
          </linearGradient>
        </defs>
      </svg>
    </section>
  );
}
