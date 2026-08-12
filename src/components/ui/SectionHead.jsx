import Reveal from "../Reveal.jsx";

export default function SectionHead({ eyebrow, title, lede, center = false }) {
  return (
    <Reveal
      as="div"
      className={`mb-sp-8 max-w-[640px] ${center ? "mx-auto text-center [&_.label]:justify-center" : ""}`}
    >
      <p className="label">{eyebrow}</p>
      <h2>{title}</h2>
      {lede && <p className={`lede mt-sp-4 ${center ? "mx-auto" : ""}`}>{lede}</p>}
    </Reveal>
  );
}
