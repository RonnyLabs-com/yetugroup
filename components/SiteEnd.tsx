import CtaBand from "./CtaBand";
import Footer from "./Footer";
import NetworkLoop from "./NetworkLoop";

/** Call-to-action band + footer on one shared backdrop: the Africa network loop runs down behind both. */
export default function SiteEnd() {
  return (
    <div className="site-end">
      <div className="site-end__bg" aria-hidden="true">
        <NetworkLoop className="site-end__video" />
      </div>
      <CtaBand />
      <Footer />
    </div>
  );
}
