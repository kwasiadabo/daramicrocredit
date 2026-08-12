export default function InfoItem({ label, children }) {
  return (
    <div className="info-item">
      <p className="label">{label}</p>
      {children}
    </div>
  );
}
