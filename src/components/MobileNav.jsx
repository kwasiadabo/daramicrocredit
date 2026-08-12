import { useState } from "react";
import { motion } from "motion/react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function MobileNav({ open, links, onNavigate }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <motion.div
      className="fixed inset-x-0 top-[86px] bottom-0 z-[99] overflow-y-auto bg-paper px-5 pt-6 pb-sp-8 nav:hidden"
      style={{ pointerEvents: open ? "auto" : "none" }}
      initial={false}
      animate={{ opacity: open ? 1 : 0, y: open ? 0 : -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!open}
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col">
          {links.map((link) =>
            link.children ? (
              <li key={link.to} className="border-b border-border">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={onNavigate}
                    className="block py-4 font-display text-[1.7rem] font-medium text-navy"
                  >
                    {link.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label={`Toggle ${link.label} submenu`}
                    aria-expanded={expanded === link.to}
                    onClick={() => setExpanded((cur) => (cur === link.to ? null : link.to))}
                    className="flex h-11 w-11 items-center justify-center text-navy"
                  >
                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-200 ease-premium ${expanded === link.to ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
                {expanded === link.to && (
                  <ul className="flex flex-col pb-3">
                    {link.children.map((child) => (
                      <li key={child.to}>
                        <Link
                          to={child.to}
                          onClick={onNavigate}
                          className="block py-2.5 font-body text-[1.05rem] text-ink-soft"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={onNavigate}
                  className="block border-b border-border py-4 font-display text-[1.7rem] font-medium text-navy"
                >
                  {link.label}
                </NavLink>
              </li>
            )
          )}
        </ul>
        <Link className="btn btn-primary mt-sp-6 w-full" to="/contact#apply-form" onClick={onNavigate}>
          Apply for a Loan
        </Link>
        <a className="link-arrow mt-5" href="tel:+233302446357">
          Call 0302 446 357
          <ArrowRight />
        </a>
      </nav>
    </motion.div>
  );
}
