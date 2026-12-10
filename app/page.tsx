import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import NetworkStory from "@/components/NetworkStory";
import SiteEnd from "@/components/SiteEnd";
import { BUSINESSES, IMPACT } from "@/lib/content";
import Link from "next/link";

const Arrow = () => <i className="arrow" />;

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />

      <section className="section businesses" id="businesses">
        <div className="wrap split">
          <div className="split__intro">
            <p className="eyebrow">Our Businesses</p>
            <h2>A Diversified Group Solving Real Needs</h2>
            <p className="muted">Technology, finance, commerce, mobility, real estate, media and travel — built around people and opportunity.</p>
            <Link href="/businesses" className="link">Explore Our Businesses <Arrow /></Link>
          </div>
          <div className="biz-grid">
            {BUSINESSES.map(b => (
              <Link href={`/businesses/${b.name.toLowerCase()}`} className="biz" key={b.name}>
                <svg viewBox="0 0 24 24">{b.icon}</svg>
                <h3>{b.name}</h3>
                <p>{b.tag}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NetworkStory />

      <section className="innovation" id="innovation">
        <div className="innovation__photo" aria-hidden="true" />
        <div className="innovation__body">
          <span className="bar" />
          <p className="eyebrow eyebrow--light">Innovation at our core</p>
          <h2>Powered by <span className="green">YetuLabs</span></h2>
          <p>Our technology and innovation engine, building world-class software, AI systems and emerging technologies that power Yetu Group and create solutions for Africa and beyond.</p>
          <Link href="/innovation" className="btn btn--green btn--sm">Explore YetuLabs <Arrow /></Link>
        </div>
        <svg className="innovation__lines" viewBox="0 0 200 200" aria-hidden="true">
          <path d="M150 0h40l-70 140H80z" fill="none" stroke="var(--green)" strokeWidth="2" />
        </svg>
      </section>

      <section className="section impact" id="impact">
        <div className="wrap split split--impact">
          <div className="split__intro">
            <p className="eyebrow">Our Impact</p>
            <h2>Creating Lasting Value for Africa</h2>
            <Link href="/impact" className="link im-home-link">See Our Impact <Arrow /></Link>
          </div>
          <div className="impact-grid">
            {IMPACT.map(i => (
              <div className="impact-item" key={i.title}>
                <svg viewBox="0 0 24 24">{i.icon}</svg>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about__content">
          <p className="eyebrow eyebrow--light">About Yetu Group</p>
          <h2>An African Group<br />with a Global Vision</h2>
          <p>A homegrown group, driven by innovation, partnership and long-term value for Africa and the world.</p>
          <Link href="/about" className="btn btn--ghost btn--sm">Our Story <Arrow /></Link>
        </div>
      </section>

      <section className="cards" id="careers">
        <div className="wrap cards__inner">
          <div className="card">
            <svg viewBox="0 0 24 24"><rect x="2" y="4" width="16" height="16" rx="1" /><path d="M18 8h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H4" /><rect x="5" y="7" width="5" height="5" /><path d="M12.5 8h3M12.5 11h3M5 15h10.5M5 17.5h10.5" /></svg>
            <div><h3>Latest from Yetu Group</h3><p>Updates, milestones and stories from across our businesses.</p></div>
            <a href="#" className="link">View All News <Arrow /></a>
          </div>
          <div className="card">
            <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M2 13h20M10 12v2h4v-2" /></svg>
            <div><h3>Build With Us</h3><p>Join a diverse team creating solutions for Africa.</p></div>
            <Link href="/careers" className="link">Explore Careers <Arrow /></Link>
          </div>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
