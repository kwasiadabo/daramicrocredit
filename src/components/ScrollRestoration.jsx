import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On route change: scroll to the target #hash if present (e.g. /contact#apply-form),
 * otherwise reset to the top of the page. Runs after paint so the target element exists.
 */
export default function ScrollRestoration() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
