import { Link } from "react-router-dom";
import { BrandMark } from "./BrandMark";
import { ArrowRight } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="wrap">
        <div className="site-footer__lead">
          <div>
            <p className="mono site-footer__kicker">End of the catalogue · Keep the parts</p>
            <p className="site-footer__statement">
              The first thought got you here.
              <br />
              <em>The second one gets you somewhere.</em>
            </p>
          </div>
          <Link to="/workbench" className="btn btn--signal">
            Open the workbench <ArrowRight size={15} />
          </Link>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__brandline">
              <BrandMark size={38} />
              <span className="site-footer__name">The Thinking Library</span>
            </div>
            <p>
              A component library for the work of thinking. Built in the open, meant to be
              copied, and free to use.
            </p>
            <p className="mono site-footer__rule-line">
              Rule 01 — If a human could answer it within 15 seconds, answer it and proceed.
              <br />
              Rule 02 — If it doesn’t change what you do next, it isn’t thinking yet.
            </p>
          </div>

          <div className="site-footer__col">
            <p className="mono site-footer__col-title">The library</p>
            <Link to="/library?family=orient">Orient <span>— find the question</span></Link>
            <Link to="/library?family=widen">Widen <span>— make more options</span></Link>
            <Link to="/library?family=test">Test <span>— try to break it</span></Link>
            <Link to="/library?family=decide">Decide <span>— make the call</span></Link>
          </div>

          <div className="site-footer__col">
            <p className="mono site-footer__col-title">Use it</p>
            <Link to="/library">All 24 parts</Link>
            <Link to="/stacks">Five stacks</Link>
            <Link to="/workbench">The workbench</Link>
            <Link to="/specimen">A worked specimen</Link>
          </div>

          <div className="site-footer__col">
            <p className="mono site-footer__col-title">More</p>
            <Link to="/about">About &amp; method</Link>
            <a href="/llms.txt">llms.txt</a>
            <a href="/thinking-library.json">Library JSON</a>
            <a href="https://builduseful.io" target="_blank" rel="noreferrer">
              BuildUseful <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="mono">
            © 2026–2027 The Thinking Library · A BuildUseful project
          </p>
          <p className="mono">
            Set in Instrument Serif, Archivo &amp; IBM Plex Mono · No cookies · No tracking
          </p>
          <p className="mono">
            Copy freely. <span aria-hidden="true">✳</span>{" "}
            <a href="#top" className="site-footer__top">
              Back to top ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
