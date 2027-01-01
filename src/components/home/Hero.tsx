import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { QUICK_BRIEFS, workbenchLinkForBrief } from "../../lib/site";
import { ArrowDown, ArrowRight, StarIcon } from "../Icons";
import { HeroShowcase } from "../HeroShowcase";
import { Seal } from "../Seal";

export function Hero() {
  const navigate = useNavigate();
  const [brief, setBrief] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function go(text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    navigate(workbenchLinkForBrief(trimmed));
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__meta">
          <span className="mono">
            <StarIcon size={10} /> A thinking library, built in parts
          </span>
          <span className="mono hero__meta-right">
            Vol. 01 <span aria-hidden="true">/</span> 24 parts{" "}
            <span aria-hidden="true">/</span> Free to use
          </span>
        </div>

        <div className="hero__layout">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-rule" aria-hidden="true" />
              A component library for the work of thinking
            </p>

            <h1 id="hero-title" className="hero__title">
              <span className="hero__line">Have a</span>
              <span className="hero__line">
                <em>second</em> thought<span className="hero__period">.</span>
              </span>
            </h1>

            <p className="hero__lede">
              Twenty-four small, reusable moves for framing, widening, testing and
              deciding—each with a clear input, a clear output, and a prompt that runs
              anywhere.
            </p>

            <form
              className="hero__form"
              onSubmit={(event) => {
                event.preventDefault();
                go(brief);
              }}
              role="search"
              aria-label="Find a thinking stack for your brief"
            >
              <label htmlFor="hero-brief" className="sr-only">
                What are you trying to think through?
              </label>
              <input
                ref={inputRef}
                id="hero-brief"
                className="hero__input"
                type="text"
                name="brief"
                value={brief}
                onChange={(event) => setBrief(event.target.value)}
                placeholder="What are you trying to think through?"
                autoComplete="off"
                maxLength={500}
              />
              <button
                type="submit"
                className="btn btn--ink hero__submit"
              >
                Find a stack
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="hero__try">
              <span className="mono hero__try-label">Or try:</span>
              <div className="hero__try-list">
                {QUICK_BRIEFS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="hero__try-item"
                    onClick={() => go(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero__links">
              <Link to="/library" className="hero__browse">
                Or browse all 24 parts <ArrowDown size={15} />
              </Link>
              <a href="#rules" className="tlink hero__rules-link">
                The two rules
              </a>
            </div>
          </div>

          <div className="hero__stage">
            <HeroShowcase />
            <Seal className="hero__seal" size={112} />
          </div>
        </div>

        <div className="hero__foot">
          <span className="mono">Frame · Widen · Test · Decide</span>
          <span className="mono hero__foot-note">
            Works with any model, or a whiteboard. No account.
          </span>
        </div>
      </div>
    </section>
  );
}
