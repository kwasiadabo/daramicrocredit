import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import IndexRow from "../components/ui/IndexRow.jsx";
import CtaBanner from "../components/ui/CtaBanner.jsx";

const missionVisionPromise = [
  {
    label: "Mission",
    title: "Fast, fair capital",
    body: "To give Accra’s entrepreneurs and workers fast, transparent and fair access to the capital they need to move forward — without hidden costs or unnecessary delay.",
  },
  {
    label: "Vision",
    title: "A trusted partner",
    body: "To be the most trusted micro-lending partner for small businesses and everyday workers across Greater Accra.",
  },
  {
    label: "Promise",
    title: "A real person, always",
    body: "Clear terms, respectful service, and a real person on the other end of the phone — every single time.",
  },
];

const coreValues = [
  { no: "01", title: "Transparency", description: "No fine print surprises. If it affects your loan, we tell you upfront." },
  { no: "02", title: "Speed", description: "We know a delayed decision can mean a missed opportunity — so we move quickly." },
  { no: "03", title: "Integrity", description: "Fair terms and honest advice, even when it’s not the answer you hoped for." },
  { no: "04", title: "Community", description: "We’re part of the neighbourhoods we serve — and we grow only when they do." },
];

const team = [
  {
    src: "/images/team-four-men.jpg",
    alt: "Dara Micro Credit credit and operations team",
    title: "Credit & Operations",
    role: "Reviewing applications & managing accounts",
  },
  {
    src: "/images/team-desk-two.jpg",
    alt: "Dara Micro Credit client relations staff",
    title: "Client Relations",
    role: "Here to answer your questions",
  },
  {
    src: "/images/photo-consultation-clean.jpg",
    alt: "Dara Micro Credit advisor assisting a client",
    title: "Loan Advisors",
    role: "Guiding you from application to approval",
  },
  {
    src: "/images/office-team-meeting.jpg",
    alt: "Dara Micro Credit team at the Achimota office",
    title: "The Achimota Office",
    role: "Where it all happens",
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us — Dara Micro Credit | Achimota, Accra"
        description="Meet Dara Micro Credit — a Ghanaian micro-lending team based in Achimota, Accra, built to give entrepreneurs and workers fast, transparent access to capital."
      />

      <PageHero
        crumb="About"
        eyebrow="About Dara Micro Credit"
        title={
          <>
            Your wealth,
            <br />
            our wealth.
          </>
        }
        lede="A Ghanaian micro-lending team based in Achimota, built on one idea: your success and ours are the same thing."
      />

      {/* STORY */}
      <section className="section-tight">
        <div className="container grid items-center gap-sp-8 lg:grid-cols-2 lg:gap-sp-9">
          <Reveal as="div">
            <div className="frame aspect-square rounded-md">
              <img
                src="/images/logo-wood-panel.jpg"
                alt="The Dara Micro Credit brand mark"
                width="1080"
                height="1080"
                loading="lazy"
                className="h-full w-full object-cover saturate-[0.92]"
              />
            </div>
          </Reveal>
          <Reveal as="div">
            <p className="label">Our Story</p>
            <h2>Lending that starts with listening</h2>
            <p>
              Dara Micro Credit was built to close a simple gap: too many hardworking traders, entrepreneurs and
              salaried workers in Accra were being kept out of the financial system by paperwork, delays and unclear
              terms.
            </p>
            <p>
              We set out to do it differently &mdash; a local team, in Achimota, that takes the time to understand a
              business or a need before making a decision, and explains every term in plain language along the way.
            </p>
            <p>
              The name says it plainly: <strong className="text-navy">Your Wealth, Our Wealth</strong>.
              When our clients grow, so do we.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MISSION / VISION / PROMISE */}
      <section className="section-sunk">
        <div className="container">
          <div className="grid grid-cols-1 gap-sp-7 border-t border-border pt-sp-7 md:grid-cols-3">
            {missionVisionPromise.map((v) => (
              <Reveal as="div" key={v.label} className="md:pr-sp-5">
                <p className="label">{v.label}</p>
                <h3 className="mb-sp-3">{v.title}</h3>
                <p>{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section>
        <div className="container">
          <SectionHead eyebrow="What Guides Us" title="Our core values" />
          <Reveal as="div" className="border-t border-border">
            {coreValues.map((v) => (
              <IndexRow key={v.no} {...v} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* TEAM */}
      <section className="section-sunk" id="team">
        <div className="container">
          <SectionHead
            eyebrow="Meet The Team"
            title="The people behind Dara Micro Credit"
            lede="A small, local team you can walk in and speak to — not a call centre."
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-sp-6 gap-y-sp-7">
            {team.map((member) => (
              <Reveal as="div" className="group" key={member.title}>
                <div className="frame mb-sp-4 aspect-[4/5] rounded-sm">
                  <img
                    src={member.src}
                    alt={member.alt}
                    loading="lazy"
                    className="h-full w-full object-cover saturate-[0.92] transition-transform duration-500 ease-premium group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mb-sp-1 text-[1rem]">{member.title}</h3>
                <span className="text-[0.85rem] font-semibold text-bronze-deep">{member.role}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
