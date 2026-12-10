import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import HeroShape from "@/components/HeroShape";
import SiteEnd from "@/components/SiteEnd";
import Tilt from "@/components/Tilt";
import NetworkLoop from "@/components/NetworkLoop";
import ContactForm from "@/components/ContactForm";
import TopicLink from "@/components/TopicLink";
import { BUSINESSES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us · Yetu Group",
  description: "Get in touch with Yetu Group in Nairobi, Kenya: partnerships, investors, media, careers and general enquiries.",
};

const Arrow = () => <i className="arrow" />;
const EMAIL = "hello@yetugroup.com";

const TOPICS = [
  { id: "general", label: "General enquiry" },
  { id: "partnership", label: "Partnership" },
  { id: "investors", label: "Investors" },
  { id: "media", label: "Media & press" },
  { id: "support", label: "Customer support" },
  { id: "suppliers", label: "Suppliers" },
];

const WAYS = [
  { topic: "partnership", title: "Partnerships", text: "Build, pilot or grow something with Yetu Group or one of our businesses.",
    icon: <><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" /><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a3.5 3.5 0 0 1 4.4-.4l.5.3a3 3 0 0 0 2.1.4L21 6" /><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8" /></> },
  { topic: "investors", title: "Investors", text: "Learn about investing in Yetu Group, YetuVentures and our businesses.",
    icon: <><path d="M3 17 9 11l4 4 8-8" /><path d="M15 7h6v6" /></> },
  { topic: "media", title: "Media & Press", text: "Interviews, stories, brand assets and press information.",
    icon: <><path d="M4 4h13a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2z" /><path d="M19 8h1a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2" /><path d="M8 8h7M8 12h7M8 16h4" /></> },
  { topic: "support", title: "Customer Support", text: "Help with a Yetu service, an account, a payment or a trip.",
    icon: <><path d="M3 12a9 9 0 0 1 18 0v5a2 2 0 0 1-2 2h-2v-7h4M3 12v5a2 2 0 0 0 2 2h2v-7H3" /></> },
];

const FAQ = [
  { q: "How quickly will you reply?", a: "We read every message and aim to reply within a few working days. Partnership and media requests are passed straight to the right team." },
  { q: "Where is Yetu Group based?", a: "Our headquarters and YetuLabs are in Nairobi, Kenya, and we work with partners across Africa." },
  { q: "I need help with a Yetu app or service.", a: "Choose “Customer support” in the form and tell us which business it’s about (for example YetuCabs or YetuFinance) so the right team can help." },
  { q: "I’m looking for a job at Yetu.", a: "Visit our Careers page to see open roles or join the talent community, and we’ll be in touch when the right role opens." },
  { q: "Can I visit your office?", a: "Visits are by appointment. Send us a message first and we’ll arrange a time." },
];

export default function Contact() {
  return (
    <>
      <Nav />

      {/* hero */}
      <section className="hero hero--page">
        <div className="hero__media" aria-hidden="true">
          <div className="hero--page__photo" style={{ backgroundImage: "url(/assets/frames/f05.jpg)" }} />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <HeroShape />
        <div className="wrap hero__content">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Contact</span></nav>
          <p className="eyebrow eyebrow--green">Contact Us</p>
          <h1>Let’s Talk</h1>
          <p className="hero__lead">Whether you want to partner, invest, report a story or get help with a Yetu service, we’d love to hear from you.</p>
          <div className="hero__actions">
            <a href="#contact-form" className="btn btn--green">Send a Message <Arrow /></a>
            <a href={`mailto:${EMAIL}`} className="btn btn--ghost">{EMAIL}</a>
          </div>
        </div>
      </section>

      {/* ways to reach us */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">How Can We Help?</p>
            <h2>Choose What You Need</h2>
            <p className="muted">Pick a topic and we’ll make sure your message reaches the right team.</p>
          </div>
          <div className="co-ways">
            {WAYS.map(w => (
              <Tilt className="co-way" key={w.topic}>
                <span className="im-pillar__icon"><svg viewBox="0 0 24 24">{w.icon}</svg></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <TopicLink topic={w.topic} className="link">Write to us <Arrow /></TopicLink>
              </Tilt>
            ))}
            <Tilt className="co-way co-way--dark">
              <span className="im-pillar__icon"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M2 13h20" /></svg></span>
              <h3>Careers</h3>
              <p>Looking to join the team? See open roles and join the talent community.</p>
              <Link href="/careers" className="link">Go to Careers <Arrow /></Link>
            </Tilt>
          </div>
        </div>
      </section>

      {/* form + details */}
      <section className="section ab-alt" id="message">
        <div className="wrap co-main">
          <div className="co-info">
            <p className="ab-kicker"><span />Send a Message</p>
            <h2>We’d Love to Hear From You</h2>
            <p className="muted">Fill in the form and your email app will open with your message ready to send.</p>
            <ul className="co-details">
              <li>
                <span className="co-details__icon"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span>
                <div><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
              </li>
              <li>
                <span className="co-details__icon"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>
                <div><small>Headquarters</small><b>Nairobi, Kenya</b></div>
              </li>
              <li>
                <span className="co-details__icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="M12 6.5V12l3.5 2" /></svg></span>
                <div><small>Office visits</small><b>By appointment</b></div>
              </li>
            </ul>
          </div>
          <ContactForm topics={TOPICS} />
        </div>
      </section>

      {/* find us: Africa map with Nairobi */}
      <section className="co-map-sec">
        <div className="wrap co-map-wrap">
          <div className="co-map-text">
            <span className="bar" />
            <p className="eyebrow eyebrow--light">Find Us</p>
            <h2>Based in <span className="green">Nairobi</span>, Building for Africa</h2>
            <p>Our headquarters and YetuLabs sit in Nairobi, Kenya, at the heart of East Africa’s tech scene. From here we work with customers and partners across the continent.</p>
            <a href="#contact-form" className="btn btn--green btn--sm btn--pill">Arrange a Visit <Arrow /></a>
          </div>
          <div className="co-map" aria-label="Map of Africa with Nairobi, Kenya marked">
            <NetworkLoop className="co-map__video" />
            <span className="co-pin" style={{ left: "60.5%", top: "47%" }}>
              <i /><i /><b>Nairobi</b>
            </span>
          </div>
        </div>
      </section>

      {/* reach a business */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Our Businesses</p>
            <h2>Looking for a Yetu Business?</h2>
            <p className="muted">Learn what each business does, then send us a message and name the business it’s about.</p>
          </div>
          <div className="co-biz">
            {BUSINESSES.map(b => (
              <Link href={`/businesses/${b.name.toLowerCase()}`} className="co-biz__item" key={b.name}>
                <span className="ab-biz__icon"><svg viewBox="0 0 24 24">{b.icon}</svg></span>
                <span><b>Yetu<span className="green-text">{b.name.slice(4)}</span></b><small>{b.tag}</small></span>
                <i className="arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section ab-alt">
        <div className="wrap co-faq-wrap">
          <div>
            <p className="ab-kicker"><span />Questions</p>
            <h2>Before You Write</h2>
            <p className="muted">A few answers that might save you time.</p>
          </div>
          <div className="co-faq">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<span aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
