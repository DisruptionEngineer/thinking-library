import { Link } from "react-router-dom";
import { TYPE_DESCRIPTIONS } from "../data/families";
import type { TypeId } from "../data/types";
import { usePageMeta } from "../lib/hooks";
import { ArrowRight, ArrowUpRight, StarIcon } from "../components/Icons";

const TYPE_ORDER: TypeId[] = [
  "situation",
  "frame",
  "question",
  "map",
  "perspective",
  "options",
  "claim",
  "plan",
  "risks",
  "countercase",
  "evidence",
  "test",
  "effects",
  "tradeoff",
  "decision",
  "record",
  "review",
];

const IS_NOT = [
  {
    title: "Not a chatbot.",
    text: "This site doesn’t call a model, and it can’t think for you. It makes a run sheet: a prompt for the model you already use, or a worksheet for your own brain.",
  },
  {
    title: "Not a promise.",
    text: "Better questions don’t guarantee better outcomes. They make the odds less accidental—and make it easier to see when you were wrong.",
  },
  {
    title: "Not a religion.",
    text: "These are moves, not truths. Use what works. Ignore the rest. Nothing here needs a tattoo.",
  },
  {
    title: "Not a data business.",
    text: "No accounts, no tracking, no email gate. Your brief and answers stay in your browser. The whole library is downloadable as JSON.",
  },
];

const ABOUT_TOC = [
  { href: "#problem", label: "The problem" },
  { href: "#bet", label: "The bet" },
  { href: "#vocabulary", label: "The vocabulary" },
  { href: "#rules", label: "The two rules" },
  { href: "#not", label: "What this is not" },
  { href: "#use", label: "How to use it" },
  { href: "#lineage", label: "Lineage & colophon" },
];

export function About() {
  usePageMeta(
    "About & method",
    "Why The Thinking Library exists, how the parts work, the two rules, and where these moves come from.",
  );

  return (
    <main id="main" className="page about-page">
      <div className="wrap">
        <header className="page-head about-head">
          <div className="page-head__top">
            <p className="mono section-tag">§ About — The argument</p>
            <span className="mono page-head__meta">
              A component library for the work of thinking
            </span>
          </div>
          <div className="about-head__grid">
            <h1 className="about-head__title">
              A library,
              <br />
              <em>not a lecture.</em>
            </h1>
            <div className="about-head__aside">
              <p>
                The Thinking Library is a bet that thinking gets better when it comes in
                small, reusable, well-specified parts. Here is the argument—and the two
                rules.
              </p>
              <div className="about-head__links">
                <Link to="/library" className="btn btn--ink">
                  Read the parts <ArrowRight size={15} />
                </Link>
                <Link to="/workbench" className="tlink">
                  Try the workbench <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </header>

        <p className="about-lede">
          Most thinking advice is either a 400-page book or a 2×2 diagram. Both get read
          once, admired, and forgotten. Neither is there at 4 p.m. on a Tuesday, when you
          actually have to choose.
        </p>

        <div className="about-layout">
          <aside className="about-toc" aria-label="On this page">
            <p className="mono">On this page</p>
            {ABOUT_TOC.map((item, index) => (
              <a key={item.href} href={item.href}>
                <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </aside>

          <article className="about-essay">
            <section id="problem" className="about-section">
              <p className="mono about-section__no">01 — The problem</p>
              <h2>
                A shelf of great ideas,
                <br />
                <em>and no way to reach for one.</em>
              </h2>
              <div className="about-prose">
                <p>
                  Mental models are abundant. Judgment is scarce. The gap isn’t
                  information—it’s use. A model with no defined input, no output, and no
                  failure mode is trivia: something you can recognise in an essay but not
                  reach for in a meeting.
                </p>
                <p>
                  Prompts have the opposite problem. They’re cheap and disposable—a
                  paragraph that works once, in one chat, and leaves no shape behind.
                  What’s missing is the middle layer: thinking you can pick up, put down,
                  and hand to someone else.
                </p>
              </div>
            </section>

            <section id="bet" className="about-section">
              <p className="mono about-section__no">02 — The bet</p>
              <h2>
                Build thinking
                <br />
                <em>like a design system.</em>
              </h2>
              <div className="about-prose">
                <p>
                  A good component library doesn’t make design decisions for you. It
                  gives you primitives with clear interfaces, so you can spend your
                  attention on the composition.
                </p>
                <p>
                  So each move here is a <strong>part</strong>: one job, a declared
                  input, a declared output, a short method, a prompt, and a way it usually
                  fails. Parts share a small type vocabulary—a{" "}
                  <code>situation</code> becomes a <code>frame</code>; a{" "}
                  <code>tradeoff</code> becomes a <code>decision</code>—so they can snap
                  together. A sequence of parts is a <strong>stack</strong>. A stack,
                  turned into instructions, is a <strong>run sheet</strong>.
                </p>
                <p>
                  The library isn’t trying to be exhaustive. It’s trying to be used.
                  Twenty-four parts are enough to cover the recurring shapes of hard
                  thinking without turning into a religion. If a part needs a weekend to
                  learn, it isn’t a part.
                </p>
              </div>
            </section>

            <section id="vocabulary" className="about-section">
              <p className="mono about-section__no">03 — The vocabulary</p>
              <h2>
                Plain words,
                <br />
                <em>declared at the edges.</em>
              </h2>
              <div className="about-prose">
                <p>
                  Every part says what it reads and what it returns. The types are
                  deliberately ordinary. They’re how you know what can follow—and why
                  some stacks fit better than others.
                </p>
              </div>
              <dl className="type-glossary">
                {TYPE_ORDER.map((type) => (
                  <div key={type}>
                    <dt>
                      <code>{type}</code>
                    </dt>
                    <dd>{TYPE_DESCRIPTIONS[type]}</dd>
                  </div>
                ))}
              </dl>
              <p className="small-note">
                A stack doesn’t have to be strictly typed. The workbench flags a loose
                link and lets you bridge it anyway. Types are a courtesy, not a cage.
              </p>
            </section>

            <section id="rules" className="about-section about-rules">
              <p className="mono about-section__no">04 — The two rules</p>
              <h2>
                Everything else
                <br />
                <em>is a suggestion.</em>
              </h2>
              <div className="about-prose">
                <p>
                  The brief that started this library came with two rules. The first was
                  written down. The second was a blank line. We wrote the line we could
                  defend.
                </p>
              </div>
              <div className="about-rule-list">
                <article>
                  <span className="about-rule-list__no">01</span>
                  <div>
                    <p className="about-rule-list__text">
                      If a human could answer it within <em>15 seconds</em>, answer it and
                      proceed.
                    </p>
                    <p className="about-rule-list__note">
                      Match the effort to the question. Not every question earns a stack.
                    </p>
                  </div>
                </article>
                <article>
                  <span className="about-rule-list__no about-rule-list__no--two">02</span>
                  <div>
                    <p className="about-rule-list__text">
                      If it doesn’t change what you do <em>next</em>, it isn’t thinking
                      yet.
                    </p>
                    <p className="about-rule-list__note">
                      The test of use. A thought is finished when it becomes a move.
                    </p>
                  </div>
                </article>
              </div>
              <p className="about-rules__story">
                <StarIcon size={12} /> Rule 02 arrived as a blank line. We filled it in
                with the test we use to decide what belongs in the library: no part for a
                15-second call; no part that ends in a feeling with no next move.
              </p>
            </section>

            <section id="not" className="about-section">
              <p className="mono about-section__no">05 — What this is not</p>
              <h2>
                A few things it
                <br />
                <em>isn’t.</em>
              </h2>
              <div className="isnot-grid">
                {IS_NOT.map((item) => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="use" className="about-section">
              <p className="mono about-section__no">06 — How to use it</p>
              <h2>
                Bring the thing
                <br />
                <em>that’s actually on your mind.</em>
              </h2>
              <ol className="about-steps">
                <li>
                  <span className="mono">01</span>
                  <h3>Write the brief plainly.</h3>
                  <p>
                    A few sentences: what’s happening, what’s at stake, what you’re trying
                    to decide. You don’t need a perfect question. That’s what Frame is
                    for.
                  </p>
                </li>
                <li>
                  <span className="mono">02</span>
                  <h3>Pick a route—or build one.</h3>
                  <p>
                    Use one of the five stacks, let the workbench suggest one, or add
                    parts by hand. Six or seven is a full route; four or five is a good
                    short stack. Read the spec if a part
                    is unfamiliar.
                  </p>
                </li>
                <li>
                  <span className="mono">03</span>
                  <h3>Run it.</h3>
                  <p>
                    Copy the prompt into any model. Or switch to the worksheet and think
                    it through on the page, one part at a time. Both routes end the same
                    way: with something written down.
                  </p>
                </li>
                <li>
                  <span className="mono">04</span>
                  <h3>Keep the record. Book the return trip.</h3>
                  <p>
                    Save your thinking record. Set the date. Review is where a decision
                    becomes a learning loop—and where a library becomes a practice.
                  </p>
                </li>
              </ol>
              <div className="about-actions">
                <Link to="/workbench" className="btn btn--ink btn--lg">
                  Take something to the workbench <ArrowRight size={15} />
                </Link>
                <Link to="/library" className="tlink">
                  Or just browse the parts <ArrowUpRight size={14} />
                </Link>
              </div>
            </section>

            <section id="lineage" className="about-section about-lineage">
              <p className="mono about-section__no">07 — Lineage &amp; colophon</p>
              <h2>
                None of these moves
                <br />
                <em>are ours.</em>
              </h2>
              <div className="about-prose">
                <p>
                  Frame, invert, premortem, base rate, steelman, second-order thinking,
                  backcasting, reversibility—these are old tools, only repackaged. We
                  stand on the shoulders of George Pólya’s heuristics, Carl Jacobi’s
                  “invert, always invert,” Gary Klein’s premortem, Daniel Kahneman and
                  Amos Tversky’s outside view, Bent Flyvbjerg’s reference-class
                  forecasting, Donella Meadows’s systems thinking, and the many designers
                  who taught us that components are a kindness.
                </p>
                <p>
                  The new part is the packaging: the contracts, the types, the
                  stackability, the order. If we’ve borrowed well, the library will feel
                  less like an invention and more like something you should have had on
                  the shelf already.
                </p>
              </div>
              <div className="colophon">
                <div>
                  <p className="mono">Type</p>
                  <p>Instrument Serif · Archivo · IBM Plex Mono</p>
                </div>
                <div>
                  <p className="mono">Build</p>
                  <p>
                    Vite, React, TypeScript. No accounts, no trackers, no third-party
                    scripts.
                  </p>
                </div>
                <div>
                  <p className="mono">Made by</p>
                  <p>
                    <a href="https://builduseful.io" target="_blank" rel="noreferrer">
                      BuildUseful <span aria-hidden="true">↗</span>
                    </a>
                    . A field test in thinking as product: the software is proof, never
                    the product.
                  </p>
                </div>
                <div>
                  <p className="mono">Take it</p>
                  <p>
                    <a href="/llms.txt">llms.txt</a> ·{" "}
                    <a href="/thinking-library.json">Library JSON</a> ·{" "}
                    <a href="mailto:howdy@builduseful.io">howdy@builduseful.io</a>
                  </p>
                </div>
              </div>
              <p className="about-colophon__end">
                The first thought got you here. <em>The second one gets you somewhere.</em>
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
