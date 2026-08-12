import Breadcrumb from "./Breadcrumb.jsx";

export default function PageHero({ crumb, eyebrow, title, lede }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb current={crumb} />
        <p className="label">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </div>
    </section>
  );
}
