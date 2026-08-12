import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import IndexRow from "../components/ui/IndexRow.jsx";
import ProcessRow from "../components/ui/ProcessRow.jsx";
import GalleryItem from "../components/ui/GalleryItem.jsx";
import CtaBanner from "../components/ui/CtaBanner.jsx";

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

      {/* HERO — the photograph reads as a real editorial banner, not a small side portrait */}
      <section className="pt-sp-9 pb-sp-8">
        <div className="container grid items-center gap-sp-8 lg:grid-cols-[1fr_1.1fr] lg:gap-sp-9">
          <Reveal as="div">
            <p className="label">Micro Credit — Achimota, Accra</p>
            <h1 className="mb-sp-5">Straightforward capital for Accra&rsquo;s entrepreneurs.</h1>
            <p className="lede max-w-[42ch]">
              Dara Micro Credit is a locally owned lending house in Achimota. We fund traders, business owners and
              salaried workers with the same discipline we&rsquo;d want applied to our own money &mdash; clear terms,
              fast decisions, no hidden cost. Your wealth, our wealth.
            </p>
            <div className="mt-sp-7 flex flex-wrap items-center gap-sp-6">
              <Link className="btn btn-primary" to="/contact#apply-form">
                Apply for a Loan
              </Link>
              <a className="link-arrow" href="tel:+233302446357">
                Call 0302 446 357
                <ArrowRight />
              </a>
            </div>
          </Reveal>

          <Reveal as="div" delay={120}>
            <div className="frame aspect-[4/5] rounded-md">
              <img
                src="/images/photo-client-portrait.jpg"
                alt="A Dara Micro Credit client at her business in Accra"
                width="562"
                height="600"
                className="h-full w-full object-cover saturate-[0.92] contrast-[1.03]"
              />
            </div>
            <div className="mt-sp-4 flex justify-between gap-sp-3 text-[0.78rem] font-semibold tracking-[0.06em] text-muted uppercase">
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
          <Reveal as="div" className="border-t border-border">
            {valueProps.map((v) => (
              <IndexRow key={v.no} {...v} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="section-sunk">
        <div className="container grid items-center gap-sp-8 lg:grid-cols-2 lg:gap-sp-9">
          <Reveal as="div">
            <div className="frame aspect-[5/4] rounded-md">
              <img
                src="/images/office-team-meeting.jpg"
                alt="Dara Micro Credit staff at work in the Achimota office"
                width="1600"
                height="1066"
                loading="lazy"
                className="h-full w-full object-cover saturate-[0.92]"
              />
            </div>
            <p className="mt-sp-4 text-[0.78rem] font-semibold tracking-[0.06em] text-muted uppercase">Our Achimota office</p>
          </Reveal>
          <Reveal as="div">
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
            <ul className="my-sp-6 grid gap-sp-4">
              {[
                "Straightforward, transparent terms — every time",
                "Local decision-making, right here in Achimota",
                "Support that continues after your loan is disbursed",
              ].map((item) => (
                <li key={item} className="flex gap-sp-4 border-t border-border pt-sp-4 text-ink-soft">
                  <span className="shrink-0 font-display text-bronze italic">&mdash;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link className="link-arrow" to="/about">
              Learn more about us
              <ArrowRight />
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
          <Reveal as="div" className="border-t border-border">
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
          <Reveal as="div" className="border-t border-border">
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
          <Reveal as="div" className="grid grid-cols-2 gap-x-sp-5 gap-y-sp-6 sm:grid-cols-3">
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
          <Reveal as="div" className="mt-sp-7">
            <Link className="link-arrow" to="/gallery">
              View full gallery
              <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="section-tight">
        <div className="container">
          <Reveal
            as="div"
            className="flex flex-wrap items-center justify-between gap-sp-6 border-t border-b border-border py-sp-6 sm:gap-sp-8"
          >
            <p className="m-0 max-w-[46ch] font-display text-[1.15rem] text-navy italic">
              &ldquo;Every application is reviewed by a real person on our Achimota team &mdash; not a black-box
              algorithm.&rdquo;
            </p>
            <Link className="link-arrow" to="/about#team">
              Meet the team
              <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
