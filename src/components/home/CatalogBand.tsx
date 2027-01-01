import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FAMILIES } from "../../data/families";
import { PARTS_BY_FAMILY } from "../../data/parts";
import { ArrowRight, ArrowUpRight } from "../Icons";
import { PartGlyph } from "../PartGlyph";

export function CatalogBand() {
  return (
    <section className="catalog" id="library" aria-labelledby="catalog-title">
      <div className="wrap">
        <div className="catalog__head">
          <div>
            <p className="mono section-tag">§ 02 — The library</p>
            <h2 id="catalog-title" className="catalog__title">
              Twenty-four parts.
              <br />
              <em>Four jobs.</em>
            </h2>
          </div>
          <div className="catalog__aside">
            <p>
              Every part is one small, typed move. You don’t need all of them. You need
              the one for the job you’re in—then the one that follows.
            </p>
            <Link to="/library" className="btn">
              Open the full library <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="catalog__grid">
          {FAMILIES.map((family) => (
            <section
              key={family.id}
              className="family-col"
              aria-labelledby={`family-${family.id}`}
              style={
                {
                  "--family": family.color,
                  "--family-soft": family.colorSoft,
                  "--family-ink": family.colorInk,
                } as CSSProperties
              }
            >
              <div className="family-col__top">
                <span className="mono family-col__job-no">Job {family.no}</span>
                <span className="mono family-col__count">
                  {PARTS_BY_FAMILY[family.id].length} parts
                </span>
              </div>
              <h3 id={`family-${family.id}`} className="family-col__name">
                <Link to={`/library?family=${family.id}`}>{family.name}</Link>
              </h3>
              <p className="family-col__job">{family.job}</p>
              <p className="family-col__blurb">{family.blurb}</p>

              <ul className="family-col__list">
                {PARTS_BY_FAMILY[family.id].map((part) => (
                  <li key={part.slug}>
                    <Link className="part-row" to={`/parts/${part.slug}`}>
                      <span className="mono part-row__no">
                        {String(part.no).padStart(2, "0")}
                      </span>
                      <span className="part-row__glyph" aria-hidden="true">
                        <PartGlyph name={part.slug} size={27} strokeWidth={1.8} />
                      </span>
                      <span className="part-row__body">
                        <span className="part-row__name">{part.name}</span>
                        <span className="part-row__tag">{part.tagline}</span>
                      </span>
                      <ArrowUpRight size={16} className="part-row__arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="catalog__foot">
          <p className="mono">
            <span className="catalog__foot-mark" aria-hidden="true">
              ✳
            </span>{" "}
            Not sure what you need? Start with Frame. It’s rarely the wrong first move.
          </p>
          <div className="catalog__foot-links">
            <Link to="/parts/frame" className="tlink">
              Read part 01: Frame <ArrowUpRight size={14} />
            </Link>
            <Link to="/library" className="tlink">
              Search all 24 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
