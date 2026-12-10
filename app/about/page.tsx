import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import HeroShape from "@/components/HeroShape";
import NetworkLoop from "@/components/NetworkLoop";
import SiteEnd from "@/components/SiteEnd";
import { BUSINESSES } from "@/lib/content";
import { DETAILS } from "@/lib/businesses";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us · Yetu Group",
  description:
    "Yetu Group is a homegrown African group building technology, services and real-world solutions across finance, commerce, mobility, property, media and travel.",
};

const Arrow = () => <i className="arrow" />;

const AT_A_GLANCE = [
  { value: "8", label: "Businesses under one group" },
  { value: "1", label: "Shared technology engine: YetuLabs" },
  { value: "Nairobi", label: "Headquarters, Kenya" },
  { value: "Africa", label: "Built here, made for the world" },
];

const PILLARS = [
  {
    title: "Our Mission",
    text: "To build businesses that solve real, everyday needs for African people and enterprises, using technology, partnership and disciplined execution.",
    icon: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  },
  {
    title: "Our Vision",
    text: "A connected Africa where people can live, work, shop, move and grow with services that are trusted, affordable and world-class.",
    icon: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  },
  {
    title: "Our Purpose",
    text: "“Yetu” means “ours”. We exist to create value that stays with the communities we serve: jobs, skills, ownership and opportunity.",
    icon: <><path d="M12 21s-7.5-4.6-9.3-9.5C1.4 7.9 3.7 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.5 0 5.8 3.4 4.5 7C19.5 16.4 12 21 12 21z" /></>,
  },
];

const VALUES = [
  { title: "People First", text: "We design for the people we serve and grow the people we work with.", icon: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20v-1a6.5 6.5 0 0 0-4-6" /></> },
  { title: "Innovation", text: "We use technology to make things simpler, faster and more accessible.", icon: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" /></> },
  { title: "Integrity", text: "We do what we say, protect trust and act responsibly in every market.", icon: <><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></> },
  { title: "Excellence", text: "We hold ourselves to world-class standards in what we build and deliver.", icon: <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" /> },
  { title: "Partnership", text: "We grow further together with founders, investors, governments and communities.", icon: <><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" /><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a3.5 3.5 0 0 1 4.4-.4l.5.3a3 3 0 0 0 2.1.4L21 6" /><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8" /></> },
  { title: "Long-Term Thinking", text: "We build patiently, reinvest wisely and plan for generations, not quarters.", icon: <><circle cx="12" cy="12" r="9.5" /><path d="M12 6.5V12l3.5 2" /></> },
];

const MODEL = [
  { title: "Shared Technology", text: "YetuLabs builds the software, AI and platforms every business runs on." },
  { title: "Shared Capital", text: "Group capital and YetuVentures back new ideas and help proven ones scale." },
  { title: "Shared Talent", text: "One culture and one talent pool, with people moving and growing across businesses." },
  { title: "Shared Customers", text: "One trusted Yetu identity across finance, commerce, mobility and more." },
];

const JOURNEY = [
  { step: "01", title: "The Idea", text: "Yetu Group starts in Nairobi with a simple belief: Africa’s next great businesses should be built by Africans, for Africans." },
  { step: "02", title: "YetuLabs", text: "We build our technology and innovation engine first, so every business we start is digital from day one." },
  { step: "03", title: "A Diversified Group", text: "Finance, commerce, mobility, property, media and travel join the group, each solving an everyday need." },
  { step: "04", title: "Across Africa & Beyond", text: "We grow across the continent with partners who share our long-term view, and take African solutions to the world." },
];

const STATS = [
  { value: "8", label: "Businesses", icon: <><circle cx="12" cy="7" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2" /><circle cx="4.5" cy="9" r="2" /><circle cx="19.5" cy="9" r="2" /><path d="M1.5 18v-1a3.5 3.5 0 0 1 4-3.4M22.5 18v-1a3.5 3.5 0 0 0-4-3.4" /></> },
  { value: "Across", label: "East Africa", icon: <><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c2.6 2.6 4 6 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-6-4-9.5s1.4-6.9 4-9.5z" /></> },
  { value: "100%", label: "Innovation Driven", icon: <><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" /></> },
  { value: "A Better", label: "Tomorrow", icon: <><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" /><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a3.5 3.5 0 0 1 4.4-.4l.5.3a3 3 0 0 0 2.1.4L21 6" /><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8" /></> },
];

// the group structure: each company with its logo (if it has one) and the products it runs
const ORG = BUSINESSES.map(b => ({ ...b, slug: DETAILS[b.name].slug, logo: DETAILS[b.name].logo, products: DETAILS[b.name].products ?? [] }));

/** "YetuFinance" -> Yetu + Finance, with the second half in green */
const BrandName = ({ name }: { name: string }) =>
  name.startsWith("Yetu") ? <>Yetu<span className="green-text">{name.slice(4)}</span></> : <>{name}</>;

export default function About() {
  return (
    <>
      <Nav />

      {/* page hero */}
      <section className="hero hero--page">
        <div className="hero__media" aria-hidden="true"><div className="hero--page__photo" /></div>
        <div className="hero__shade" aria-hidden="true" />
        <HeroShape />
        <div className="wrap hero__content">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">About Us</span></nav>
          <p className="eyebrow eyebrow--green">About Yetu Group</p>
          <h1>Built for us.<br />Made for the world.</h1>
          <p className="hero__lead">We are a homegrown African group building the technology, services and businesses that improve how people live, work, shop, move and connect.</p>
          <div className="hero__actions">
            <a href="#story" className="btn btn--green">Our Story <Arrow /></a>
            <a href="#leadership" className="btn btn--ghost">Meet Our Founder</a>
          </div>
        </div>
      </section>

      {/* story + at a glance */}
      <section className="section" id="story">
        <div className="wrap ab-story">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2>An African Group with a Global Vision</h2>
          </div>
          <div className="ab-story__text">
            <p>Yetu Group was founded on a simple idea: the solutions Africa needs are best built by people who understand Africa. “Yetu” means “ours” in Swahili, and that sense of shared ownership shapes everything we do.</p>
            <p>We are building one group of businesses that work together across technology, financial services, retail, mobility, real estate, media, travel and investment. Each business solves a real, everyday need. Together they form an ecosystem that is greater than its parts.</p>
            <p>Our technology engine, YetuLabs, sits at the centre, building the software, AI and digital platforms that let every Yetu business move faster, serve customers better and grow from Nairobi to the rest of the continent and beyond.</p>
          </div>
        </div>
        <div className="wrap">
          <dl className="ab-glance">
            {AT_A_GLANCE.map(s => (
              <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* mission / vision / purpose */}
      <section className="section ab-alt">
        <div className="wrap">
          <div className="ab-head">
            <p className="eyebrow">What Drives Us</p>
            <h2>Mission, Vision &amp; Purpose</h2>
          </div>
          <div className="ab-pillars">
            {PILLARS.map(p => (
              <article className="ab-card" key={p.title}>
                <svg viewBox="0 0 24 24">{p.icon}</svg>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* values */}
      <section className="section" id="values">
        <div className="wrap split">
          <div className="split__intro">
            <p className="eyebrow">Our Values</p>
            <h2>The Principles We Build By</h2>
            <p className="muted">Six values guide how we hire, build, partner and serve, in every business and every market.</p>
          </div>
          <div className="ab-values">
            {VALUES.map(v => (
              <div className="ab-value" key={v.title}>
                <svg viewBox="0 0 24 24">{v.icon}</svg>
                <div><h3>{v.title}</h3><p>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* operating model */}
      <section className="ab-model">
        <div className="wrap">
          <div className="ab-head ab-head--light">
            <span className="bar" />
            <p className="eyebrow eyebrow--light">How We Work</p>
            <h2>One Group. Many Businesses. <span className="green">Shared Strength.</span></h2>
            <p>Every Yetu business is focused on its own customers, but none of them starts from zero. They share the foundations below.</p>
          </div>
          <ol className="ab-model__grid">
            {MODEL.map((m, i) => (
              <li key={m.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{m.title}</h3><p>{m.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* group structure: parent → companies → products */}
      <section className="section org-sec" id="businesses">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Our Structure</p>
            <h2>One Group, Eight Companies</h2>
            <p className="muted">Yetu Group is the parent company. Each Yetu company runs its own products and brands, all built on one shared platform.</p>
          </div>

          <ul className="org-legend" aria-hidden="true">
            <li><span className="org-legend__dot org-legend__dot--root" />Parent company</li>
            <li><span className="org-legend__dot" />Companies</li>
            <li><span className="org-legend__dot org-legend__dot--prod" />Products &amp; brands</li>
          </ul>

          <div className="org">
            <div className="org__root">
              <div className="org__root-card">
                <Image src="/brand/yetu-mark-3d.svg" alt="Yetu Group logo" width={580} height={450} unoptimized />
                <div>
                  <small>Parent company</small>
                  <b>Yetu<span className="green-text"> Group</span></b>
                  <span>Nairobi, Kenya</span>
                </div>
              </div>
            </div>

            <ol className="org__companies">
              {ORG.map(c => (
                <li className="org__col" key={c.name}>
                  <Link href={`/businesses/${c.slug}`} className={"org__co" + (c.logo ? " org__co--logo" : "")}>
                    <span className="org__co-mark">
                      {c.logo
                        ? <Image src={c.logo.src} alt={`${c.name} logo`} width={c.logo.w} height={c.logo.h} unoptimized />
                        : <span className="ab-biz__icon"><svg viewBox="0 0 24 24">{c.icon}</svg></span>}
                    </span>
                    <b><BrandName name={c.name} /></b>
                    <small>{c.tag}</small>
                  </Link>
                  {c.products.length > 0 && (
                    <ul className="org__products">
                      {c.products.map(p => (
                        <li className="org__prod" key={p.name}>
                          <span className="org__prod-mark">
                            {p.logo
                              ? <Image src={p.logo.src} alt={`${p.name} logo`} width={p.logo.w} height={p.logo.h} unoptimized />
                              : <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="8" width="14" height="10" rx="3" /><path d="M12 4v4M9 18v3M15 18v3" /><circle cx="9.5" cy="13" r="1.4" /><circle cx="14.5" cy="13" r="1.4" /></svg>}
                          </span>
                          <span><b>{p.name}</b><small>{p.kind}</small></span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <p className="org-note">Products and brands are added here as each company launches them.</p>
        </div>
      </section>

      {/* YetuLabs */}
      <section className="ab-labs-wrap">
        <div className="wrap">
          <div className="ab-labs">
            <div className="ab-labs__body">
              <p className="ab-kicker"><span />Our Innovation Arm</p>
              <h2>Yetu<span className="green">Labs</span></h2>
              <p className="ab-labs__sub">Technology for a Smarter Africa</p>
              <p>YetuLabs is the technology and innovation arm of Yetu Group, building powerful digital solutions, advanced AI systems and robust platforms that power our businesses.</p>
              <Link href="/innovation" className="btn btn--green btn--sm btn--pill">Explore YetuLabs <Arrow /></Link>
            </div>
            <div className="ab-labs__art" aria-hidden="true">
              <svg className="ab-labs__bands" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice">
                <defs>
                  <linearGradient id="labsBand" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#1fd760" stopOpacity=".55" />
                    <stop offset="1" stopColor="#12b84a" stopOpacity=".08" />
                  </linearGradient>
                </defs>
                <path d="M250 0h90L200 300h-90z" fill="url(#labsBand)" />
                <path d="M360 0h60L300 300h-60z" fill="url(#labsBand)" opacity=".6" />
              </svg>
              <div className="ab-labs__glow" />
              <Image className="ab-labs__mark" src="/brand/yetu-mark-3d.svg" alt="" width={580} height={450} unoptimized />
              <Image className="ab-labs__robot" src="/assets/yetulabs-robot.png" alt="" width={1100} height={832} sizes="(max-width: 900px) 90vw, 520px" />
            </div>
          </div>
        </div>
      </section>

      {/* impact */}
      <section className="ab-impact" id="impact">
        <NetworkLoop className="ab-impact__video" />
        <div className="ab-impact__shade" aria-hidden="true" />
        <div className="wrap ab-impact__inner">
          <div className="ab-impact__intro">
            <p className="ab-kicker"><span />Our Impact</p>
            <h2>Innovating for a Brighter Africa</h2>
            <p className="ab-impact__lead">Through our diversified businesses, we are creating opportunities, driving digital transformation and contributing to a more prosperous Africa.</p>
            <a href="#journey" className="btn btn--green btn--sm btn--pill">Our Journey <Arrow /></a>
          </div>
          <ul className="ab-stats">
            {STATS.map(st => (
              <li key={st.label}>
                <svg viewBox="0 0 24 24">{st.icon}</svg>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* journey */}
      <section className="section ab-alt" id="journey">
        <div className="wrap">
          <div className="ab-head">
            <p className="eyebrow">Our Journey</p>
            <h2>From an Idea in Nairobi to a Group for Africa</h2>
          </div>
          <ol className="ab-timeline">
            {JOURNEY.map(j => (
              <li key={j.step}><span className="ab-timeline__dot">{j.step}</span><h3>{j.title}</h3><p>{j.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* leadership */}
      <section className="section" id="leadership">
        <div className="wrap">
          <div className="ab-head">
            <p className="eyebrow">Leadership</p>
            <h2>Led by Our Founder</h2>
          </div>
          <article className="ab-founder">
            <div className="ab-leader__photo">
              <Image src="/assets/team/ronny-ohawa.jpg" alt="Ronny Ohawa, Founder and Group CEO of Yetu Group" fill sizes="(max-width: 900px) 300px, 320px" />
            </div>
            <div className="ab-founder__body">
              <p className="ab-kicker"><span />Founder &amp; Group CEO</p>
              <h3>Ronny Ohawa</h3>
              <blockquote>“Yetu means ours. I started Yetu Group to build the businesses Africa deserves: made here, owned here and good enough for the whole world.”</blockquote>
              <p>Ronny founded Yetu Group and leads the group’s strategy, its businesses and YetuLabs, its technology and innovation arm. He is building the group from Nairobi with a long-term view: one connected ecosystem of businesses that solve everyday needs for people across Africa.</p>
              <Link href="/contact" className="link">Get in Touch <Arrow /></Link>
            </div>
          </article>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
