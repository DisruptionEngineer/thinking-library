import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import { FAMILY_BY_ID, TYPE_LABELS } from "../data/families";
import { PARTS_BY_SLUG } from "../data/parts";
import { RECIPE_BY_ID } from "../data/stacks";
import { SPECIMEN } from "../data/specimen";
import { usePageMeta } from "../lib/hooks";
import { checkStack } from "../lib/stack";
import { ArrowRight, ArrowUpRight, CheckIcon } from "../components/Icons";
import { PartGlyph } from "../components/PartGlyph";

const HIGHLIGHT_LABELS = new Set(["The crux", "The threshold", "The decision", "The call"]);

export function Specimen() {
  const recipe = RECIPE_BY_ID[SPECIMEN.stackId];
  const minutes = checkStack(SPECIMEN.parts.map((item) => item.slug)).minutes;
  usePageMeta(
    "Specimen 001 — Should we hire a full-time designer?",
    "A complete Thinking Record, worked end to end with the One-Way Door stack: seven parts, one brief, one call.",
  );

  return (
    <main id="main" className="page specimen-page">
      <div className="wrap">
        <div className="page-head__top">
          <p className="mono section-tag">§ Specimen 001 — A worked record</p>
          <span className="mono page-head__meta">
            7 parts · ~{minutes} min · The One-Way Door
          </span>
        </div>

        <header className="specimen-head">
          <div className="specimen-head__copy">
            <p className="mono specimen-head__eyebrow">One brief. Seven parts. One call.</p>
            <h1 className="specimen-head__title">{SPECIMEN.title}</h1>
            <p className="specimen-head__standfirst">{SPECIMEN.standfirst}</p>
          </div>
          <div className="specimen-head__summary">
            <div className="specimen-head__call">
              <span className="mono">The call</span>
              <p>{SPECIMEN.result}</p>
            </div>
            <div className="specimen-head__shift">
              <span className="mono">What changed</span>
              <p>{SPECIMEN.shift}</p>
            </div>
            <Link to="/workbench?recipe=one-way-door" className="btn btn--ink">
              Run this stack on your brief <ArrowRight size={15} />
            </Link>
          </div>
        </header>

        <blockquote className="specimen-quote">
          <span className="mono">From the record</span>
          <p>“{SPECIMEN.quote}”</p>
        </blockquote>

        <div className="specimen-layout">
          <aside className="specimen-side" aria-label="Record contents">
            <div className="specimen-side__sticky">
              <p className="mono specimen-side__label">In this record</p>
              <ol className="specimen-toc">
                {SPECIMEN.parts.map((item, index) => {
                  const part = PARTS_BY_SLUG[item.slug];
                  const family = FAMILY_BY_ID[part.family];
                  return (
                    <li key={item.slug}>
                      <a href={`#record-${item.slug}`}>
                        <span className="mono">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="specimen-toc__dot"
                          style={{ background: family.color }}
                          aria-hidden="true"
                        />
                        <span>{part.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <div className="specimen-side__meta">
                <p className="mono">The stack</p>
                <p>{recipe?.name}</p>
                <p>
                  {recipe?.parts.length} parts · ~{recipe?.parts.reduce((sum, slug) => sum + PARTS_BY_SLUG[slug].minutes, 0)} min
                </p>
              </div>
              <p className="specimen-side__note">{SPECIMEN.note}</p>
            </div>
          </aside>

          <article className="record">
            <div className="record-brief">
              <span className="mono">The brief, as it arrived</span>
              <p>{SPECIMEN.brief}</p>
            </div>

            {SPECIMEN.parts.map((item, index) => {
              const part = PARTS_BY_SLUG[item.slug];
              const family = FAMILY_BY_ID[part.family];
              const style = {
                "--part-color": family.color,
                "--part-soft": family.colorSoft,
                "--part-ink": family.colorInk,
              } as CSSProperties;
              return (
                <section
                  key={item.slug}
                  id={`record-${item.slug}`}
                  className="record-part"
                  style={style}
                  aria-labelledby={`record-title-${item.slug}`}
                >
                  <header className="record-part__head">
                    <div className="record-part__label">
                      <span className="mono">
                        {String(index + 1).padStart(2, "0")} / {part.no < 10 ? "0" : ""}
                        {part.no} · {family.name}
                      </span>
                      <span className="record-part__status mono">
                        <CheckIcon size={11} /> {TYPE_LABELS[part.makes]}
                      </span>
                    </div>
                    <div className="record-part__title-row">
                      <span className="record-part__glyph" aria-hidden="true">
                        <PartGlyph name={part.slug} size={44} strokeWidth={1.7} />
                      </span>
                      <div>
                        <h2 id={`record-title-${item.slug}`}>{part.name}</h2>
                        <p>{part.tagline}</p>
                      </div>
                    </div>
                  </header>

                  <dl className="record-part__blocks">
                    {item.blocks.map((block) => {
                      const highlight = HIGHLIGHT_LABELS.has(block.label);
                      return (
                        <div
                          key={block.label}
                          className={`record-block${highlight ? " record-block--highlight" : ""}`}
                        >
                          <dt className="mono">{block.label}</dt>
                          <dd>{block.text}</dd>
                        </div>
                      );
                    })}
                  </dl>

                  <footer className="record-part__foot">
                    <Link to={`/parts/${part.slug}`} className="tlink">
                      Read the part: {part.name} <ArrowUpRight size={13} />
                    </Link>
                    <span className="mono">
                      {part.takes[0]} → {part.makes}
                    </span>
                  </footer>
                </section>
              );
            })}

            <div className="record-end">
              <div>
                <span className="mono">That’s one run.</span>
                <h2>
                  Yours will sound
                  <br />
                  <em>like you.</em>
                </h2>
              </div>
              <div>
                <p>
                  Steal this stack, then change the brief. The parts hold their shape; your
                  situation does the rest.
                </p>
                <div className="record-end__actions">
                  <Link to="/workbench?recipe=one-way-door" className="btn btn--ink">
                    Run the One-Way Door <ArrowRight size={15} />
                  </Link>
                  <Link to="/stacks" className="tlink">
                    All five stacks <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
