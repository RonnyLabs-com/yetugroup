import Logo from "./Logo";
import Link from "next/link";

const FOOTER_COLS: [string, [string, string][]][] = [
  ["Company", [["About Us", "/about"], ["Leadership", "/about#leadership"], ["Our Businesses", "/businesses"], ["Our Impact", "/impact"]]],
  ["Innovation", [["YetuLabs", "/innovation"], ["What We Build", "/innovation#focus"], ["Partnerships", "/innovation#work-with-us"]]],
  ["Work With Us", [["Careers", "/careers"], ["Investors", "/contact?topic=investors"], ["Suppliers", "/contact?topic=suppliers"], ["Contact Us", "/contact"]]],
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Built for us. Made for the world.</p>
        </div>
        {FOOTER_COLS.map(([title, links]) => (
          <div key={title}>
            <h4>{title}</h4>
            {links.map(([l, href]) => <Link href={href} key={l}>{l}</Link>)}
          </div>
        ))}
        <div>
          <h4>Get in Touch</h4>
          <p className="ico"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Nairobi, Kenya</p>
          <p className="ico"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>hello@yetugroup.com</p>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <span>© {new Date().getFullYear()} Yetu Group. All Rights Reserved.</span>
        <span className="footer__legal"><a href="#">Privacy Policy</a><a href="#">Terms of Use</a><a href="#">Cookie Policy</a></span>
      </div>
    </footer>
  );
}
