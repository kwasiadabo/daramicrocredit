import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ current }) {
  return (
    <nav className="mb-sp-6 flex items-center gap-2 font-body text-[0.82rem] font-medium text-muted" aria-label="Breadcrumb">
      <Link className="text-muted transition-colors duration-200 ease-premium hover:text-navy" to="/">
        Home
      </Link>
      <ChevronRight size={12} />
      <span>{current}</span>
    </nav>
  );
}
