import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/hooks";
import { ArrowRight } from "../components/Icons";

export function NotFound() {
  usePageMeta("Page not found", undefined, { noindex: true });
  return (
    <main id="main" className="page">
      <div className="wrap">
        <p className="mono section-tag">404 — Off the tray</p>
        <h1 className="notfound__title">
          That page isn’t
          <br />
          <em>in the library.</em>
        </h1>
        <p className="notfound__copy">
          There are 24 parts, five stacks, one workbench, and an about page. This is none
          of them. Pick a door:
        </p>
        <div className="notfound__links">
          <Link to="/library" className="btn btn--ink">
            Browse the library <ArrowRight size={15} />
          </Link>
          <Link to="/" className="btn">
            Back to the cover <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
}
