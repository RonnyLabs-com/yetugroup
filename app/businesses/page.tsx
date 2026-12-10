import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import HeroShape from "@/components/HeroShape";
import SiteEnd from "@/components/SiteEnd";
import BizStory from "@/components/BizStory";
import EcoMap from "@/components/EcoMap";
import { BUSINESSES } from "@/lib/content";
import { DETAILS } from "@/lib/businesses";

export const metadata: Metadata = {
  title: "Our Businesses · Yetu Group",
  description:
    "Eight Yetu businesses across technology, finance, commerce, mobility, property, media, travel and investment, connected by one shared platform.",
};

const Arrow = () => <i className="arrow" />;

const LIST = BUSINESSES.map(b => ({ ...b, ...DETAILS[b.name] }));
const byName = Object.fromEntries(LIST.map(b => [b.name, b]));

const GLANCE = [
  { value: "8", label: "Businesses in one group" },
  { value: "7", label: "Sectors of everyday life" },
  { value: "1", label: "Shared platform: YetuLabs" },
  { value: "Nairobi", label: "Where it all started" },
];

const BrandName = ({ name }: { name: string }) => <>Yetu<span className="green-text">{name.slice(4)}</span></>;

// YetuLabs at the centre, the other seven orbit it
const HUB = LIST[0];
const RING = LIST.slice(1);

const JOURNEY = [
  { by: "YetuAuth", title: "Sign in once", text: "One secure Yetu account for every service.", icon: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /><circle cx="12" cy="16" r="1.3" /></> },
  { by: "YetuFinance", title: "Pay", text: "Top up the wallet and pay in a tap.", icon: byName.YetuFinance.icon },
  { by: "YetuCommerce", title: "Shop", text: "Order what you need from trusted sellers.", icon: byName.YetuCommerce.icon },
  { by: "YetuMobility", title: "Get it delivered", text: "Your order, or you, moved across the city.", icon: byName.YetuMobility.icon },
  { by: "YetuTravel", title: "Go further", text: "Book the next trip with the same account.", icon: byName.YetuTravel.icon },
];

export default function Businesses() {
  return (
    <>
      <Nav />

      {/* hero */}
      <section className="hero hero--page">
        <div className="hero__media" aria-hidden="true">
          <div className="hero--page__photo" style={{ backgroundImage: "url(/assets/frames/f09.jpg)" }} />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <HeroShape />
        <div className="wrap hero__content">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Our Businesses</span></nav>
          <p className="eyebrow eyebrow--green">Our Businesses</p>
          <h1>Eight Businesses.<br />One Ecosystem.</h1>
          <p className="hero__lead">From technology to everyday services, every Yetu business solves a real need, and together they make life simpler for people across Africa.</p>
          <div className="hero__actions">
            <a href="#yetulabs" className="btn btn--green">Explore Our Businesses <Arrow /></a>
            <a href="#ecosystem" className="btn btn--ghost">How They Connect</a>
          </div>
        </div>
      </section>

      {/* intro */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">One Group</p>
            <h2>Built Around Everyday Life</h2>
            <p className="muted">Each business focuses on its own customers, but none of them starts from zero. They share technology, capital, talent and one trusted Yetu identity.</p>
          </div>
          <dl className="ab-glance">
            {GLANCE.map(s => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
          </dl>
          <div className="bz-overview">
            {LIST.map((b, i) => (
              <a href={`#${b.slug}`} className="bz-overview__item" key={b.name}>
                <span className="bz-overview__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ab-biz__icon"><svg viewBox="0 0 24 24">{b.icon}</svg></span>
                <span><b><BrandName name={b.name} /></b><small>{b.tag}</small></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* business by business: pinned scroll story on the Africa network */}
      <BizStory items={LIST.map(b => ({
        name: b.name, slug: b.slug, tag: b.tag, summary: b.summary, offers: b.offers, connects: b.connects,
        icon: b.icon, brand: b.brand, art: b.art, logo: b.logo,
      }))} />

      {/* ecosystem */}
      <section className="eco-sec" id="ecosystem">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">How They Connect</p>
            <h2>One Platform at the <span className="green-text">Centre</span></h2>
            <p className="muted">YetuLabs builds the shared technology, data and identity every Yetu business runs on. Point at a business to see who it works with.</p>
          </div>
          <EcoMap
            hub={{ name: HUB.name, slug: HUB.slug, tag: HUB.tag, summary: HUB.summary, connects: HUB.connects, icon: HUB.icon }}
            ring={RING.map(b => ({ name: b.name, slug: b.slug, tag: b.tag, summary: b.summary, connects: b.connects, icon: b.icon }))}
          />

          <div className="journey">
            <div className="journey__head">
              <h3>One Yetu account, one smooth day</h3>
              <p className="muted">How the businesses work together for one customer.</p>
            </div>
            <ol className="journey__steps">
              {JOURNEY.map((j, i) => (
                <li key={j.title} style={{ ["--i" as string]: i }}>
                  <span className="journey__icon"><svg viewBox="0 0 24 24">{j.icon}</svg></span>
                  <small>{j.by}</small>
                  <b>{j.title}</b>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
