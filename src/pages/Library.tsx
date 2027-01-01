import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FAMILIES, FAMILY_BY_ID } from "../data/families";
import { PARTS, searchParts } from "../data/parts";
import type { FamilyId } from "../data/types";
import { usePageMeta } from "../lib/hooks";
import { ArrowRight, CloseIcon, SearchIcon } from "../components/Icons";
import { PartCard } from "../components/PartCard";

const FAMILY_IDS = new Set(FAMILIES.map((family) => family.id));

function isFamilyId(value: string | null): value is FamilyId {
  return Boolean(value && FAMILY_IDS.has(value as FamilyId));
}

export function Library() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const familyParam = params.get("family");
  const family = isFamilyId(familyParam) ? familyParam : null;
  const searchRef = useRef<HTMLInputElement>(null);

  usePageMeta(
    family ? `${FAMILY_BY_ID[family].name} parts` : "The 24 parts",
    "Browse all 24 parts of The Thinking Library: small, typed thinking moves for framing, widening, testing, and deciding.",
  );

  const results = useMemo(() => {
    const byQuery = searchParts(query);
    return family ? byQuery.filter((part) => part.family === family) : byQuery;
  }, [query, family]);

  const activeFamily = family ? FAMILY_BY_ID[family] : null;

  function setQuery(next: string) {
    const nextParams = new URLSearchParams(params);
    if (next.trim()) nextParams.set("q", next);
    else nextParams.delete("q");
    setParams(nextParams, { replace: true });
  }

  function setFamily(next: FamilyId | null) {
    const nextParams = new URLSearchParams(params);
    if (next) nextParams.set("family", next);
    else nextParams.delete("family");
    setParams(nextParams, { replace: true });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const count = results.length;
  const resultLabel = `${count} ${count === 1 ? "part" : "parts"}`;

  return (
    <main id="main" className="page library-page">
      <div className="wrap">
        <header className="page-head library-head">
          <div className="page-head__top">
            <p className="mono section-tag">§ The library — Vol. 01</p>
            <span className="mono page-head__meta">
              {PARTS.length} parts · {FAMILIES.length} jobs · 1 shared vocabulary
            </span>
          </div>
          <div className="library-head__grid">
            <h1 className="library-head__title">
              All the parts.
              <br />
              <em>Pick your job.</em>
            </h1>
            <div className="library-head__aside">
              <p>
                Twenty-four small moves for the work of thinking. Search for the
                situation, filter by the job—then read the spec, steal the prompt, or add
                the part to a stack.
              </p>
              <p className="mono library-head__hint">
                Press <kbd>/</kbd> to search
              </p>
            </div>
          </div>
        </header>

        <div className="lib-toolbar">
          <div className="lib-search">
            <SearchIcon size={20} />
            <label htmlFor="lib-search-input" className="sr-only">
              Search the library
            </label>
            <input
              ref={searchRef}
              id="lib-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by question, situation, or part…"
              autoComplete="off"
              aria-controls="library-results"
            />
            {query && (
              <button
                type="button"
                className="lib-search__clear"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
              >
                <CloseIcon size={14} />
              </button>
            )}
          </div>

          <div className="lib-filters" role="group" aria-label="Filter by job">
            <button
              type="button"
              className={`lib-filter${!family ? " is-active" : ""}`}
              aria-pressed={!family}
              onClick={() => setFamily(null)}
            >
              All <span>{PARTS.length}</span>
            </button>
            {FAMILIES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`lib-filter${family === item.id ? " is-active" : ""}`}
                aria-pressed={family === item.id}
                onClick={() => setFamily(item.id)}
                style={{ "--family": item.color } as CSSProperties}
              >
                <i aria-hidden="true" />
                {item.name} <span>{PARTS.filter((p) => p.family === item.id).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lib-resultbar">
          <p className="mono" aria-live="polite" id="library-results">
            {resultLabel}
            {activeFamily ? ` in ${activeFamily.name}` : ""}
            {query.trim() ? ` for “${query.trim()}”` : ""}
          </p>
          {(query || family) && (
            <button
              type="button"
              className="tlink lib-reset"
              onClick={() => {
                setParams(new URLSearchParams(), { replace: true });
                searchRef.current?.focus();
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        {count > 0 ? (
          <div className="lib-grid">
            {results.map((part) => (
              <PartCard key={part.slug} part={part} />
            ))}
          </div>
        ) : (
          <div className="lib-empty">
            <span className="glyph-empty" aria-hidden="true">
              ∅
            </span>
            <h2>No part by that name.</h2>
            <p>
              Try a plainer word: <em>decision</em>, <em>option</em>, <em>risk</em>,{" "}
              <em>question</em>, <em>test</em>. Or clear the filters and browse the tray.
            </p>
            <div className="lib-empty__actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setParams(new URLSearchParams(), { replace: true });
                  searchRef.current?.focus();
                }}
              >
                Clear filters
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setQuery("test")}
              >
                Try “test”
              </button>
            </div>
          </div>
        )}

        <footer className="library-foot">
          <div>
            <p className="mono section-tag">Don’t know where to start?</p>
            <h2 className="library-foot__title">
              Bring the brief.
              <br />
              <em>We’ll suggest a stack.</em>
            </h2>
          </div>
          <div className="library-foot__actions">
            <p>
              Can’t name the part you need? The workbench reads your brief, points to a
              likely stack, and lets you swap parts until it fits.
            </p>
            <div>
              <Link to="/workbench" className="btn btn--ink">
                Open the workbench <ArrowRight size={15} />
              </Link>
              <Link to="/stacks" className="tlink">
                Or browse the five prebuilt stacks <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
