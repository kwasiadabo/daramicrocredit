import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page Not Found — Dara Micro Credit" />
      <section className="pt-sp-8 pb-sp-7">
        <div className="container">
          <p className="label">404</p>
          <h1>We couldn&rsquo;t find that page.</h1>
          <p className="lede">
            The page you&rsquo;re looking for may have moved. Head back home, or get in touch if you think this is a
            mistake.
          </p>
          <div className="mt-sp-7 flex flex-wrap items-center gap-sp-6">
            <Link className="btn btn-primary" to="/">
              Back to Home
            </Link>
            <Link className="link-arrow" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
