import { StarIcon } from "../Icons";

export function RulesBand() {
  return (
    <section id="rules" className="rules on-dark" aria-labelledby="rules-title">
      <div className="wrap rules__inner">
        <div className="rules__head">
          <div>
            <p className="mono rules__kicker">
              <StarIcon size={10} /> § 00 — House rules
            </p>
            <h2 id="rules-title" className="rules__title">
              Before the parts,
              <br />
              <em>two rules.</em>
            </h2>
          </div>
          <p className="rules__intro">
            We keep these on the wall. They decide when to stop thinking—and what
            counts as finished.
          </p>
        </div>

        <div className="rules__grid">
          <article className="rule-block rule-block--one">
            <div className="rule-block__top">
              <span className="rule-block__no">01</span>
              <span className="mono rule-block__label">The 15-second test</span>
            </div>
            <p className="rule-block__text">
              If a human could answer it within <em>15 seconds</em>, answer it and
              proceed.
            </p>
            <p className="rule-block__note">
              Not every question earns a stack. Some earn a decision.
            </p>
          </article>

          <article className="rule-block rule-block--two">
            <div className="rule-block__top">
              <span className="rule-block__no">02</span>
              <span className="mono rule-block__label">The test of use</span>
            </div>
            <p className="rule-block__text">
              If it doesn’t change what you do <em>next</em>, it isn’t thinking yet.
            </p>
            <p className="rule-block__note">
              An insight that changes nothing is a remark. Make it move.
            </p>
          </article>
        </div>

        <div className="rules__foot">
          <span className="mono">That’s the constitution. Everything else is a suggestion.</span>
          <span className="mono rules__foot-note">
            * Rule 02 arrived as a blank line. We filled it in.
          </span>
        </div>
      </div>
    </section>
  );
}
