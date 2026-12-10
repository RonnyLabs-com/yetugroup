import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import HeroShape from "@/components/HeroShape";
import SiteEnd from "@/components/SiteEnd";
import Tilt from "@/components/Tilt";
import PinnedStory from "@/components/PinnedStory";
import { IMPACT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Impact · Yetu Group",
  description:
    "How Yetu Group creates lasting value for Africa: jobs and skills, financial inclusion, small businesses, cleaner mobility and digital access.",
};

const Arrow = () => <i className="arrow" />;

const PILLAR_TEXT: Record<string, string> = {
  People: "Good jobs, practical skills and real opportunity, for the people we hire and the communities we serve.",
  Economy: "Stronger small businesses, local suppliers and more money kept and grown in African economies.",
  Africa: "Services that are inclusive, sustainable and built to last, for this generation and the next.",
};

const THEMES = [
  { title: "Jobs & Skills", text: "Every Yetu business creates work: engineers and designers, drivers and riders, agents, merchants and support teams.",
    points: ["Hiring locally first", "Training and apprenticeships at YetuLabs", "Fair pay and safe working conditions"],
    by: ["YetuLabs", "YetuMobility", "YetuCommerce"],
    icon: <><circle cx="12" cy="7" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2" /><path d="M16 3.5 19 5M8 3.5 5 5" /></> },
  { title: "Financial Inclusion", text: "Simple, affordable ways to pay, save and borrow for people and small businesses the old system left out.",
    points: ["Wallets that work on any phone", "Small savings and fair credit", "Clear, low fees"],
    by: ["YetuFinance", "YetuAuth"],
    icon: <><path d="M4 8h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11" /><path d="M15 12h6v4h-6a2 2 0 0 1 0-4z" /></> },
  { title: "Small Business Growth", text: "Tools that help small and growing businesses reach customers, get paid and grow, online and offline.",
    points: ["Selling online with YetuCommerce", "Advertising that small budgets can afford", "Access to finance and investment"],
    by: ["YetuCommerce", "YetuMedia", "YetuVentures"],
    icon: <><path d="M3 9.5 4.5 4h15L21 9.5" /><path d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M5 12v8h14v-8M10 20v-5h4v5" /></> },
  { title: "Cleaner, Safer Mobility", text: "Moving people and goods safely while cutting emissions and congestion in fast-growing cities.",
    points: ["Safety features on every trip", "Moving towards electric vehicles", "Smarter routes, less wasted fuel"],
    by: ["YetuMobility", "YetuCabs"],
    icon: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" /><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" /></> },
  { title: "Digital Access", text: "Technology designed for how Africa connects, so more people can use digital services with confidence.",
    points: ["Light apps for any phone and network", "One secure Yetu account", "Help and support in local languages"],
    by: ["YetuLabs", "YetuAuth"],
    icon: <><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18.5h2" /><path d="M9.5 9.5a3.5 3.5 0 0 1 5 0M8 7.5a6 6 0 0 1 8 0" /></> },
];

// the UN Sustainable Development Goals our work contributes to
const SDGS = [
  { n: 1, title: "No Poverty" },
  { n: 4, title: "Quality Education" },
  { n: 5, title: "Gender Equality" },
  { n: 8, title: "Decent Work & Economic Growth" },
  { n: 9, title: "Industry, Innovation & Infrastructure" },
  { n: 10, title: "Reduced Inequalities" },
  { n: 11, title: "Sustainable Cities & Communities" },
  { n: 13, title: "Climate Action" },
];

const TRACK = [
  { title: "People reached", text: "Customers using Yetu services, and how their lives get easier." },
  { title: "Jobs created", text: "Direct jobs at Yetu and the work our platforms make possible." },
  { title: "Businesses supported", text: "Small businesses selling, getting paid and growing with us." },
  { title: "Carbon cut", text: "Emissions avoided through cleaner transport and smarter operations." },
];

const COMMIT = [
  { title: "Hire and grow locally", text: "Build teams in the communities we serve, with clear paths to grow." },
  { title: "Include everyone", text: "Design for women, young people, rural areas and people with disabilities." },
  { title: "Protect people’s data", text: "Keep customers safe, private and in control of their information." },
  { title: "Reduce our footprint", text: "Cut waste and emissions across our offices, fleets and suppliers." },
];

export default function Impact() {
  return (
    <>
      <Nav />

      {/* hero */}
      <section className="hero hero--page">
        <div className="hero__media" aria-hidden="true">
          <div className="hero--page__photo" style={{ backgroundImage: "url(/assets/frames/f25.jpg)" }} />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <HeroShape />
        <div className="wrap hero__content">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Our Impact</span></nav>
          <p className="eyebrow eyebrow--green">Our Impact</p>
          <h1>Creating Lasting<br />Value for Africa</h1>
          <p className="hero__lead">Every Yetu business is built to do two things at once: serve its customers well, and leave people, economies and communities better off.</p>
          <div className="hero__actions">
            <a href="#themes" className="btn btn--green">See Where We Make a Difference <Arrow /></a>
            <a href="#commitments" className="btn btn--ghost">Our Commitments</a>
          </div>
        </div>
      </section>

      {/* pillars */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Why It Matters</p>
            <h2>Impact Built Into the Business</h2>
            <p className="muted">For Yetu Group, impact isn’t a side project. It comes from the everyday work of eight businesses serving real needs.</p>
          </div>
          <div className="im-pillars">
            {IMPACT.map((p, i) => (
              <Tilt className="im-pillar" key={p.title}>
                <span className="im-pillar__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="im-pillar__icon"><svg viewBox="0 0 24 24">{p.icon}</svg></span>
                <h3>{p.title}</h3>
                <p className="im-pillar__tag">{p.text}</p>
                <p>{PILLAR_TEXT[p.title]}</p>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* impact themes: pinned Africa scroll story */}
      <PinnedStory
        id="themes"
        label="Where we make a difference"
        intro={<>
          <p className="eyebrow eyebrow--green">Where We Make a Difference</p>
          <h2>Five Ways Yetu Changes Everyday Life</h2>
          <p>Each one comes from the work our businesses already do.</p>
          <span className="bz-story__hint" aria-hidden="true"><i /></span>
        </>}
        chips={THEMES.map(t => ({ slug: "impact-" + t.title.toLowerCase().replace(/[^a-z]+/g, "-"), label: t.title }))}
        cards={THEMES.map((t, i) => (
          <div className="wrap pr pr--area" key={t.title}>
            <div className="pr__visual">
              <span className="pr__ring" /><span className="pr__ring pr__ring--2" />
              <div className="pr__glow" />
              <span className="pr__orb"><svg viewBox="0 0 24 24">{t.icon}</svg></span>
              <span className="pr__badge">Impact {String(i + 1).padStart(2, "0")}</span>
              <span className="pr__big" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="pr__body">
              <p className="ab-kicker"><span />{String(i + 1).padStart(2, "0")} / {String(THEMES.length).padStart(2, "0")} · Our impact</p>
              <h2>{t.title}</h2>
              <p className="pr__text">{t.text}</p>
              <ul className="pr__points">{t.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              <p className="pr__label">Who makes it happen</p>
              <div className="pr__uses">{t.by.map(b => <span key={b} className="in-owner">{b}</span>)}</div>
            </div>
          </div>
        ))}
      />

      {/* SDGs */}
      <section className="section im-sdg-sec">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Global Goals</p>
            <h2>Working Towards the <span className="green-text">UN Sustainable Development Goals</span></h2>
            <p className="muted">Our businesses contribute to eight of the seventeen goals the world has set for 2030.</p>
          </div>
          <div className="im-sdgs">
            {SDGS.map(g => (
              <Tilt className="im-sdg" key={g.n}>
                <span className="im-sdg__n">{g.n}</span>
                <small>Goal {g.n}</small>
                <b>{g.title}</b>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* commitments + what we track */}
      <section className="section ab-alt" id="commitments">
        <div className="wrap im-commit">
          <div>
            <p className="ab-kicker"><span />Our Commitments</p>
            <h2>How We Hold Ourselves to Account</h2>
            <div className="im-commit__list">
              {COMMIT.map(c => (
                <div className="in-principle" key={c.title}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  <div><h3>{c.title}</h3><p>{c.text}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="im-track">
            <p className="ab-kicker"><span />What We Track</p>
            <h2>Measuring What Matters</h2>
            <p className="muted im-track__lead">As Yetu grows, we track our impact in four areas and will share what we learn.</p>
            <ol className="im-track__list">
              {TRACK.map((t, i) => (
                <li key={t.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{t.title}</h3><p>{t.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* partner for impact */}
      <section className="section">
        <div className="wrap">
          <div className="im-partner">
            <div>
              <p className="ab-kicker"><span />Partner for Impact</p>
              <h2>Let’s Do More, Together</h2>
              <p>We work with governments, NGOs, universities and investors who want to reach more people across Africa. If that’s you, let’s talk.</p>
            </div>
            <div className="hero__actions">
              <Link href="/contact?topic=partnership" className="btn btn--green">Partner With Us <Arrow /></Link>
              <Link href="/businesses" className="btn btn--ghost">Our Businesses</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
