import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { RECIPES, RECIPE_BY_ID } from "../data/stacks";
import { FAMILY_BY_ID, TYPE_LABELS } from "../data/families";
import { checkStack } from "../lib/stack";
import { ArrowRight } from "./Icons";
import { PartGlyph } from "./PartGlyph";

const FEATURED = [
  { id: "one-way-door", label: "A hard call" },
  { id: "stuck-problem", label: "A stuck problem" },
  { id: "too-good-plan", label: "A plan everyone loves" },
];

export function HeroShowcase() {
  const [activeId, setActiveId] = useState(FEATURED[0].id);
  const recipe = RECIPE_BY_ID[activeId] ?? RECIPES[0];
  const check = checkStack(recipe.parts);
  const last = check.parts[check.parts.length - 1];

  return (
    <div className="showcase">
      <div className="showcase__tabs" role="tablist" aria-label="Choose a situation">
        {FEATURED.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`hero-tab-${item.id}`}
              aria-selected={active}
              aria-controls="hero-showcase-panel"
              tabIndex={active ? 0 : -1}
              className={`showcase__tab${active ? " is-active" : ""}`}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const index = FEATURED.findIndex((f) => f.id === activeId);
                const next =
                  event.key === "ArrowRight"
                    ? (index + 1) % FEATURED.length
                    : (index - 1 + FEATURED.length) % FEATURED.length;
                setActiveId(FEATURED[next].id);
                document.getElementById(`hero-tab-${FEATURED[next].id}`)?.focus();
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        className="showcase__sheet"
        id="hero-showcase-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${activeId}`}
      >
        <span className="regmark regmark--tl" aria-hidden="true" />
        <span className="regmark regmark--tr" aria-hidden="true" />
        <span className="regmark regmark--bl" aria-hidden="true" />
        <span className="regmark regmark--br" aria-hidden="true" />

        <div className="showcase__top">
          <span className="mono">Stack {recipe.no} / 05</span>
          <span className="mono">
            {check.parts.length} parts · ~{check.minutes} min
          </span>
        </div>

        <h2 className="showcase__name">{recipe.name}</h2>
        <p className="showcase__tagline">{recipe.tagline}</p>

        <ol className="showcase__list" key={recipe.id}>
          {check.parts.map((part, index) => {
            const family = FAMILY_BY_ID[part.family];
            const incoming =
              index === 0 ? part.takes[0] : check.parts[index - 1].makes;
            return (
              <li
                key={part.slug}
                style={
                  {
                    "--i": index,
                    "--family-color": family.color,
                    "--family-soft": family.colorSoft,
                  } as CSSProperties
                }
              >
                <Link
                  className="showcase__row"
                  to={`/parts/${part.slug}`}
                >
                  <span className="showcase__seq mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="showcase__glyph">
                    <PartGlyph name={part.slug} size={25} strokeWidth={1.8} />
                  </span>
                  <span className="showcase__row-name">{part.name}</span>
                  <span className="showcase__type mono" aria-hidden="true">
                    {incoming} → {part.makes}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="showcase__foot">
          <span className="showcase__out mono">
            <span className="showcase__out-dot" aria-hidden="true" />
            Ends with {last ? TYPE_LABELS[last.makes] : "a next move"}
          </span>
          <Link to={`/workbench?recipe=${recipe.id}`} className="btn btn--ink btn--sm">
            Open this stack <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <p className="showcase__caption mono">
        <span aria-hidden="true">Fig. 01 —</span> A stack is just parts, in order, with their
        types matched.
      </p>
    </div>
  );
}
