import { Link } from "react-router-dom";
import Reveal from "../Reveal.jsx";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="section-dark text-left">
      <div className="container relative">
        <Reveal className="grid items-end gap-sp-6 md:grid-cols-[1.3fr_auto]">
          <div>
            <p className="label">Ready When You Are</p>
            <h2 className="max-w-[640px]">Need a business loan? Let&rsquo;s connect.</h2>
            <p className="lede max-w-[480px]">
              Speak with our Achimota team today &mdash; no long forms, no waiting weeks for an answer.
            </p>
          </div>
          <div className="mt-sp-6 flex flex-wrap items-center gap-sp-6">
            <Link className="btn btn-on-dark" to="/contact#apply-form">
              Apply Now
            </Link>
            <a className="link-arrow" href="tel:+233302446357">
              Call 0302 446 357
              <ArrowRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
