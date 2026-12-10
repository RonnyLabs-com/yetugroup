import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="ab-cta">
      <div className="wrap ab-cta__inner">
        <div>
          <h2>Let’s Build Africa’s Future Together</h2>
          <p>Partner with us, invest in our businesses or join the team.</p>
        </div>
        <div className="hero__actions">
          <Link href="/contact?topic=partnership" className="btn btn--green">Partner With Us <i className="arrow" /></Link>
          <Link href="/careers" className="btn btn--ghost">Explore Careers</Link>
        </div>
      </div>
    </section>
  );
}
