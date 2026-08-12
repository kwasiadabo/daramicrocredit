export default function ProcessRow({ no, title, description }) {
  return (
    <div className="grid grid-cols-[60px_1fr] gap-x-sp-5 gap-y-sp-2 border-b border-border py-sp-6 md:grid-cols-[60px_240px_1fr] md:items-baseline">
      <div className="font-display text-[1.4rem] leading-none text-bronze">{no}</div>
      <div className="grid gap-sp-2 md:contents">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
