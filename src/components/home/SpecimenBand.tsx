import { Link } from "react-router-dom";
import { SPECIMEN } from "../../data/specimen";
import { checkStack } from "../../lib/stack";
import { ArrowRight, ArrowUpRight } from "../Icons";

export function SpecimenBand() {
  const [frame, , , crux, smallestTest, decide] = SPECIMEN.parts;
  const minutes = checkStack(SPECIMEN.parts.map((item) => item.slug)).minutes;

  return (
    <section className="specimen-band on-dark" aria-labelledby="specimen-title">
      <div className="wrap">
        <div className="specimen-band__top">
          <p className="mono specimen-band__kicker">
            <span aria-hidden="true">✳</span> § 04 — A specimen
          </p>
          <p className="mono specimen-band__meta">
            Specimen 001 <span aria-hidden="true">/</span> The One-Way Door{" "}
            <span aria-hidden="true">/</span> 7 parts
          </p>
        </div>

        <div className="specimen-band__grid">
          <div className="specimen-band__copy">
            <p className="mono specimen-band__eyebrow">One brief. Seven parts.</p>
            <h2 id="specimen-title" className="specimen-band__title">
              {SPECIMEN.title}
            </h2>
            <p className="specimen-band__standfirst">{SPECIMEN.standfirst}</p>

            <div className="specimen-band__result">
              <span className="mono specimen-band__result-label">The call</span>
              <p>{SPECIMEN.result}</p>
            </div>

            <div className="specimen-band__shift">
              <span className="mono">What changed</span>
              <p>{SPECIMEN.shift}</p>
            </div>

            <div className="specimen-band__actions">
              <Link to="/specimen" className="btn btn--paper">
                Read the whole record <ArrowRight size={15} />
              </Link>
              <Link to="/workbench?recipe=one-way-door" className="tlink">
                Run this stack on your brief <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="specimen-band__sheetwrap">
            <article className="specimen-sheet" aria-label="Excerpt from the Thinking Record">
              <div className="specimen-sheet__top">
                <span className="mono">Thinking Record / 001</span>
                <span className="mono">
                  7 parts · ~{minutes} min
                </span>
              </div>
              <div className="specimen-sheet__rule" />
              <h3 className="specimen-sheet__question">{SPECIMEN.question}</h3>

              <div className="specimen-sheet__block">
                <span className="mono">01 — Frame</span>
                <p>{frame.blocks[0].text}</p>
              </div>
              <div className="specimen-sheet__block">
                <span className="mono">04 — Crux</span>
                <p>{crux.blocks[2].text}</p>
              </div>
              <div className="specimen-sheet__block">
                <span className="mono">05 — Smallest Test</span>
                <p>{smallestTest.blocks[3].text}</p>
              </div>
              <div className="specimen-sheet__block specimen-sheet__block--call">
                <span className="mono">06 — Decide</span>
                <p>{decide.blocks[0].text}</p>
              </div>
              <div className="specimen-sheet__foot">
                <span className="mono">Made with The Thinking Library</span>
                <span className="mono">→ Full record</span>
              </div>
            </article>
            <span className="specimen-stamp" aria-hidden="true">
              Specimen
              <br />
              001
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
