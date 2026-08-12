import { Link } from "react-router-dom";
import { ChevronRightIcon } from "../icons.jsx";

export default function Breadcrumb({ current }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRightIcon />
      <span>{current}</span>
    </nav>
  );
}
