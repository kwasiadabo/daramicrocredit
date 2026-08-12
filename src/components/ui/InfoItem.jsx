export default function InfoItem({ label, children }) {
  return (
    <div className="border-b border-border py-sp-6 pr-sp-2 md:border-r md:border-b-0 md:px-sp-5 md:first:pl-0 md:last:border-r-0">
      <p className="label mb-sp-4">{label}</p>
      {children}
    </div>
  );
}
