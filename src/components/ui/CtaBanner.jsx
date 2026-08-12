import { Link } from "react-router-dom";
import Reveal from "../Reveal.jsx";
import { ArrowRightIcon } from "../icons.jsx";

export default function CtaBanner() {
  return (
    <section className="section-dark cta-banner">
      <div className="container">
        <Reveal className="cta-banner-inner">
          <div>
            <p className="label">Ready When You Are</p>
            <h2>Need a business loan? Let&rsquo;s connect.</h2>
            <p className="lede">
              Speak with our Achimota team today &mdash; no long forms, no waiting weeks for an answer.
            </p>
          </div>
          <div className="hero-cta">
            <Link className="btn btn-on-dark" to="/contact#apply-form">
              Apply Now
            </Link>
            <a className="link-arrow on-dark" href="tel:+233302446357">
              Call 0302 446 357
              <ArrowRightIcon />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
