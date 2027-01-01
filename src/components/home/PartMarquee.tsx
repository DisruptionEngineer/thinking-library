import { FAMILY_BY_ID } from "../../data/families";
import { PARTS } from "../../data/parts";
import { StarIcon } from "../Icons";

/**
 * A printer's strip of all 24 parts. Decorative: the full list lives in the
 * catalogue below and in the library.
 */
export function PartMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {PARTS.map((part) => (
              <span className="marquee__item" key={`${copy}-${part.slug}`}>
                <StarIcon
                  size={9}
                  style={{ color: FAMILY_BY_ID[part.family].color }}
                />
                {part.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
