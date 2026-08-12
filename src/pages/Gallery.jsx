import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import GalleryItem from "../components/ui/GalleryItem.jsx";
import CtaBanner from "../components/ui/CtaBanner.jsx";

const photos = [
  {
    src: "/images/office-team-meeting.jpg",
    alt: "Team meeting at the Dara Micro Credit Achimota office",
    caption: "Morning briefing at our Achimota office",
    variant: "wide",
  },
  {
    src: "/images/team-desk-two.jpg",
    alt: "Dara Micro Credit staff reviewing an application together",
    caption: "Reviewing an application",
    variant: "tall",
  },
  {
    src: "/images/team-four-men.jpg",
    alt: "Members of the Dara Micro Credit team",
    caption: "Our credit & operations team",
  },
  {
    src: "/images/photo-consultation-clean.jpg",
    alt: "A Dara Micro Credit advisor assisting a client",
    caption: "Guiding a client through approval",
  },
  {
    src: "/images/photo-market-shopper.jpg",
    alt: "An entrepreneur shopping for her business",
    caption: "Backing Accra’s traders",
  },
  {
    src: "/images/photo-market-scene.jpg",
    alt: "A busy market in Accra",
    caption: "Where our clients work every day",
    variant: "wide",
  },
  {
    src: "/images/photo-client-portrait.jpg",
    alt: "A business owner at her desk",
    caption: "Borrow smart, borrow clear",
    variant: "tall",
  },
  {
    src: "/images/logo-wood-panel.jpg",
    alt: "The Dara Micro Credit brand mark",
    caption: "Your Wealth, Our Wealth",
  },
  {
    src: "/images/logo-ocean-bg.jpg",
    alt: "The Dara Micro Credit logo",
    caption: "Dara Micro Credit",
  },
];

export default function Gallery() {
  return (
    <>
      <PageMeta
        title="Gallery — Dara Micro Credit | Achimota, Accra"
        description="A look inside Dara Micro Credit — our Achimota office, our team, and the entrepreneurs we work with every day."
      />

      <PageHero
        crumb="Gallery"
        eyebrow="Gallery"
        title="A look inside Dara Micro Credit."
        lede="Our Achimota office, our team, and the entrepreneurs we’re proud to work with every day."
      />

      <section className="section-tight">
        <div className="container">
          <Reveal as="div" className="grid grid-cols-2 gap-x-sp-5 gap-y-sp-6 sm:grid-cols-3">
            {photos.map((p) => (
              <GalleryItem key={p.src} {...p} />
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
