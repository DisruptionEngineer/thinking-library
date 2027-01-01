import { Link } from "react-router-dom";
import { RECIPES } from "../../data/stacks";
import { ArrowRight } from "../Icons";
import { RecipeCard } from "../RecipeCard";

const FEATURED_IDS = ["one-way-door", "stuck-problem", "too-good-plan"];

export function StacksBand() {
  const featured = FEATURED_IDS.map(
    (id) => RECIPES.find((recipe) => recipe.id === id)!,
  );
  return (
    <section className="stacks-home" id="stacks" aria-labelledby="stacks-title">
      <div className="wrap">
        <div className="stacks-home__head">
          <div>
            <p className="mono section-tag">§ 03 — Stacks</p>
            <h2 id="stacks-title" className="stacks-home__title">
              Parts are the unit.
              <br />
              <em>A stack is the sentence.</em>
            </h2>
          </div>
          <div className="stacks-home__aside">
            <p>
              One part gives you a better question. A few in order give you a way through.
              These are three of our five prebuilt routes—each typed end to end, each with
              a brief to try.
            </p>
            <Link to="/stacks" className="tlink">
              See all five stacks <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="stacks-home__grid">
          {featured.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        <div className="stacks-home__foot">
          <div className="stacks-home__more">
            <span className="mono">The other two</span>
            <Link to="/workbench?recipe=clean-no" className="tlink">
              The Clean No <ArrowRight size={13} />
            </Link>
            <Link to="/workbench?recipe=blank-page" className="tlink">
              The Blank Page <ArrowRight size={13} />
            </Link>
          </div>
          <div className="stacks-home__build">
            <p>
              Or don’t use a recipe at all. Bring a brief; we’ll suggest a stack from the{" "}
              <Link to="/library" className="inline-link">
                full library
              </Link>
              .
            </p>
            <Link to="/workbench" className="btn btn--ink">
              Open the workbench <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
