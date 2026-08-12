import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import ServiceRow from "../components/ui/ServiceRow.jsx";
import FaqItem from "../components/ui/FaqItem.jsx";
import CtaBanner from "../components/ui/CtaBanner.jsx";

const services = [
  {
    id: "business-loan",
    no: "01",
    tag: "Most Popular",
    title: "Business Loans",
    description:
      "Working capital for traders, shop owners and entrepreneurs — to restock, expand your space, or seize a new opportunity before it passes you by.",
    details: [
      { label: "Who it’s for", value: "Market traders, shop & small business owners, sole proprietors" },
      { label: "Use it for", value: "Inventory, equipment, expansion, day-to-day operations" },
      { label: "Repayment", value: "Flexible schedules matched to your business cash flow" },
    ],
    image: "/images/photo-market-shopper.jpg",
    imageAlt: "A shop owner in an Accra market — a Dara Micro Credit business loan client",
    ctaLabel: "Apply for a Business Loan",
    ctaTo: "/contact#apply-form",
  },
  {
    id: "working-capital",
    no: "02",
    tag: "Working Capital",
    title: "Never miss a restock again",
    description:
      "Short-term financing to bridge the gap between buying stock and getting paid — built for the rhythm of trading and seasonal demand.",
    details: [
      { label: "Who it’s for", value: "Traders and businesses with seasonal or bulk-purchase needs" },
      { label: "Use it for", value: "Bulk stock purchases, supplier payments, short cash-flow gaps" },
      { label: "Repayment", value: "Short, flexible terms designed to turn over quickly" },
    ],
    image: "/images/photo-market-scene.jpg",
    imageAlt: "A busy Accra market — working capital financing from Dara Micro Credit",
    ctaLabel: "Apply for Working Capital",
    ctaTo: "/contact#apply-form",
  },
  {
    id: "personal-loan",
    no: "03",
    tag: "Salary & Personal",
    title: "For life’s bigger moments",
    description:
      "Short-term personal financing for salaried workers — for emergencies, school fees, rent, or the moments that can’t wait for payday.",
    details: [
      { label: "Who it’s for", value: "Salaried employees with a verifiable, steady income" },
      { label: "Use it for", value: "Emergencies, bills, education, family needs" },
      { label: "Repayment", value: "Simple deductions aligned with your payday" },
    ],
    image: "/images/photo-client-portrait.jpg",
    imageAlt: "A salaried professional — a Dara Micro Credit personal loan client",
    ctaLabel: "Apply for a Personal Loan",
    ctaTo: "/contact#apply-form",
  },
  {
    id: "group-loan",
    no: "04",
    tag: "Group Loans",
    title: "Grow together, borrow together",
    description:
      "Susu-style group lending for trader associations and cooperative groups — built on shared trust and shared accountability.",
    details: [
      { label: "Who it’s for", value: "Trader associations, cooperative & susu groups" },
      { label: "Use it for", value: "Group business ventures & shared working capital" },
      { label: "Repayment", value: "Structured group schedules with shared accountability" },
    ],
    image: "/images/office-team-meeting.jpg",
    imageAlt: "Group discussion at the Dara Micro Credit office",
    ctaLabel: "Enquire About Group Loans",
    ctaTo: "/contact#apply-form",
  },
];

const faqs = [
  {
    q: "What do I need to apply for a loan?",
    a: "Typically a valid ID, proof of business or income, and a completed application. Our team will confirm the exact documents needed for your specific loan type when you get in touch.",
  },
  {
    q: "How long does approval take?",
    a: "We aim to review and respond quickly — no waiting weeks for an answer. Timelines can vary depending on the loan type and how complete your application is.",
  },
  {
    q: "Are there hidden fees?",
    a: "No. Full transparency is core to how we work — any fee that applies to your loan is explained clearly before you commit to anything.",
  },
  {
    q: "What are your current interest rates and loan amounts?",
    a: "Rates and amounts depend on the loan product and your circumstances. Contact our Achimota team directly for current terms tailored to your situation.",
  },
  {
    q: "Can I repay my loan early?",
    a: "Speak with our team about your loan agreement — we’re happy to talk through early repayment options with you directly.",
  },
];

export default function Services() {
  return (
    <>
      <PageMeta
        title="Loan Products — Dara Micro Credit | Business, Working Capital & Personal Loans"
        description="Explore Dara Micro Credit's loan products: business loans, working capital, salary & personal loans, and group loans for Accra's traders and workers."
      />

      <PageHero
        crumb="Loan Products"
        eyebrow="Our Loan Products"
        title="Funding built for real businesses."
        lede="Whichever product fits your need, every Dara Micro Credit loan comes with the same promise: clear terms, fast decisions, and a team you can actually talk to. Exact rates, amounts and tenure are confirmed with you directly — get in touch for current terms."
      />

      <section className="section-tight">
        <div className="container">
          {services.map((s) => (
            <ServiceRow key={s.id} {...s} />
          ))}
        </div>
      </section>

      <section className="section-sunk">
        <div className="container">
          <SectionHead eyebrow="Common Questions" title="Frequently asked questions" />
          <Reveal as="div" className="container-narrow border-t border-border">
            {faqs.map((f) => (
              <FaqItem key={f.q} question={f.q}>
                {f.a}
              </FaqItem>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
