import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { PhoneIcon, MenuIcon, CloseIcon } from "./icons.jsx";
import MobileNav from "./MobileNav.jsx";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Loan Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-bar">
          <Link to="/" className="brand" aria-label="Dara Micro Credit home" onClick={() => setOpen(false)}>
            <img src="/images/logo-icon.png" alt="" className="brand-icon" width="34" height="34" />
            <span className="brand-word">
              <span className="name">Dara Micro Credit</span>
              <span className="tag">Your Wealth, Our Wealth</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary">
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href="tel:+233302446357">
              <PhoneIcon width={15} height={15} />
              0302 446 357
            </a>
            <Link className="btn btn-primary" to="/contact#apply-form">
              Apply for a Loan
            </Link>
            <button
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <MenuIcon className="icon-open" width={19} height={19} />
              <CloseIcon className="icon-close" width={19} height={19} />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={open} links={navLinks} onNavigate={() => setOpen(false)} />
    </>
  );
}
