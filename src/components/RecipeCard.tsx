import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import type { Recipe } from "../data/types";
import { FAMILY_BY_ID } from "../data/families";
import { checkStack } from "../lib/stack";
import { workbenchLinkForRecipe } from "../lib/site";
import { ArrowUpRight } from "./Icons";
import { PartGlyph } from "./PartGlyph";

export const RECIPE_ACCENTS: Record<
  string,
  { accent: string; ink: string; soft: string }
> = {
  "one-way-door": {
    accent: "var(--orange)",
    ink: "var(--orange-ink)",
    soft: "var(--orange-soft)",
  },
  "stuck-problem": {
    accent: "var(--blue)",
    ink: "var(--blue)",
    soft: "var(--blue-soft)",
  },
  "too-good-plan": {
    accent: "var(--green)",
    ink: "var(--green)",
    soft: "var(--green-soft)",
  },
  "clean-no": {
    accent: "var(--violet)",
    ink: "var(--violet)",
    soft: "var(--violet-soft)",
  },
  "blank-page": {
    accent: "#9a6500",
    ink: "#7e4f00",
    soft: "var(--yellow-soft)",
  },
};

interface RecipeCardProps {
  recipe: Recipe;
  /** Shortens the copy for the home page. */
  compact?: boolean;
}

export function RecipeCard({ recipe, compact = false }: RecipeCardProps) {
  const check = checkStack(recipe.parts);
  const accent = RECIPE_ACCENTS[recipe.id] ?? {
    accent: "var(--orange)",
    ink: "var(--orange-ink)",
    soft: "var(--orange-soft)",
  };

  return (
    <Link
      to={workbenchLinkForRecipe(recipe.id)}
      className={`recipe-card${compact ? " recipe-card--compact" : ""}`}
      style={
        {
          "--accent": accent.accent,
          "--accent-ink": accent.ink,
          "--accent-soft": accent.soft,
        } as CSSProperties
      }
    >
      <div className="recipe-card__top">
        <span className="recipe-card__no mono">Stack {recipe.no}</span>
        <span className="mono recipe-card__stat">
          {check.parts.length} parts · ~{check.minutes} min
        </span>
      </div>

      <div className="recipe-card__ticks" aria-hidden="true">
        {check.parts.map((part, i) => (
          <span
            key={`${part.slug}-${i}`}
            style={{ background: FAMILY_BY_ID[part.family].color }}
          />
        ))}
      </div>

      <h3 className="recipe-card__name">{recipe.name}</h3>
      <p className="recipe-card__tagline">{recipe.tagline}</p>
      {!compact && <p className="recipe-card__when">{recipe.when}</p>}

      {!compact && (
        <div className="recipe-card__brief">
          <span className="mono">Try it on</span>
          <p>“{recipe.brief}”</p>
        </div>
      )}

      <div className="recipe-card__flow" aria-label={`Stack: ${recipe.name}`}>
        {check.parts.map((part, i) => (
          <span className="recipe-card__chip" key={`${part.slug}-${i}`}>
            {i > 0 && (
              <span className="recipe-card__arrow" aria-hidden="true">
                →
              </span>
            )}
            <PartGlyph name={part.slug} size={17} strokeWidth={1.8} />
            <span>{part.name}</span>
          </span>
        ))}
      </div>

      <div className="recipe-card__foot">
        <span className="recipe-card__out">{recipe.outcome}</span>
        <span className="recipe-card__go" aria-hidden="true">
          <span className="mono">Open stack</span>
          <ArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  );
}
