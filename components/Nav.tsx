"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Link from "next/link";

const LINKS = [
  ["/", "Home"], ["/about", "About"], ["/businesses", "Businesses"], ["/innovation", "Innovation"],
  ["/impact", "Impact"], ["/careers", "Careers"], ["/contact", "Contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 20);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`} id="nav">
      <div className="wrap nav__inner">
        <Logo />
        <nav className="nav__links" id="navLinks">
          {LINKS.map(([href, label]) => (
            <Link key={label} href={href} className={href === path || (href.length > 1 && path.startsWith(href + "/")) ? "active" : undefined} onClick={close}>{label}</Link>
          ))}
          <div className="nav__menu-cta">
            <Link href="/contact?topic=partnership" className="btn btn--ghost btn--sm" onClick={close}>Partner With Us</Link>
            <Link href="/contact?topic=investors" className="btn btn--green btn--sm" onClick={close}>Invest</Link>
          </div>
        </nav>
        <div className="nav__cta">
          <Link href="/contact?topic=partnership" className="btn btn--ghost btn--sm">Partner With Us</Link>
          <Link href="/contact?topic=investors" className="btn btn--green btn--sm">Invest</Link>
        </div>
        <button className="nav__burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
