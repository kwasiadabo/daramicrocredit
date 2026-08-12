import { Link, NavLink } from "react-router-dom";
import { ArrowRightIcon } from "./icons.jsx";

export default function MobileNav({ open, links, onNavigate }) {
  return (
    <div className={`mobile-nav ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <nav aria-label="Mobile">
        <ul>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} onClick={onNavigate}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link className="btn btn-primary btn-block" to="/contact#apply-form" onClick={onNavigate}>
          Apply for a Loan
        </Link>
        <a className="link-arrow" style={{ marginTop: "1.25rem" }} href="tel:+233302446357">
          Call 0302 446 357
          <ArrowRightIcon />
        </a>
      </nav>
    </div>
  );
}
