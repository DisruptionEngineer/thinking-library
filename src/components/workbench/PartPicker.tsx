import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { FAMILIES, FAMILY_BY_ID } from "../../data/families";
import { PARTS, searchParts } from "../../data/parts";
import type { FamilyId, Part } from "../../data/types";
import { checkStack } from "../../lib/stack";
import { CloseIcon, PlusIcon, SearchIcon } from "../Icons";
import { PartGlyph } from "../PartGlyph";

interface PartPickerProps {
  stack: string[];
  onAdd: (slug: string) => void;
  onClose: () => void;
}

export function PartPicker({ stack, onAdd, onClose }: PartPickerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<FamilyId | null>(null);
  const check = checkStack(stack);
  const last = check.parts[check.parts.length - 1];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("is-locked");
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("is-locked");
    };
  }, []);

  const { fits, rest } = useMemo(() => {
    const byQuery = query.trim() ? searchParts(query) : PARTS;
    const byFamily = family ? byQuery.filter((part) => part.family === family) : byQuery;
    const available = byFamily.filter((part) => !stack.includes(part.slug));
    if (last) {
      return {
        fits: available.filter((part) => part.takes.includes(last.makes)),
        rest: available.filter((part) => !part.takes.includes(last.makes)),
      };
    }
    return {
      fits: available.filter((part) => part.takes.includes("situation")),
      rest: available.filter((part) => !part.takes.includes("situation")),
    };
  }, [query, family, stack, last]);

  const inStack = useMemo(
    () =>
      stack
        .map((slug) => PARTS.find((part) => part.slug === slug))
        .filter((part): part is Part => Boolean(part)),
    [stack],
  );

  const noNextFits = useMemo(() => {
    if (!last) return false;
    return !PARTS.some(
      (part) => !stack.includes(part.slug) && part.takes.includes(last.makes),
    );
  }, [last, stack]);

  function close() {
    dialogRef.current?.close();
    onClose();
  }

  function pick(slug: string) {
    onAdd(slug);
    close();
  }

  const fitsLabel = last
    ? `Fits right after ${last.name}`
    : "Good places to start";

  return (
    <dialog
      ref={dialogRef}
      className="part-picker"
      aria-labelledby="picker-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="picker__inner">
        <header className="picker__head">
          <div>
            <p className="mono picker__kicker">The library / add a part</p>
            <h2 id="picker-title">What does this stack need next?</h2>
          </div>
          <button
            type="button"
            className="icon-btn picker__close"
            onClick={close}
            aria-label="Close part picker"
          >
            <CloseIcon size={17} />
          </button>
        </header>

        <div className="picker__controls">
          <div className="picker__search">
            <SearchIcon size={18} />
            <label htmlFor="picker-search" className="sr-only">
              Search for a part
            </label>
            <input
              ref={inputRef}
              id="picker-search"
              type="search"
              placeholder="Search by name, question, or situation…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="lib-search__clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <CloseIcon size={13} />
              </button>
            )}
          </div>
          <div className="picker__filters" role="group" aria-label="Filter by job">
            <button
              type="button"
              className={`picker__filter${!family ? " is-active" : ""}`}
              aria-pressed={!family}
              onClick={() => setFamily(null)}
            >
              All
            </button>
            {FAMILIES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`picker__filter${family === item.id ? " is-active" : ""}`}
                aria-pressed={family === item.id}
                onClick={() => setFamily(item.id)}
              >
                <i style={{ background: item.color }} aria-hidden="true" />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="picker__scroll">
          {inStack.length > 0 && (
            <div className="picker__in-stack">
              <span className="mono">In this stack</span>
              <div>
                {inStack.map((part) => (
                  <span key={part.slug} className="picker__in-chip">
                    <PartGlyph name={part.slug} size={15} strokeWidth={1.9} />
                    {part.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {noNextFits && last && (
            <div className="picker__notice" role="note">
              <span className="mono">End of the line</span>
              <p>
                <strong>{last.name}</strong> is the end of this stack. Nothing in the
                library takes <code>{last.makes}</code>. Anything you add next is a loose
                link—allowed, and flagged in the workbench.
              </p>
            </div>
          )}

          {fits.length > 0 && (
            <section className="picker__group" aria-labelledby="picker-fits">
              <div className="picker__group-head">
                <h3 id="picker-fits">{fitsLabel}</h3>
                <span className="mono">
                  {last ? `accepts ${last.makes}` : "accepts a situation"}
                </span>
              </div>
              <div className="picker__list">
                {fits.map((part) => (
                  <PickerRow key={part.slug} part={part} onPick={pick} />
                ))}
              </div>
            </section>
          )}

          {rest.length > 0 && (
            <section className="picker__group" aria-labelledby="picker-rest">
              <div className="picker__group-head">
                <h3 id="picker-rest">
                  {noNextFits
                    ? "Loose links"
                    : fits.length > 0 || query || family
                      ? "Everything else"
                      : "All parts"}
                </h3>
                <span className="mono">
                  {noNextFits
                    ? "allowed — the workbench will flag it"
                    : fits.length > 0
                      ? "loose fit — allowed, but flag it"
                      : "the rest of the tray"}
                </span>
              </div>
              <div className="picker__list">
                {rest.map((part) => (
                  <PickerRow key={part.slug} part={part} onPick={pick} />
                ))}
              </div>
            </section>
          )}

          {fits.length === 0 && rest.length === 0 && (
            <div className="picker__empty">
              <p>No part by that name on the tray.</p>
              <button type="button" className="tlink" onClick={() => setQuery("")}>
                Clear the search
              </button>
            </div>
          )}
        </div>

        <footer className="picker__foot">
          <p className="mono">
            Parts are added to the end. Drag or use the arrows to reorder after.
          </p>
          <p className="mono">
            {check.parts.length} in stack · {fits.length} fit next
          </p>
        </footer>
      </div>
    </dialog>
  );
}

function PickerRow({ part, onPick }: { part: Part; onPick: (slug: string) => void }) {
  const family = FAMILY_BY_ID[part.family];
  const accepted =
    part.takes.length > 1
      ? `${part.takes[0]} +${part.takes.length - 1} more`
      : part.takes[0];
  return (
    <button
      type="button"
      className="picker-row"
      onClick={() => onPick(part.slug)}
      style={
        {
          "--family": family.color,
          "--family-soft": family.colorSoft,
          "--family-ink": family.colorInk,
        } as CSSProperties
      }
    >
      <span className="picker-row__glyph" aria-hidden="true">
        <PartGlyph name={part.slug} size={32} strokeWidth={1.8} />
      </span>
      <span className="picker-row__body">
        <span className="picker-row__top">
          <span className="mono">
            {String(part.no).padStart(2, "0")} / {family.name}
          </span>
          <span className="mono picker-row__type">
            accepts {accepted} → {part.makes}
          </span>
        </span>
        <span className="picker-row__name">{part.name}</span>
        <span className="picker-row__tag">{part.tagline}</span>
      </span>
      <span className="picker-row__add" aria-hidden="true">
        <PlusIcon size={15} />
      </span>
    </button>
  );
}
