import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * A single row in an editorial numbered list.
 * Pass `to` + `linkLabel` to render a trailing "Learn more" link.
 */
export default function IndexRow({ no, title, description, to, linkLabel = "Learn more" }) {
  return (
    <div className="group grid grid-cols-[auto_1fr] gap-sp-5 border-b border-border py-sp-7 md:grid-cols-[100px_1fr] md:gap-sp-6">
      <div className="font-display text-[1.6rem] leading-none text-border-strong transition-colors duration-200 ease-premium group-hover:text-bronze">
        {no}
      </div>
      <div className="grid gap-sp-6 md:grid-cols-[1.1fr_1.4fr] md:items-baseline">
        {to ? (
          <>
            <div>
              <h3 className="mb-0">{title}</h3>
              <p className="m-0 text-[0.98rem]">{description}</p>
            </div>
            <Link className="link-arrow" to={to}>
              {linkLabel}
              <ArrowRight />
            </Link>
          </>
        ) : (
          <>
            <h3 className="mb-0">{title}</h3>
            <p className="m-0 text-[0.98rem]">{description}</p>
          </>
        )}
      </div>
    </div>
  );
}
