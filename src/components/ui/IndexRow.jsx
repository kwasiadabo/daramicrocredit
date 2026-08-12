import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../icons.jsx";

/**
 * A single row in an editorial numbered list.
 * Pass `to` + `linkLabel` to render a trailing "Learn more" link.
 */
export default function IndexRow({ no, title, description, to, linkLabel = "Learn more" }) {
  return (
    <div className="index-row">
      <div className="no">{no}</div>
      <div className="row-body">
        {to ? (
          <>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <Link className="link-arrow" to={to}>
              {linkLabel}
              <ArrowRightIcon />
            </Link>
          </>
        ) : (
          <>
            <h3>{title}</h3>
            <p>{description}</p>
          </>
        )}
      </div>
    </div>
  );
}
