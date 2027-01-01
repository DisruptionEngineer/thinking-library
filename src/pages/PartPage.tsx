import { useEffect, type CSSProperties } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FAMILY_BY_ID,
  TYPE_LABELS,
  typeList,
} from "../data/families";
import { getPart, neighbours } from "../data/parts";
import { recipesWithPart } from "../data/stacks";
import { addPartToDraft } from "../lib/storage";
import { compilePartPrompt } from "../lib/stack";
import { useCopy, usePageMeta } from "../lib/hooks";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  PlusIcon,
} from "../components/Icons";
import { PartGlyph } from "../components/PartGlyph";

const TOC = [
  { href: "#when", label: "When to use it" },
  { href: "#example", label: "A worked example" },
  { href: "#method", label: "How to run it" },
  { href: "#prompt", label: "The prompt" },
  { href: "#watch", label: "Where it goes wrong" },
  { href: "#pairs", label: "Pairs well with" },
];

export function PartPage() {
  const { slug = "" } = useParams();
  const part = getPart(slug);
  const navigate = useNavigate();
  const copyState = useCopy();

  usePageMeta(
    part
      ? `${part.name}: ${part.tagline.replace(/\.$/, "")}`
      : "Part not found",
    part?.oneLiner,
  );

  useEffect(() => {
    if (!part) return;
    // Make direct anchor loads sit below the sticky header.
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1));
      el?.scrollIntoView({ block: "start" });
    }
  }, [part]);

  if (!part) {
    return (
      <main id="main" className="page">
        <div className="wrap">
          <p className="mono section-tag">404 — Part not found</p>
          <h1 className="notfound__title">That part isn’t on the tray.</h1>
          <p className="notfound__copy">
            There are 24 parts in the library. This isn’t one of them.
          </p>
          <Link to="/library" className="btn btn--ink">
            Browse the library <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    );
  }

  const family = FAMILY_BY_ID[part.family];
  const { prev, next } = neighbours(part.slug);
  const prompt = compilePartPrompt(part);
  const recipes = recipesWithPart(part.slug);
  const style = {
    "--family": family.color,
    "--family-soft": family.colorSoft,
    "--family-ink": family.colorInk,
  } as CSSProperties;

  const addToStack = () => {
    addPartToDraft(part.slug);
    navigate(`/workbench?added=${encodeURIComponent(part.slug)}`);
  };

  return (
    <main id="main" className="page part-page" style={style}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/library" className="crumbs__back">
            <ArrowLeft size={14} /> The library
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/library?family=${family.id}`} className="crumbs__family">
            {family.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="crumbs__current" aria-current="page">
            {part.name}
          </span>
        </nav>

        <header className="part-hero">
          <div className="part-hero__copy">
            <p className="part-hero__kicker">
              <span className="mono">Part {String(part.no).padStart(2, "0")} / 24</span>
              <span aria-hidden="true">·</span>
              <span className="mono">{family.name}</span>
              <span aria-hidden="true">·</span>
              <span className="mono">~{part.minutes} min</span>
            </p>
            <h1 className="part-hero__title">{part.name}</h1>
            <p className="part-hero__tag">{part.tagline}</p>
            <p className="part-hero__thesis">{part.thesis}</p>

            <div className="part-hero__actions">
              <button type="button" className="btn btn--ink btn--lg" onClick={addToStack}>
                Add to a stack <PlusIcon size={15} />
              </button>
              <button
                type="button"
                className="btn btn--lg part-copy-btn"
                onClick={() => void copyState.copy(prompt)}
              >
                {copyState.copied ? (
                  <>
                    Prompt copied <CheckIcon size={15} />
                  </>
                ) : (
                  <>
                    Copy the prompt <CopyIcon size={15} />
                  </>
                )}
              </button>
              <a href="#prompt" className="tlink">
                See the prompt <ArrowRight size={13} />
              </a>
            </div>
            <p className="sr-only" aria-live="polite">
              {copyState.copied ? "Prompt copied to clipboard." : ""}
            </p>
          </div>

          <div className="part-hero__plate" aria-hidden="true">
            <div className="part-hero__plate-top">
              <span className="mono">Specimen no. {String(part.no).padStart(2, "0")}</span>
              <span className="mono">{family.name}</span>
            </div>
            <div className="part-hero__glyph" data-ghost={family.no}>
              <PartGlyph name={part.slug} size={150} strokeWidth={1.45} />
            </div>
            <div className="part-hero__ports">
              <div>
                <span className="mono">Takes</span>
                <strong>{typeList(part.takes)}</strong>
              </div>
              <span className="part-hero__port-arrow" aria-hidden="true">
                →
              </span>
              <div>
                <span className="mono">Returns</span>
                <strong>{TYPE_LABELS[part.makes]}</strong>
              </div>
            </div>
          </div>
        </header>

        <div className="part-layout">
          <div className="part-main">
            <section className="part-pull">
              <span className="part-pull__mark" aria-hidden="true">
                “
              </span>
              <p>{part.rule}</p>
            </section>

            <section className="part-section" id="when">
              <div className="part-section__head">
                <span className="mono">01</span>
                <h2>When to reach for it</h2>
              </div>
              <div className="part-when">
                <div className="part-when__col part-when__col--yes">
                  <h3 className="part-when__label">
                    <span className="dot dot--yes" aria-hidden="true" /> Reach for it
                  </h3>
                  <ul>
                    {part.when.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="part-when__col part-when__col--no">
                  <h3 className="part-when__label">
                    <span className="dot dot--no" aria-hidden="true" /> Don’t reach for it
                  </h3>
                  <ul>
                    {part.skip.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="part-section" id="example">
              <div className="part-section__head">
                <span className="mono">02</span>
                <h2>A small specimen</h2>
                <p className="part-section__note">One brief in. One contract out.</p>
              </div>
              <div className="example">
                <div className="example__brief">
                  <span className="mono example__label">The brief</span>
                  <p>“{part.example.brief}”</p>
                </div>
                <div className="example__output">
                  <span className="mono example__label">What comes back</span>
                  {part.example.blocks.map((block) => (
                    <div className="example__block" key={block.label}>
                      <h3>{block.label}</h3>
                      <p>{block.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="part-section" id="method">
              <div className="part-section__head">
                <span className="mono">03</span>
                <h2>How to run it</h2>
              </div>
              <ol className="run-steps">
                {part.steps.map((step, index) => (
                  <li key={step}>
                    <span className="run-steps__no" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>

              <div className="part-subgrid">
                <div className="part-questions">
                  <span className="mono sub-label">Ask yourself</span>
                  <ul>
                    {part.questions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </div>
                <div className="part-contract">
                  <span className="mono sub-label">The output contract</span>
                  <ul>
                    {part.output.map((field) => (
                      <li key={field.label}>
                        <strong>{field.label}</strong>
                        <span>{field.hint}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="part-section" id="prompt">
              <div className="part-section__head">
                <span className="mono">04</span>
                <h2>The prompt</h2>
                <p className="part-section__note">
                  Ready for any model. Copy, paste, replace the brief.
                </p>
              </div>
              <div className="promptbox">
                <div className="promptbox__bar">
                  <span className="mono">
                    <span className="promptbox__dot" aria-hidden="true" /> prompt /
                    {part.slug}.txt
                  </span>
                  <button
                    type="button"
                    className={`promptbox__copy${copyState.copied ? " is-copied" : ""}`}
                    onClick={() => void copyState.copy(prompt)}
                  >
                    {copyState.copied ? (
                      <>
                        <CheckIcon size={13} /> Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon size={13} /> Copy prompt
                      </>
                    )}
                  </button>
                </div>
                <pre className="promptbox__pre" tabIndex={0}>
                  {prompt}
                </pre>
              </div>
            </section>

            <section className="part-section" id="watch">
              <div className="part-section__head">
                <span className="mono">05</span>
                <h2>Where it goes wrong</h2>
              </div>
              <ul className="watch-list">
                {part.watch.map((item, i) => (
                  <li key={item}>
                    <span className="mono" aria-hidden="true">
                      W/{String(i + 1).padStart(2, "0")}
                    </span>
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="part-section" id="pairs">
              <div className="part-section__head">
                <span className="mono">06</span>
                <h2>Pairs well with</h2>
              </div>
              <div className="pair-grid">
                {part.pairs.map((pairSlug) => {
                  const pair = getPart(pairSlug);
                  if (!pair) return null;
                  const pairFamily = FAMILY_BY_ID[pair.family];
                  return (
                    <Link
                      key={pair.slug}
                      to={`/parts/${pair.slug}`}
                      className="pair-card"
                      style={
                        {
                          "--pair-color": pairFamily.color,
                          "--pair-soft": pairFamily.colorSoft,
                        } as CSSProperties
                      }
                    >
                      <span className="pair-card__glyph" aria-hidden="true">
                        <PartGlyph name={pair.slug} size={32} strokeWidth={1.8} />
                      </span>
                      <span className="pair-card__copy">
                        <span className="mono">
                          {String(pair.no).padStart(2, "0")} / {pairFamily.name}
                        </span>
                        <strong>{pair.name}</strong>
                        <span>{pair.tagline}</span>
                      </span>
                      <ArrowUpRight size={17} className="pair-card__arrow" />
                    </Link>
                  );
                })}
              </div>
            </section>

            <nav className="part-pager" aria-label="Part navigation">
              {prev ? (
                <Link to={`/parts/${prev.slug}`} className="part-pager__link">
                  <span className="mono">
                    <ArrowLeft size={13} /> Previous · {String(prev.no).padStart(2, "0")}
                  </span>
                  <span className="part-pager__name">{prev.name}</span>
                </Link>
              ) : (
                <Link to="/library" className="part-pager__link">
                  <span className="mono">
                    <ArrowLeft size={13} /> Back to
                  </span>
                  <span className="part-pager__name">The Library</span>
                </Link>
              )}
              {next ? (
                <Link to={`/parts/${next.slug}`} className="part-pager__link part-pager__link--next">
                  <span className="mono">
                    Next · {String(next.no).padStart(2, "0")} <ArrowRight size={13} />
                  </span>
                  <span className="part-pager__name">{next.name}</span>
                </Link>
              ) : (
                <Link to="/library" className="part-pager__link part-pager__link--next">
                  <span className="mono">
                    The end <ArrowRight size={13} />
                  </span>
                  <span className="part-pager__name">Back to the library</span>
                </Link>
              )}
            </nav>
          </div>

          <aside className="part-side" aria-label="Part details">
            <div className="part-side__sticky">
              <div className="part-spec">
                <div className="part-spec__head">
                  <span className="mono">Spec sheet</span>
                  <span className="mono">{family.name}</span>
                </div>
                <dl>
                  <div>
                    <dt className="mono">Takes</dt>
                    <dd className="part-spec__types">
                      {part.takes.map((type) => (
                        <span key={type} className="type-chip">
                          {type}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="mono">Returns</dt>
                    <dd>
                      <span className="type-chip type-chip--out">{part.makes}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="mono">Time</dt>
                    <dd>About {part.minutes} minutes</dd>
                  </div>
                  <div>
                    <dt className="mono">Family</dt>
                    <dd>
                      {family.name} — {family.job}
                    </dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="btn btn--ink btn--block part-spec__add"
                  onClick={addToStack}
                >
                  Add to a stack <PlusIcon size={14} />
                </button>
                <p className="part-spec__note">
                  Your stack is kept in this browser. No account needed.
                </p>
              </div>

              <nav className="part-toc" aria-label="On this page">
                <span className="mono">On this page</span>
                {TOC.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              {recipes.length > 0 && (
                <div className="part-recipes">
                  <span className="mono">Appears in</span>
                  {recipes.map((recipe) => (
                    <Link key={recipe.id} to={`/workbench?recipe=${recipe.id}`}>
                      {recipe.name} <ArrowUpRight size={14} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
