import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Part } from "../data/types";
import { FAMILY_BY_ID } from "../data/families";
import { ArrowUpRight } from "./Icons";
import { PartGlyph } from "./PartGlyph";

interface PartCardProps {
  part: Part;
}

export function PartCard({ part }: PartCardProps) {
  const family = FAMILY_BY_ID[part.family];
  return (
    <Link
      to={`/parts/${part.slug}`}
      className="part-card"
      style={
        {
          "--family": family.color,
          "--family-soft": family.colorSoft,
          "--family-ink": family.colorInk,
        } as CSSProperties
      }
    >
      <div className="part-card__top">
        <span className="mono part-card__no">
          Part {String(part.no).padStart(2, "0")}
        </span>
        <span className="part-card__family mono">
          <span className="part-card__family-dot" aria-hidden="true" />
          {family.name}
        </span>
      </div>

      <div className="part-card__main">
        <div className="part-card__glyph" aria-hidden="true">
          <PartGlyph name={part.slug} size={62} strokeWidth={1.7} />
        </div>
        <div className="part-card__copy">
          <h2 className="part-card__name">{part.name}</h2>
          <p className="part-card__tag">{part.tagline}</p>
        </div>
      </div>

      <div className="part-card__body">
        <p className="part-card__line">{part.oneLiner}</p>
      </div>

      <div className="part-card__foot">
        <span className="mono part-card__type">
          {part.takes[0]} <span aria-hidden="true">→</span> {part.makes}
        </span>
        <span className="mono part-card__time">~{part.minutes} min</span>
        <span className="part-card__arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </div>
    </Link>
  );
}
