export default function ProcessRow({ no, title, description }) {
  return (
    <div className="process-row">
      <div className="no">{no}</div>
      <div className="process-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
