import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import { FAMILY_BY_ID } from "../data/families";
import { RECIPES } from "../data/stacks";
import { checkStack } from "../lib/stack";
import { usePageMeta } from "../lib/hooks";
import { ArrowRight, ArrowUpRight, CheckIcon } from "../components/Icons";
import { PartGlyph } from "../components/PartGlyph";
import { RECIPE_ACCENTS } from "../components/RecipeCard";

export function Stacks() {
  usePageMeta(
    "Five stacks",
    "Five prebuilt sequences of thinking parts: for a one-way door, a stuck problem, a plan that feels too good, a clean no, and a blank page.",
  );

  return (
    <main id="main" className="page stacks-page">
      <div className="wrap">
        <header className="page-head stacks-head">
          <div className="page-head__top">
            <p className="mono section-tag">§ Stacks — Five routes</p>
            <span className="mono page-head__meta">
              5 stacks · 6–7 parts each · every link typed
            </span>
          </div>
          <div className="stacks-head__grid">
            <h1 className="stacks-head__title">
              Five ways
              <br />
              <em>through.</em>
            </h1>
            <div className="stacks-head__aside">
              <p>
                A stack is a sequence of parts, ordered so each output feeds the next.
                Start with one whole, drop a part, or rebuild it around your own brief in
                the workbench.
              </p>
              <div className="stacks-head__links">
                <Link to="/workbench" className="btn btn--ink">
                  Build your own <ArrowRight size={15} />
                </Link>
                <Link to="/library" className="tlink">
                  Browse the 24 parts <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="stack-rows">
          {RECIPES.map((recipe) => {
            const check = checkStack(recipe.parts);
            const accent = RECIPE_ACCENTS[recipe.id];
            const style = {
              "--accent": accent?.accent ?? "var(--orange)",
              "--accent-ink": accent?.ink ?? "var(--orange-ink)",
              "--accent-soft": accent?.soft ?? "var(--orange-soft)",
            } as CSSProperties;
            const isSpecimen = recipe.id === "one-way-door";

            return (
              <article key={recipe.id} className="stack-row" style={style}>
                <div className="stack-row__copy">
                  <div className="stack-row__meta">
                    <span className="mono stack-row__no">Stack {recipe.no} / 05</span>
                    <span className="mono stack-row__stat">
                      {check.parts.length} parts · ~{check.minutes} min
                    </span>
                  </div>
                  <h2 className="stack-row__name">{recipe.name}</h2>
                  <p className="stack-row__tagline">{recipe.tagline}</p>
                  <p className="stack-row__when">{recipe.when}</p>

                  <div className="stack-row__brief">
                    <span className="mono">A brief this is built for</span>
                    <p>“{recipe.brief}”</p>
                  </div>

                  <div className="stack-row__notes">
                    <div>
                      <span className="mono">The sequence</span>
                      <p>{recipe.sequence}</p>
                    </div>
                    <div>
                      <span className="mono">You leave with</span>
                      <p>{recipe.outcome}</p>
                    </div>
                  </div>

                  <div className="stack-row__actions">
                    <Link
                      to={`/workbench?recipe=${recipe.id}`}
                      className="btn btn--ink"
                    >
                      Run this stack <ArrowRight size={15} />
                    </Link>
                    {isSpecimen && (
                      <Link to="/specimen" className="tlink">
                        See it worked end to end <ArrowUpRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="stack-row__chain">
                  <div className="chain__head">
                    <span className="mono">The stack, in order</span>
                    <span className="mono chain__fits">
                      <CheckIcon size={11} /> all ports fit
                    </span>
                  </div>
                  <ol className="chain__list">
                    {check.parts.map((part, index) => {
                      const family = FAMILY_BY_ID[part.family];
                      const incoming =
                        index === 0 ? part.takes[0] : check.parts[index - 1].makes;
                      return (
                        <li key={`${part.slug}-${index}`}>
                          <Link
                            to={`/parts/${part.slug}`}
                            className="chain__part"
                            style={
                              {
                                "--part-color": family.color,
                                "--part-soft": family.colorSoft,
                                "--part-ink": family.colorInk,
                              } as CSSProperties
                            }
                          >
                            <span className="chain__seq mono">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="chain__glyph" aria-hidden="true">
                              <PartGlyph name={part.slug} size={29} strokeWidth={1.8} />
                            </span>
                            <span className="chain__name">{part.name}</span>
                            <span className="chain__type mono">
                              {incoming} → {part.makes}
                            </span>
                            <ArrowUpRight size={15} className="chain__arrow" />
                          </Link>
                          {index < check.parts.length - 1 && (
                            <div className="chain__connector" aria-hidden="true">
                              <span className="chain__wire" />
                              <span className="mono">
                                {part.makes} → {check.parts[index + 1].name} · fits
                              </span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                  <p className="chain__foot mono">
                    Brief in → {check.endType ?? "next move"} out
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <section className="stacks-end">
          <div>
            <p className="mono section-tag">None of these quite fit?</p>
            <h2 className="stacks-end__title">
              Bring the brief.
              <br />
              <em>Start from a blank stack.</em>
            </h2>
          </div>
          <div className="stacks-end__aside">
            <p>
              The workbench reads your brief, suggests a route, lets you swap any part,
              and compiles the whole thing into a run sheet you can use with a model—or
              by hand.
            </p>
            <Link to="/workbench" className="btn btn--ink">
              Open the workbench <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
