import { FRAME_PART } from "./anatomyPart";
import { PartGlyph } from "../PartGlyph";

const PRINCIPLES = [
  {
    no: "01",
    title: "Small by design",
    text: "One job. One page. Three to eight minutes. If a part needs a weekend to learn, it isn’t a part.",
  },
  {
    no: "02",
    title: "Typed at the edges",
    text: "Every part says what it takes and what it returns. That’s how you know what can follow.",
  },
  {
    no: "03",
    title: "Yours to run",
    text: "Copy the prompt. Print the sheet. Use any model, or none. No account, no lock-in.",
  },
];

const ANATOMY = [
  {
    no: "01",
    title: "A typed input",
    text: "It says exactly what it needs to read before the move starts.",
  },
  {
    no: "02",
    title: "One move",
    text: "A thesis and an instruction. No history lesson, no ten-step manifesto.",
  },
  {
    no: "03",
    title: "A method",
    text: "Three to five steps a person can actually follow.",
  },
  {
    no: "04",
    title: "An output contract",
    text: "The labelled shape of what comes back, so the next part can use it.",
  },
  {
    no: "05",
    title: "A runnable prompt",
    text: "Ready for any model. Copy it, paste your brief, go.",
  },
  {
    no: "06",
    title: "A failure mode",
    text: "How this move goes wrong, so you can catch it in the act.",
  },
];

export function WhyBand() {
  return (
    <section className="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="why__head">
          <div>
            <p className="mono section-tag">§ 01 — Why a library</p>
            <h2 id="why-title" className="why__title">
              Frameworks get read once.
              <br />
              <em>Parts get reached for.</em>
            </h2>
          </div>
          <p className="why__dek">
            There’s no shortage of thinking advice. What’s missing is something you can
            reach for at the moment you need it—and make work with the next thing.
          </p>
        </div>

        <div className="why__grid">
          <div className="why__copy">
            <p className="why__lead">
              So we built thinking the way a good design system gets built: small parts,
              clear inputs and outputs, and a shared vocabulary that lets them snap
              together.
            </p>
            <p>
              A <strong>part</strong> is one move with one job. A <strong>stack</strong>{" "}
              is a sequence of parts. A <strong>run sheet</strong> turns the stack into
              something you can use—with an AI model, or with a pen.
            </p>
            <p>
              No framework to memorise. No account. Nothing to admire from a distance. The
              library is only as good as the thought you walk away with.
            </p>
          </div>

          <ol className="why__principles">
            {PRINCIPLES.map((principle, i) => (
              <li key={principle.no}>
                <span className="mono why__principle-no">0{i + 1}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="anatomy">
          <div className="anatomy__head">
            <figcaption className="mono">
              <span className="anatomy__fig">Fig. 02</span> — Anatomy of a part
            </figcaption>
            <span className="mono anatomy__head-note">
              Every part ships with the same six pieces.
            </span>
          </div>

          <div className="anatomy__body">
            <div className="anatomy__sample">
              <div className="anatomy__sample-top">
                <span className="mono">Part 01 / Orient</span>
                <span className="mono">~{FRAME_PART.minutes} min</span>
              </div>
              <div className="anatomy__title-row">
                <span className="anatomy__glyph">
                  <PartGlyph name="frame" size={42} strokeWidth={1.8} />
                </span>
                <div>
                  <span className="anatomy__mark anatomy__mark--title">02</span>
                  <h3>Frame</h3>
                  <p>{FRAME_PART.tagline}</p>
                </div>
              </div>
              <div className="anatomy__ports">
                <span className="anatomy__mark">01</span>
                <span className="mono">{FRAME_PART.takes[0]}</span>
                <span aria-hidden="true">→</span>
                <span className="mono">{FRAME_PART.makes}</span>
              </div>
              <div className="anatomy__sample-block anatomy__sample-block--method">
                <span className="anatomy__mark">03</span>
                <p className="mono anatomy__sample-label">The method</p>
                <ol>
                  {FRAME_PART.steps.slice(0, 3).map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="anatomy__sample-block">
                <span className="anatomy__mark">04</span>
                <p className="mono anatomy__sample-label">You get back</p>
                <div className="anatomy__out-chips">
                  {FRAME_PART.output.slice(0, 4).map((field) => (
                    <span key={field.label}>{field.label}</span>
                  ))}
                </div>
              </div>
              <div className="anatomy__sample-prompt">
                <span className="anatomy__mark">05</span>
                <p className="mono anatomy__sample-label">The prompt</p>
                <p>
                  You are a careful thinking partner. Use one move from The Thinking
                  Library: <strong>FRAME</strong>…
                </p>
                <span className="mono anatomy__prompt-fake">Copy prompt ↗</span>
              </div>
              <div className="anatomy__watch">
                <span className="anatomy__mark">06</span>
                <p>
                  <strong>Watch for:</strong> {FRAME_PART.watch[0]}
                </p>
              </div>
            </div>

            <ol className="anatomy__legend">
              {ANATOMY.map((item) => (
                <li key={item.no}>
                  <span className="mono anatomy__legend-no">{item.no}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </figure>
      </div>
    </section>
  );
}
