import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import SiteEnd from "@/components/SiteEnd";
import NetworkLoop from "@/components/NetworkLoop";
import Tilt from "@/components/Tilt";
import { BUSINESSES } from "@/lib/content";
import { DETAILS, bySlug } from "@/lib/businesses";

/** One page per Yetu company: it runs independently, as part of Yetu Group. */

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.values(DETAILS).map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const hit = bySlug(slug);
  if (!hit) return {};
  const [name, d] = hit;
  return { title: `${name} · Yetu Group`, description: d.summary };
}

const Arrow = () => <i className="arrow" />;
const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
const Name = ({ name }: { name: string }) => <>Yetu<span className="green-text">{name.slice(4)}</span></>;

const SHARED = [
  { title: "YetuLabs technology", text: "Software, data and AI built and run by YetuLabs under a service agreement." },
  { title: "One Yetu account", text: "Customers sign in once with YetuAuth and can use every Yetu service." },
  { title: "Group capital", text: "Investment and support from Yetu Group and YetuVentures to grow." },
  { title: "Group standards", text: "Shared values, brand, security and data-protection rules." },
];

export default async function Company({ params }: Params) {
  const { slug } = await params;
  const hit = bySlug(slug);
  if (!hit) notFound();
  const [name, d] = hit;
  const b = BUSINESSES.find(x => x.name === name)!;
  const products = d.products ?? [];
  const others = BUSINESSES.filter(x => x.name !== name);
  const slugOf = (n: string) => DETAILS[n].slug;

  return (
    <>
      <Nav />

      {/* hero */}
      <section className="cp-hero">
        <NetworkLoop className="cp-hero__video" />
        <div className="cp-hero__shade" aria-hidden="true" />
        <div className="wrap cp-hero__inner">
          <div className="cp-hero__text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/businesses">Businesses</Link><span>/</span><span aria-current="page">{name}</span>
            </nav>
            <p className="cp-badge"><Image src="/brand/yetu-mark-3d.svg" alt="" width={580} height={450} unoptimized />A Yetu Group company</p>
            <h1><Name name={name} /></h1>
            <p className="cp-hero__tag">{b.tag}</p>
            <p className="cp-hero__lead">{d.summary}</p>
            <div className="hero__actions">
              <Link href="/contact?topic=general" className="btn btn--green">Contact {name} <Arrow /></Link>
              <a href="#products" className="btn btn--ghost">{products.length ? "Our Products" : "What We Do"}</a>
            </div>
          </div>
          <div className="cp-hero__visual" aria-hidden="true">
            <span className="pr__ring" /><span className="pr__ring pr__ring--2" />
            <div className="pr__glow" />
            {d.logo
              ? <Image className="cp-hero__logo" src={d.logo.src} alt="" width={d.logo.w} height={d.logo.h} unoptimized priority />
              : <span className="pr__orb"><svg viewBox="0 0 24 24">{b.icon}</svg></span>}
          </div>
        </div>
      </section>

      {/* what we do */}
      <section className="section">
        <div className="wrap cp-what">
          <div>
            <p className="ab-kicker"><span />What We Do</p>
            <h2>{b.tag}</h2>
            <p className="muted cp-what__lead">{d.summary}</p>
          </div>
          <ul className="cp-offers">
            {d.offers.map(o => <li key={o}><Check />{o}</li>)}
          </ul>
        </div>
      </section>

      {/* products & brands */}
      <section className="section ab-alt" id="products">
        <div className="wrap">
          <div className="ab-head ab-head--center">
            <p className="eyebrow ab-lined">Products &amp; Brands</p>
            <h2>{products.length ? <>What <Name name={name} /> Runs</> : "Products Coming Soon"}</h2>
            <p className="muted">{products.length
              ? `${name} owns and runs ${products.length === 1 ? "this product" : "these products"}${name === "YetuLabs" ? ", built in-house" : ", built on YetuLabs technology"}.`
              : `${name} is preparing its first products. Get in touch to partner with us or be the first to hear when they launch.`}</p>
          </div>
          {products.length > 0 ? (
            <div className="cp-products">
              {products.map(p => (
                <Tilt className="cp-product" key={p.name}>
                  <div className="cp-product__art">
                    {p.logo
                      ? <Image src={p.logo.src} alt={`${p.name} logo`} width={p.logo.w} height={p.logo.h} unoptimized />
                      : <span className="pr__orb cp-product__orb"><svg viewBox="0 0 24 24">{b.icon}</svg></span>}
                  </div>
                  <p className="in-built__kind">{p.kind}</p>
                  <h3>{p.name.startsWith("Yetu") ? <Name name={p.name} /> : p.name}</h3>
                  {p.text && <p>{p.text}</p>}
                </Tilt>
              ))}
            </div>
          ) : (
            <div className="jobs__empty cp-empty">
              <span className="jobs__empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{b.icon}</svg></span>
              <h3>First products on the way</h3>
              <p>We’re building {name} step by step. Partners, investors and early customers are welcome to reach out.</p>
              <Link href="/contact?topic=partnership" className="btn btn--green btn--sm">Partner With {name} <Arrow /></Link>
            </div>
          )}
        </div>
      </section>

      {/* independent, part of the group */}
      <section className="section">
        <div className="wrap cp-model">
          <div className="cp-model__card">
            <p className="ab-kicker"><span />How {name} Works</p>
            <h2>Independent Company, <span className="green-text">Shared Strength</span></h2>
            <p className="muted">{name} runs independently with its own team, budget, customers and results. As part of Yetu Group, it builds on shared foundations:</p>
            <ul className="cp-shared">
              {SHARED.map(s => (
                <li key={s.title}><Check /><div><b>{s.title}</b><span>{s.text}</span></div></li>
              ))}
            </ul>
          </div>
          <div className="cp-model__side">
            <div className="cp-lead">
              <p className="ab-kicker"><span />Leadership</p>
              <div className="cp-lead__row">
                <span className="cp-lead__avatar" aria-hidden="true">MD</span>
                <div><b>Managing Director</b><span>To be announced</span></div>
              </div>
              <div className="cp-lead__row">
                <Image className="cp-lead__photo" src="/assets/team/ronny-ohawa.jpg" alt="Ronny Ohawa" width={96} height={120} />
                <div><b>Ronny Ohawa</b><span>Founder &amp; Group CEO, Yetu Group</span></div>
              </div>
            </div>
            <div className="cp-works">
              <p className="ab-kicker"><span />Works Closely With</p>
              <div className="bz__connects">
                {d.connects.map(c => <Link key={c} href={`/businesses/${slugOf(c)}`} className="bz__chip cp-chip">{c}</Link>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* other companies */}
      <section className="section ab-alt">
        <div className="wrap">
          <div className="ab-head ab-head--row">
            <div>
              <p className="eyebrow">The Yetu Family</p>
              <h2>Other Yetu Companies</h2>
            </div>
            <p className="muted">Eight companies, one group. <Link href="/about#businesses" className="link">See the group structure <Arrow /></Link></p>
          </div>
          <div className="co-biz">
            {others.map(o => {
              const od = DETAILS[o.name];
              return (
                <Link href={`/businesses/${od.slug}`} className="co-biz__item" key={o.name}>
                  <span className="ab-biz__icon cp-mini">
                    {od.logo ? <Image src={od.logo.src} alt="" width={od.logo.w} height={od.logo.h} unoptimized /> : <svg viewBox="0 0 24 24">{o.icon}</svg>}
                  </span>
                  <span><b><Name name={o.name} /></b><small>{o.tag}</small></span>
                  <i className="arrow" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <SiteEnd />
    </>
  );
}
