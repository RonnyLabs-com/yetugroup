import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import HeroShape from "@/components/HeroShape";
import SiteEnd from "@/components/SiteEnd";
import Tilt from "@/components/Tilt";
import PinnedStory from "@/components/PinnedStory";
import JobsBoard from "@/components/JobsBoard";
import TalentForm from "@/components/TalentForm";
import { JOBS } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Careers · Yetu Group",
  description:
    "Build with us. Join Yetu Group and help create technology, services and businesses that improve everyday life across Africa.",
};

const Arrow = () => <i className="arrow" />;

const WHY = [
  { title: "Work that matters", text: "What you build reaches real people: how they pay, shop, move and connect.",
    icon: <><path d="M12 21s-7.5-4.6-9.3-9.5C1.4 7.9 3.7 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.5 0 5.8 3.4 4.5 7C19.5 16.4 12 21 12 21z" /></> },
  { title: "Real ownership", text: "“Yetu” means “ours”. Small teams, big responsibility, and your name on what ships.",
    icon: <><path d="M3 21h18M5 21V9l7-5 7 5v12" /><path d="M9 21v-6h6v6" /></> },
  { title: "Grow fast", text: "Eight businesses mean room to move, stretch and take on new challenges.",
    icon: <><path d="M3 17 9 11l4 4 8-8" /><path d="M15 7h6v6" /></> },
  { title: "Learn every day", text: "Learn from experienced builders, with time and support to keep learning.",
    icon: <><path d="M2 8.5 12 4l10 4.5-10 4.5z" /><path d="M6 10.5V15c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 8.5V14" /></> },
  { title: "Flexible work", text: "Hybrid working from Nairobi and beyond, built around results, not hours at a desk.",
    icon: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></> },
  { title: "Wellbeing first", text: "Fair pay, health support and a culture where people look out for each other.",
    icon: <><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" /><path d="M9 12h6M12 9v6" /></> },
];

const TEAMS = [
  { title: "Engineering & Data", text: "Software, cloud, AI and data across YetuLabs and every business.", where: "YetuLabs + all businesses" },
  { title: "Product & Design", text: "Product managers, UX and visual designers shaping how people use Yetu.", where: "YetuLabs + all businesses" },
  { title: "Operations", text: "The people who make services run smoothly every day, on the ground.", where: "YetuMobility, YetuCommerce, YetuTravel" },
  { title: "Sales & Partnerships", text: "Building relationships with merchants, partners and enterprise clients.", where: "All businesses" },
  { title: "Finance & Risk", text: "Finance, compliance and risk teams that keep Yetu trusted and growing.", where: "Group, YetuFinance" },
  { title: "Marketing & Media", text: "Brand, content, growth and creative teams telling the Yetu story.", where: "YetuMedia + all businesses" },
  { title: "Property & Projects", text: "Development, project management and property operations.", where: "YetuProperties" },
  { title: "Investment", text: "Analysts and venture builders backing new ideas for Africa.", where: "YetuVentures" },
];

const STEPS = [
  { title: "Apply", text: "Send your application for an open role, or join the talent community.", points: ["Tell us what you’ve done and what you want to build", "A real person reads every application", "We reply whatever the outcome"],
    icon: <><path d="M4 4h16v16H4z" /><path d="M8 9h8M8 13h8M8 17h5" /></> },
  { title: "Meet us", text: "A first conversation to get to know each other, usually by video.", points: ["Learn about the team and the role", "Ask us anything", "Around 30 to 45 minutes"],
    icon: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></> },
  { title: "Show us", text: "A practical conversation or task close to the work you’d really do.", points: ["Focused on how you think, not trick questions", "Meet people you’d work with", "Clear expectations up front"],
    icon: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></> },
  { title: "Join us", text: "An offer, a warm welcome and a plan for your first weeks.", points: ["A clear offer and start date", "Onboarding with your team", "A buddy for your first months"],
    icon: <><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" /></> },
];

const LOOK_FOR = [
  { title: "Builders", text: "You like making things real, not just talking about them." },
  { title: "Owners", text: "You take responsibility and follow through." },
  { title: "Learners", text: "You’re curious, open to feedback and always improving." },
  { title: "Team players", text: "You win together and help others do their best work." },
];

export default function Careers() {
  return (
    <>
      <Nav />

      {/* hero */}
      <section className="hero hero--page">
        <div className="hero__media" aria-hidden="true">
          <div className="hero--page__photo" style={{ backgroundImage: "url(/assets/frames/f13.jpg)" }} />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <HeroShape />
        <div className="wrap hero__content">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Careers</span></nav>
          <p className="eyebrow eyebrow--green">Careers at Yetu</p>
          <h1>Build Africa’s<br />Future With Us</h1>
          <p className="hero__lead">Join a homegrown group of builders creating technology, services and businesses that improve everyday life for millions of people.</p>
          <div className="hero__actions">
            <a href="#roles" className="btn btn--green">See Open Roles <Arrow /></a>
            <a href="#talent" className="btn btn--ghost">Join the Talent Community</a>
          </div>
        </div>
      </section>

      {/* why Yetu */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Why Yetu</p>
            <h2>A Place to Do the Best Work of Your Life</h2>
            <p className="muted">Eight businesses, one shared platform and a team that believes Africa’s best solutions are built here.</p>
          </div>
          <div className="ca-why">
            {WHY.map(w => (
              <Tilt className="ca-why__card" key={w.title}>
                <span className="im-pillar__icon"><svg viewBox="0 0 24 24">{w.icon}</svg></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* teams */}
      <section className="section ca-teams-sec">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Our Teams</p>
            <h2>Find Where You Fit</h2>
            <p className="muted">Whatever you do best, there’s a team at Yetu that needs it.</p>
          </div>
          <div className="ca-teams">
            {TEAMS.map((t, i) => (
              <Tilt className="ca-team" key={t.title}>
                <span className="ca-team__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <small>{t.where}</small>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* hiring process: Africa scroll story */}
      <PinnedStory
        id="process"
        label="How we hire"
        intro={<>
          <p className="eyebrow eyebrow--green">How We Hire</p>
          <h2>Four Simple Steps</h2>
          <p>Clear, respectful and quick. You’ll always know where you stand.</p>
          <span className="bz-story__hint" aria-hidden="true"><i /></span>
        </>}
        chips={STEPS.map((s, i) => ({ slug: "hire-" + s.title.toLowerCase().replace(/\s+/g, "-"), label: `${String(i + 1).padStart(2, "0")} ${s.title}` }))}
        cards={STEPS.map((s, i) => (
          <div className="wrap pr pr--step" key={s.title}>
            <div className="pr__visual">
              <span className="pr__ring" /><span className="pr__ring pr__ring--2" />
              <div className="pr__glow" />
              <span className="pr__orb"><svg viewBox="0 0 24 24">{s.icon}</svg></span>
              <span className="pr__badge">Step {String(i + 1).padStart(2, "0")}</span>
              <span className="pr__big" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <ol className="pr__track" aria-hidden="true">
                {STEPS.map((q, j) => <li key={q.title} className={j < i ? "done" : j === i ? "on" : undefined}>{q.title}</li>)}
              </ol>
            </div>
            <div className="pr__body">
              <p className="ab-kicker"><span />Step {String(i + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}</p>
              <h2>{s.title}</h2>
              <p className="pr__text">{s.text}</p>
              <ul className="pr__points">{s.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
            </div>
          </div>
        ))}
      />

      {/* open roles */}
      <section className="section" id="roles">
        <div className="wrap">
          <div className="ab-head ab-head--row">
            <div>
              <p className="eyebrow">Open Roles</p>
              <h2>Join the Team</h2>
            </div>
            <p className="muted">Roles across YetuLabs and every Yetu business. Don’t see the right one? Join the talent community below.</p>
          </div>
          <JobsBoard jobs={JOBS} />
        </div>
      </section>

      {/* what we look for */}
      <section className="section ab-alt">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">What We Look For</p>
            <h2>People Who Build, Own and Grow</h2>
          </div>
          <div className="in-principles__grid in-principles__grid--4">
            {LOOK_FOR.map(l => (
              <Tilt className="in-principle" key={l.title}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                <div><h3>{l.title}</h3><p>{l.text}</p></div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* talent community */}
      <section className="section" id="talent">
        <div className="wrap ca-talent">
          <div className="ca-talent__intro">
            <p className="ab-kicker"><span />Talent Community</p>
            <h2>Not the Right Role Yet?</h2>
            <p className="muted">Tell us about yourself and the kind of work you love. When a role that fits you opens, we’ll be in touch.</p>
            <ul className="pr__points ca-talent__points">
              <li>Hear about new roles first</li>
              <li>Open to every team and business</li>
              <li>We’ll only contact you about careers at Yetu</li>
            </ul>
          </div>
          <TalentForm areas={TEAMS.map(t => t.title)} />
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
