import Reveal from "../Reveal.jsx";

export default function SectionHead({ eyebrow, title, lede, center = false }) {
  return (
    <Reveal as="div" className={`section-head ${center ? "center" : ""}`.trim()}>
      <p className="label">{eyebrow}</p>
      <h2>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </Reveal>
  );
}
