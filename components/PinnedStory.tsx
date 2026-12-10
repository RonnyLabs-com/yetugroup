"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import NetworkBackdrop from "./NetworkBackdrop";

/**
 * A pinned scroll story on the 3D Africa network (same feel as the Businesses page):
 * the screen holds still while you scroll; the intro shows first while Africa forms, then each stretch
 * of scrolling brings the next card in with a blast, replacing the one before it.
 * Cards are rendered by the page (server) and passed in. Falls back to a stacked list for reduced
 * motion and short screens.
 */
const SEG = 85; // vh of scrolling per step (intro + one per card)
const INTRO_SHARE = 0.45;

type Props = {
  id?: string;
  label: string;
  intro: ReactNode;
  chips: { slug: string; label: ReactNode }[];
  cards: ReactNode[];
};

export default function PinnedStory({ id, label, intro, chips, cards }: Props) {
  const n = cards.length;
  const hostRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  const [pinned, setPinned] = useState(true);
  const [step, setStep] = useState(0);

  const frameAt = useCallback((p: number) => {
    const seg = p * (n + 1);
    return seg < 1 ? seg * INTRO_SHARE : INTRO_SHARE + ((seg - 1) / n) * (1 - INTRO_SHARE);
  }, [n]);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setPinned(!motion.matches && innerHeight >= 600);
    decide();
    addEventListener("resize", decide);
    return () => removeEventListener("resize", decide);
  }, []);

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

  const prev = useRef(-1);
  useEffect(() => {
    if (pinned && active >= 0 && active !== prev.current) hostRef.current?.dispatchEvent(new Event("netblast"));
    prev.current = active;
  }, [active, pinned]);

  // a chip scrolls to the point where its card is on stage
  const goTo = (i: number) => {
    const host = hostRef.current;
    if (!host) return;
    if (!pinned) { document.getElementById(chips[i].slug)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    scrollTo({ top: host.getBoundingClientRect().top + scrollY + ((i + 1.35) * SEG * innerHeight) / 100, behavior: "smooth" });
  };

  return (
    <section
      ref={hostRef}
      id={id}
      className={"pstory" + (pinned ? " pstory--pinned" : "")}
      style={pinned ? { height: `calc(100vh + ${(n + 1) * SEG}vh)` } : undefined}
      data-netbg-host=""
      aria-label={label}
    >
      <div className="pstory__sticky">
        <NetworkBackdrop frameAt={frameAt} />

        <div className="pstory__bar">
          <div className="wrap pstory__bar-inner">
            <div className="pstory__chips">
              {chips.map((c, i) => (
                <button type="button" key={c.slug} onClick={() => goTo(i)} className={i === active ? "active" : undefined}
                        aria-current={i === active ? "true" : undefined}>{c.label}</button>
              ))}
            </div>
            {pinned && <div className="pstory__progress" aria-hidden="true"><span style={{ transform: `scaleX(${(step / n).toFixed(4)})` }} /></div>}
          </div>
        </div>

        <div className="pstory__stage">
          <div className={"pstory__intro" + (pinned ? (active < 0 ? " is-active" : " is-past") : "")}>{intro}</div>
          {cards.map((card, i) => (
            <div key={chips[i].slug} id={pinned ? undefined : chips[i].slug}
                 className={"pstory__card" + (pinned ? (i === active ? " is-active" : i < active ? " is-past" : " is-next") : "")}
                 inert={pinned && i !== active ? true : undefined}>
              {card}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
