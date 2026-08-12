import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import IndexRow from "../components/ui/IndexRow.jsx";
import ProcessRow from "../components/ui/ProcessRow.jsx";
import GalleryItem from "../components/ui/GalleryItem.jsx";
import CtaBanner from "../components/ui/CtaBanner.jsx";
import { ArrowRightIcon } from "../components/icons.jsx";

const valueProps = [
  {
    no: "01",
    title: "Fast approvals",
    description: "Get a decision quickly — our Achimota team reviews and responds without weeks of waiting.",
  },
  {
    no: "02",
    title: "Full transparency",
    description: "You’ll know your terms upfront — every fee explained before you sign anything.",
  },
  {
    no: "03",
    title: "Flexible repayment",
    description: "Repayment terms structured around how your business or salary actually moves.",
  },
  {
    no: "04",
    title: "Local & personal",
    description: "A team based right in Achimota that knows Accra’s traders and small businesses.",
  },
];

const loanProducts = [
  {
    no: "01",
    title: "Business Loans",
    description: "Working capital to stock up, expand your space, or seize an opportunity — sized to fit your business.",
    to: "/services#business-loan",
  },
  {
    no: "02",
    title: "Working Capital",
    description: "Bridge the gap between buying stock and getting paid — built for seasonal and trade cash flow.",
    to: "/services#working-capital",
  },
  {
    no: "03",
    title: "Salary & Personal Loans",
    description: "Short-term personal financing for salaried workers — for emergencies, bills, or big life moments.",
    to: "/services#personal-loan",
  },
  {
    no: "04",
    title: "Group Loans",
    description: "Susu-style group lending for trader associations and cooperative groups who grow together.",
    to: "/services#group-loan",
  },
];

const processSteps = [
  { no: "01", title: "Apply", description: "Tell us about yourself or your business and how much funding you need." },
  { no: "02", title: "Assessment", description: "Our Achimota team reviews your application — quickly, and in plain language." },
  { no: "03", title: "Approval", description: "Get a clear decision with terms fully explained before you commit to anything." },
  { no: "04", title: "Disbursement", description: "Receive your funds and get back to running your business or your life." },
];

export default function Home() {
  return (
    <>
      <PageMeta
        title="Dara Micro Credit — Capital for Accra's Entrepreneurs | Achimota, Accra"
        description="Dara Micro Credit is a locally owned lending house in Achimota, Accra, financing traders, business owners and salaried workers with clear terms and fast decisions."
      />

      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <Reveal as="div" className="hero-copy">
            <p className="label">Micro Credit — Achimota, Accra</p>
            <h1>Straightforward capital for Accra&rsquo;s entrepreneurs.</h1>
            <p className="lede">
              Dara Micro Credit is a locally owned lending house in Achimota. We fund traders, business owners and
              salaried workers with the same discipline we&rsquo;d want applied to our own money &mdash; clear terms,
              fast decisions, no hidden cost. Your wealth, our wealth.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-primary" to="/contact#apply-form">
                Apply for a Loan
              </Link>
              <a className="link-arrow" href="tel:+233302446357">
                Call 0302 446 357
                <ArrowRightIcon />
              </a>
            </div>
          </Reveal>

          <Reveal as="div" className="hero-visual">
            <div className="frame">
              <img
                src="/images/photo-client-portrait.jpg"
                alt="A Dara Micro Credit client at her business in Accra"
                width="562"
                height="600"
              />
            </div>
            <div className="caption">
              <span>A Dara Micro Credit client</span>
              <span>Achimota, Accra</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY DARA */}
      <section className="section-tight">
        <div className="container">
          <SectionHead eyebrow="Why Dara" title="Built around the way Accra does business" />
          <Reveal as="div" className="index-list">
            {valueProps.map((v) => (
              <IndexRow key={v.no} {...v} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="section-sunk">
        <div className="container split">
          <Reveal as="div" className="split-media">
            <div className="frame">
              <img
                src="/images/office-team-meeting.jpg"
                alt="Dara Micro Credit staff at work in the Achimota office"
                width="1600"
                height="1066"
                loading="lazy"
              />
            </div>
            <p className="caption">Our Achimota office</p>
          </Reveal>
          <Reveal as="div" className="split-copy">
            <p className="label">Who we are</p>
            <h2>
              You got the business.
              <br />
              We&rsquo;ve got the funds.
            </h2>
            <p>
              Dara Micro Credit is a Ghanaian lending house based in Achimota, built to help entrepreneurs, traders
              and everyday workers move forward without the frustration that usually comes with borrowing.
            </p>
            <p>
              We keep things simple: real people review your application, terms are explained in plain language,
              and once you&rsquo;re approved, your funds move fast.
            </p>
            <ul className="check-list">
              <li>
                <span className="mark">&mdash;</span>
                <span>Straightforward, transparent terms &mdash; every time</span>
              </li>
              <li>
                <span className="mark">&mdash;</span>
                <span>Local decision-making, right here in Achimota</span>
              </li>
              <li>
                <span className="mark">&mdash;</span>
                <span>Support that continues after your loan is disbursed</span>
              </li>
            </ul>
            <Link className="link-arrow" to="/about">
              Learn more about us
              <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LOAN PRODUCTS */}
      <section id="products">
        <div className="container">
          <SectionHead
            eyebrow="Loan Products"
            title="Funding built for real businesses"
            lede="From restocking a shop to bridging a salary gap, our loan products are shaped around how Accra actually earns and spends."
          />
          <Reveal as="div" className="index-list">
            {loanProducts.map((p) => (
              <IndexRow key={p.no} {...p} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-sunk">
        <div className="container">
          <SectionHead eyebrow="Simple Process" title="Get your loan approved swiftly, with no hassle" />
          <Reveal as="div" className="process-list">
            {processSteps.map((s) => (
              <ProcessRow key={s.no} {...s} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section>
        <div className="container">
          <SectionHead eyebrow="Inside Dara Micro Credit" title="A team you can walk in and meet" />
          <Reveal as="div" className="gallery-grid">
            <GalleryItem
              src="/images/office-team-meeting.jpg"
              alt="Team meeting at the Dara Micro Credit office"
              caption="Morning briefing at our Achimota office"
            />
            <GalleryItem
              src="/images/team-four-men.jpg"
              alt="Members of the Dara Micro Credit team"
              caption="Our team"
            />
            <GalleryItem
              src="/images/team-desk-two.jpg"
              alt="Dara Micro Credit staff reviewing an application"
              caption="Reviewing an application"
            />
          </Reveal>
          <Reveal as="div" style={{ marginTop: "var(--sp-7)" }}>
            <Link className="link-arrow" to="/gallery">
              View full gallery
              <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="section-tight">
        <div className="container">
          <Reveal as="div" className="trust-strip">
            <p className="note">
              &ldquo;Every application is reviewed by a real person on our Achimota team &mdash; not a black-box
              algorithm.&rdquo;
            </p>
            <Link className="link-arrow" to="/about#team">
              Meet the team
              <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
