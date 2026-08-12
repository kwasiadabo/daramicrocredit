import { motion } from "motion/react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function MobileNav({ open, links, onNavigate }) {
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
          {links.map((link) => (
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
          ))}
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
