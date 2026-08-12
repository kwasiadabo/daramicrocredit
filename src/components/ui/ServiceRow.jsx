import { Link } from "react-router-dom";
import Reveal from "../Reveal.jsx";

export default function ServiceRow({ id, no, tag, title, description, details, image, imageAlt, ctaLabel, ctaTo }) {
  return (
    <Reveal
      as="article"
      className="group border-b border-border py-sp-8 first:border-t"
      id={id}
    >
      <div className="grid gap-sp-6 md:grid-cols-[100px_1fr_1fr] md:items-start md:gap-sp-7">
        <div className="font-display text-[1.7rem] leading-none text-bronze">{no}</div>
        <div>
          <span className="mb-sp-3 inline-block text-[0.78rem] font-semibold tracking-[0.1em] text-bronze-deep uppercase">
            {tag}
          </span>
          <h3 className="mb-sp-3 font-display text-[clamp(1.9rem,1.62rem+1.15vw,2.6rem)] font-medium text-navy">{title}</h3>
          <p>{description}</p>
          <ul className="mt-sp-5 grid gap-sp-3">
            {details.map((d) => (
              <li key={d.label} className="grid grid-cols-[90px_1fr] gap-sp-4 border-t border-border py-sp-2 text-[0.92rem] text-ink-soft">
                <span className="text-[0.78rem] font-semibold tracking-[0.06em] text-muted uppercase">{d.label}</span>
                <span>{d.value}</span>
              </li>
            ))}
          </ul>
          <Link className="btn btn-line mt-sp-6" to={ctaTo}>
            {ctaLabel}
          </Link>
        </div>
        <div className="frame aspect-[4/3] rounded-md">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-full w-full object-cover saturate-[0.92] transition-transform duration-500 ease-premium group-hover:scale-[1.035]"
          />
        </div>
      </div>
    </Reveal>
  );
}
