import Breadcrumb from "./Breadcrumb.jsx";

export default function PageHero({ crumb, eyebrow, title, lede }) {
  return (
    <section className="pt-sp-8 pb-sp-7">
      <div className="container">
        <Breadcrumb current={crumb} />
        <p className="label">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede mt-sp-4">{lede}</p>
      </div>
    </section>
  );
}
