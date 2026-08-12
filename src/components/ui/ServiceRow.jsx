import { Link } from "react-router-dom";
import Reveal from "../Reveal.jsx";

export default function ServiceRow({ id, no, tag, title, description, details, image, imageAlt, ctaLabel, ctaTo }) {
  return (
    <Reveal as="article" className="service-row" id={id}>
      <div className="service-row-grid">
        <div className="no">{no}</div>
        <div>
          <span className="tag">{tag}</span>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul className="detail-list">
            {details.map((d) => (
              <li key={d.label}>
                <span>{d.label}</span>
                <span>{d.value}</span>
              </li>
            ))}
          </ul>
          <Link className="btn btn-line" style={{ marginTop: "var(--sp-6)" }} to={ctaTo}>
            {ctaLabel}
          </Link>
        </div>
        <div className="media">
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>
      </div>
    </Reveal>
  );
}
