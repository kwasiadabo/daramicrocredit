import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import MobileNav from "./MobileNav.jsx";

const navLinks = [
  { to: "/", label: "Home", end: true },
  {
    to: "/about",
    label: "About",
    children: [
      { to: "/about#mission", label: "Our Mission" },
      { to: "/about#vision", label: "Our Vision" },
      { to: "/about#core-values", label: "Core Values" },
    ],
  },
  { to: "/services", label: "Loan Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef(null);

  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 120);
  };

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
      <header
        className={`sticky top-0 z-[100] bg-paper/88 backdrop-blur-[14px] backdrop-saturate-[110%] border-b transition-[border-color] duration-200 ease-premium ${
          scrolled ? "border-border" : "border-transparent"
        }`}
      >
        <div className="container flex min-h-[86px] items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center gap-3 text-navy" aria-label="Dara Micro Credit home" onClick={() => setOpen(false)}>
            <img src="/images/logo-icon.png" alt="" className="h-[34px] w-[34px] object-contain" width="34" height="34" />
            <span className="font-body leading-tight">
              <span className="block whitespace-nowrap text-[1.05rem] font-bold tracking-[-0.01em] text-navy nav:text-[1.15rem]">
                Dara Micro Credit
              </span>
              <span className="mt-1.5 hidden whitespace-nowrap text-[0.66rem] font-semibold tracking-[0.14em] text-bronze-deep uppercase min-[480px]:block">
                Your Wealth, Our Wealth
              </span>
            </span>
          </Link>

          <nav className="hidden nav:block" aria-label="Primary">
            <ul className="flex items-center gap-sp-6">
              {navLinks.map((link) =>
                link.children ? (
                  <li
                    key={link.to}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                  >
                    <NavLink
                      to={link.to}
                      end={link.end}
                      onFocus={openDropdown}
                      className={({ isActive }) =>
                        `relative inline-flex items-center gap-1 py-2 font-body text-[0.94rem] transition-colors duration-200 ease-premium after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-bronze after:transition-transform after:duration-200 after:ease-premium hover:after:scale-x-100 ${
                          isActive ? "font-semibold text-navy after:scale-x-100" : "text-ink-soft hover:text-ink"
                        }`
                      }
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ease-premium ${dropdownOpen ? "rotate-180" : ""}`}
                      />
                    </NavLink>

                    <ul
                      className={`absolute left-0 top-full min-w-[190px] rounded-xs border border-border bg-surface py-2 shadow-panel transition-[opacity,transform] duration-200 ease-premium ${
                        dropdownOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
                      }`}
                      onFocus={openDropdown}
                    >
                      {link.children.map((child) => (
                        <li key={child.to}>
                          <Link
                            to={child.to}
                            className="block px-4 py-2 font-body text-[0.88rem] text-ink-soft transition-colors duration-200 ease-premium hover:bg-surface-sunk hover:text-navy"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      className={({ isActive }) =>
                        `relative inline-block py-2 font-body text-[0.94rem] transition-colors duration-200 ease-premium after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-bronze after:transition-transform after:duration-200 after:ease-premium hover:after:scale-x-100 ${
                          isActive ? "font-semibold text-navy after:scale-x-100" : "text-ink-soft hover:text-ink"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-sp-5">
            <a
              className="hidden items-center gap-2 font-body text-[0.88rem] font-medium text-ink-soft transition-colors duration-200 ease-premium hover:text-navy nav:inline-flex"
              href="tel:+233302446357"
            >
              <Phone size={15} />
              0302 446 357
            </a>
            <Link
              className="hidden nav:inline-flex items-center gap-3 whitespace-nowrap rounded-xs border border-navy bg-navy px-6 py-[0.7rem] font-body text-[0.85rem] font-semibold text-on-dark transition-colors duration-200 ease-premium hover:border-navy-deep hover:bg-navy-deep"
              to="/contact#apply-form"
            >
              Apply for a Loan
            </Link>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-xs border border-border bg-surface text-navy nav:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={open} links={navLinks} onNavigate={() => setOpen(false)} />
    </>
  );
}
