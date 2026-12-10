import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import HeroShape from "@/components/HeroShape";
import SiteEnd from "@/components/SiteEnd";
import Tilt from "@/components/Tilt";
import PinnedStory from "@/components/PinnedStory";

export const metadata: Metadata = {
  title: "Innovation · Yetu Group",
  description:
    "YetuLabs is the technology and innovation arm of Yetu Group: AI, digital identity, platforms, mobility tech and robotics built for Africa.",
};

const Arrow = () => <i className="arrow" />;

const GLANCE = [
  { value: "1", label: "Innovation arm: YetuLabs" },
  { value: "8", label: "Businesses it powers" },
  { value: "6", label: "Focus areas" },
  { value: "Nairobi", label: "Home of YetuLabs" },
];

const FOCUS = [
  { title: "AI & Data", uses: ["YetuFinance", "YetuCommerce", "YetuMedia"], text: "Machine learning, analytics and automation that help every business decide faster and serve customers better.",
    icon: <><path d="M9 3h6M12 3v3" /><rect x="4" y="6" width="16" height="13" rx="3" /><circle cx="9" cy="12" r="1.5" /><circle cx="15" cy="12" r="1.5" /><path d="M9 16h6M2 11v3M22 11v3" /></> },
  { title: "Digital Identity", uses: ["All eight businesses"], text: "YetuAuth: secure sign-in and verified identity, so one account works across every Yetu service.",
    icon: <><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" /><rect x="9" y="10" width="6" height="5" rx="1" /><path d="M10 10V8.5a2 2 0 0 1 4 0V10" /></> },
  { title: "Platforms & Cloud", uses: ["All eight businesses"], text: "Shared, scalable platforms, payment rails and APIs that let a new Yetu business launch in weeks, not years.",
    icon: <><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4 4 0 0 1-.5 7.97" /><path d="M12 12v9M8.5 17.5 12 21l3.5-3.5" /></> },
  { title: "Mobile-First Products", uses: ["YetuCommerce", "YetuFinance", "YetuTravel"], text: "Apps designed for how Africa connects: fast, light and reliable on any phone and any network.",
    icon: <><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18.5h2" /><path d="M10 7h4M10 10h4M10 13h2" /></> },
  { title: "Mobility & IoT", uses: ["YetuMobility", "YetuCabs"], text: "Connected vehicles, smart logistics and the technology behind YetuCabs and YetuMobility.",
    icon: <><path d="M3 15v-3l2-5a2 2 0 0 1 2-1.3h9.5a2 2 0 0 1 1.7 1L21 12v3a1 1 0 0 1-1 1h-1.2M3 15a1 1 0 0 0 1 1h1.2M9 16h6" /><circle cx="7" cy="16.5" r="2" /><circle cx="17" cy="16.5" r="2" /><path d="M12 2v2M8.5 3.2l1 1.6M15.5 3.2l-1 1.6" /></> },
  { title: "Robotics & Emerging Tech", uses: ["YetuLabs research"], text: "Research into robotics, automation and the next wave of technology, built and tested in Africa.",
    icon: <><rect x="5" y="8" width="14" height="10" rx="3" /><path d="M12 4v4M9 18v3M15 18v3" /><circle cx="9.5" cy="13" r="1.4" /><circle cx="14.5" cy="13" r="1.4" /><circle cx="12" cy="3" r="1" /></> },
];

const BUILT = [
  { name: "YetuAuth", kind: "Group platform", text: "One secure account and sign-in for every Yetu service. Owned and run by YetuLabs, used by all eight businesses.",
    owner: "YetuLabs", ownerHref: "/businesses/yetulabs", built: "Shared by every business",
    points: ["One account across every Yetu service", "Secure, multi-factor sign-in", "Verified identity for payments and bookings"],
    src: "/brand/yetuauth-mark-3d.svg", w: 700, h: 815 },
  { name: "YetuCabs", kind: "Mobility product", text: "The rides app and driver platform. A YetuMobility product, built on YetuLabs technology.",
    owner: "YetuMobility", ownerHref: "/businesses/yetumobility", built: "Built on YetuLabs",
    points: ["Rider app and driver app", "Live trip tracking and safety tools", "Cashless payments with YetuFinance"],
    src: "/brand/yetucabs-mark-3d.svg", w: 990, h: 750 },
  { name: "YetuLabs Robotics", kind: "Research", text: "Legged robots and automation for inspection, logistics and safety. Research by YetuLabs.",
    owner: "YetuLabs", ownerHref: "/businesses/yetulabs", built: "In research",
    points: ["Legged robots for hard-to-reach places", "Autonomous navigation and sensing", "Pilots in inspection, logistics and safety"],
    src: "/assets/yetulabs-robot.png", w: 1100, h: 832, photo: true },
];

const MODEL = [
  { title: "The businesses own the products", text: "Each Yetu business owns its brand, customers, operations and results. YetuMobility owns YetuCabs; YetuFinance owns its payments products.",
    icon: <><path d="M3 21h18M5 21V9l7-5 7 5v12" /><path d="M9 21v-6h6v6" /></> },
  { title: "YetuLabs owns the shared platform", text: "YetuLabs owns and runs what every business shares: YetuAuth, payments and data systems, AI tools and cloud. It also does the research.",
    icon: <><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01" /></> },
  { title: "Together they ship", text: "A YetuLabs team builds each product for its business on the shared platform, so new products launch faster and work together.",
    icon: <><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" /></> },
];

const FLOW = [
  { by: "The business", text: "decides what customers need" },
  { by: "YetuLabs", text: "builds it on the shared platform" },
  { by: "The business", text: "launches and runs it" },
];

const PROCESS = [
  { title: "Discover", lead: "The business and YetuLabs", text: "Start with a real problem, close to the people who face it every day.",
    points: ["Spend time with customers and frontline teams", "Find the problem worth solving", "Agree what success looks like"],
    icon: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /><path d="M8.5 11a2.5 2.5 0 0 1 2.5-2.5" /></> },
  { title: "Design", lead: "YetuLabs", text: "Prototype quickly, test with real users and keep what works.",
    points: ["Sketch and prototype in days, not months", "Test early with real users", "Keep what works, drop what doesn’t"],
    icon: <><path d="M12 19 19 12l3 3-7 7z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18z" /><path d="m2 2 7.6 7.6" /><circle cx="11" cy="11" r="2" /></> },
  { title: "Build", lead: "YetuLabs", text: "Engineer secure, scalable products on the shared Yetu platform.",
    points: ["Build on YetuAuth, payments and data", "Security and privacy from day one", "Ship in small, tested releases"],
    icon: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></> },
  { title: "Scale", lead: "The business", text: "Launch inside a Yetu business, then grow across markets.",
    points: ["Launch with a Yetu business", "Measure, learn and improve", "Grow to new cities and countries"],
    icon: <><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" /></> },
];

const PRINCIPLES = [
  { title: "Built for Africa", text: "Mobile-first, light on data and ready for real-world networks." },
  { title: "Secure by Design", text: "Privacy and security built in from the first line of code." },
  { title: "Open & Connected", text: "Shared APIs and standards so every product works together." },
  { title: "Responsible AI", text: "Fair, explainable and accountable systems that people can trust." },
];

const WORK = [
  { title: "Partners", text: "Companies, universities and governments who want to build and pilot with us.", cta: "Partner With YetuLabs", href: "/contact?topic=partnership" },
  { title: "Engineers & Researchers", text: "Software, AI, hardware and design talent who want to build for Africa.", cta: "Join the Team", href: "/careers" },
  { title: "Founders", text: "Start-ups with bold ideas can grow with YetuLabs technology and YetuVentures backing.", cta: "Meet YetuVentures", href: "/businesses/yetuventures" },
];

export default function Innovation() {
  return (
    <>
      <Nav />

      {/* hero */}
      <section className="hero hero--page">
        <div className="hero__media" aria-hidden="true">
          <div className="hero--page__photo" style={{ backgroundImage: "url(/assets/frames/f35.jpg)" }} />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <HeroShape />
        <div className="wrap hero__content">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Innovation</span></nav>
          <p className="eyebrow eyebrow--green">Innovation at Our Core</p>
          <h1>Powered by<br /><span className="green">YetuLabs</span></h1>
          <p className="hero__lead">Our technology and innovation engine, building world-class software, AI and emerging technologies that power Yetu Group and create solutions for Africa and beyond.</p>
          <div className="hero__actions">
            <a href="#focus" className="btn btn--green">What We Build <Arrow /></a>
            <a href="#work-with-us" className="btn btn--ghost">Work With YetuLabs</a>
          </div>
        </div>
      </section>

      {/* meet YetuLabs */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Meet YetuLabs</p>
            <h2>The Engine Behind Every Yetu Business</h2>
            <p className="muted">YetuLabs builds the shared technology that every Yetu business runs on, and explores what comes next, from AI to robotics.</p>
          </div>
          <dl className="ab-glance">
            {GLANCE.map(s => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
          </dl>
          <div className="ab-labs in-labs">
            <div className="ab-labs__body">
              <p className="ab-kicker"><span />Our Innovation Arm</p>
              <h2>Yetu<span className="green">Labs</span></h2>
              <p className="ab-labs__sub">Technology for a Smarter Africa</p>
              <p>Engineers, designers and researchers in Nairobi building digital platforms, advanced AI systems and robust infrastructure, then putting them to work across finance, commerce, mobility, property, media and travel.</p>
              <a href="#built" className="btn btn--green btn--sm btn--pill">See What We’ve Built <Arrow /></a>
            </div>
            <div className="ab-labs__art" aria-hidden="true">
              <svg className="ab-labs__bands" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice">
                <defs>
                  <linearGradient id="inBand" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#1fd760" stopOpacity=".55" />
                    <stop offset="1" stopColor="#12b84a" stopOpacity=".08" />
                  </linearGradient>
                </defs>
                <path d="M250 0h90L200 300h-90z" fill="url(#inBand)" />
                <path d="M360 0h60L300 300h-60z" fill="url(#inBand)" opacity=".6" />
              </svg>
              <div className="ab-labs__glow" />
              <Image className="ab-labs__mark" src="/brand/yetu-mark-3d.svg" alt="" width={580} height={450} unoptimized />
              <Image className="ab-labs__robot" src="/assets/yetulabs-robot.png" alt="" width={1100} height={832} sizes="(max-width: 900px) 90vw, 520px" />
            </div>
          </div>
        </div>
      </section>

      {/* focus areas: pinned Africa scroll story, one area at a time */}
      <PinnedStory
        id="focus"
        label="What we build: six focus areas"
        intro={<>
          <p className="eyebrow eyebrow--green">What We Build</p>
          <h2>Six Areas Shaping Africa’s Future</h2>
          <p>Every area serves the Yetu businesses today and opens new ones tomorrow.</p>
          <span className="bz-story__hint" aria-hidden="true"><i /></span>
        </>}
        chips={FOCUS.map(f => ({ slug: "area-" + f.title.toLowerCase().replace(/[^a-z]+/g, "-"), label: f.title }))}
        cards={FOCUS.map((f, i) => (
          <div className="wrap pr pr--area" key={f.title}>
            <div className="pr__visual">
              <span className="pr__ring" /><span className="pr__ring pr__ring--2" />
              <div className="pr__glow" />
              <span className="pr__orb"><svg viewBox="0 0 24 24">{f.icon}</svg></span>
              <span className="pr__badge">Focus area {String(i + 1).padStart(2, "0")}</span>
              <span className="pr__big" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="pr__body">
              <p className="ab-kicker"><span />{String(i + 1).padStart(2, "0")} / {String(FOCUS.length).padStart(2, "0")} · What we build</p>
              <h2>{f.title}</h2>
              <p className="pr__text">{f.text}</p>
              <p className="pr__label">Where it shows up</p>
              <div className="pr__uses">{f.uses.map(u => <span key={u} className="in-owner">{u}</span>)}</div>
            </div>
          </div>
        ))}
      />

      {/* built at YetuLabs */}
      <section className="section in-built-sec" id="built">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Built at YetuLabs</p>
            <h2>From the Lab to Everyday Life</h2>
            <p className="muted">Some products belong to the whole group, some to a Yetu business, and some are still in research. Each card shows who owns it.</p>
          </div>
          <div className="in-built">
            {BUILT.map(b => (
              <Tilt className={"in-built__card" + (b.photo ? " in-built__card--photo" : "")} key={b.name}>
                <div className="in-built__art">
                  <span className="in-built__badge">{b.kind}</span>
                  <Image src={b.src} alt={b.name} width={b.w} height={b.h} unoptimized={!b.photo} sizes="(max-width: 900px) 80vw, 360px" />
                </div>
                <h3>{b.name.startsWith("Yetu") ? <>Yetu<span className="green-text">{b.name.slice(4)}</span></> : b.name}</h3>
                <p>{b.text}</p>
                <ul className="pr__points in-built__points">{b.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                <div className="in-built__owner">
                  <Link href={b.ownerHref} className="in-owner"><small>Owned by</small>{b.owner}</Link>
                  <span className="in-owner in-owner--soft">{b.built}</span>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* who owns what */}
      <section className="section">
        <div className="wrap">
          <div className="in-model in-model--solo">
            <div className="in-model__head">
              <p className="ab-kicker"><span />How YetuLabs Works With the Businesses</p>
              <h3>Who owns what</h3>
            </div>
            <div className="in-model__grid">
              {MODEL.map(m => (
                <div className="in-model__item" key={m.title}>
                  <span className="in-model__icon"><svg viewBox="0 0 24 24">{m.icon}</svg></span>
                  <h4>{m.title}</h4>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
            <ol className="in-flow" aria-label="How a product gets made">
              {FLOW.map((f, i) => (
                <li key={i}><b>{f.by}</b> {f.text}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* how we build: pinned Africa scroll story, one step at a time */}
      <PinnedStory
        id="how-we-build"
        label="How we build: from idea to impact"
        intro={<>
          <p className="eyebrow eyebrow--green">How We Build</p>
          <h2>From Idea to Impact</h2>
          <p>Four steps take an idea from a real problem to a product people use every day.</p>
          <span className="bz-story__hint" aria-hidden="true"><i /></span>
        </>}
        chips={PROCESS.map((p, i) => ({ slug: "step-" + p.title.toLowerCase(), label: `${String(i + 1).padStart(2, "0")} ${p.title}` }))}
        cards={PROCESS.map((p, i) => (
          <div className="wrap pr pr--step" key={p.title}>
            <div className="pr__visual">
              <span className="pr__ring" /><span className="pr__ring pr__ring--2" />
              <div className="pr__glow" />
              <span className="pr__orb"><svg viewBox="0 0 24 24">{p.icon}</svg></span>
              <span className="pr__badge">Step {String(i + 1).padStart(2, "0")}</span>
              <span className="pr__big" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <ol className="pr__track" aria-hidden="true">
                {PROCESS.map((q, j) => <li key={q.title} className={j < i ? "done" : j === i ? "on" : undefined}>{q.title}</li>)}
              </ol>
            </div>
            <div className="pr__body">
              <p className="ab-kicker"><span />Step {String(i + 1).padStart(2, "0")} / {String(PROCESS.length).padStart(2, "0")}</p>
              <h2>{p.title}</h2>
              <p className="pr__text">{p.text}</p>
              <ul className="pr__points">{p.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              <div className="pr__uses"><span className="in-owner"><small>Led by</small>{p.lead}</span></div>
            </div>
          </div>
        ))}
      />

      {/* principles */}
      <section className="section ab-alt">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">What Guides Us</p>
            <h2>Our Principles</h2>
            <p className="muted">Four commitments behind everything YetuLabs builds.</p>
          </div>
          <div className="in-principles__grid in-principles__grid--4">
            {PRINCIPLES.map(p => (
              <Tilt className="in-principle" key={p.title}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* work with us */}
      <section className="section" id="work-with-us">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Work With YetuLabs</p>
            <h2>Build the Future With Us</h2>
          </div>
          <div className="in-work">
            {WORK.map(w => (
              <Tilt className="in-work__card" key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <Link href={w.href} className="link">{w.cta} <Arrow /></Link>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
