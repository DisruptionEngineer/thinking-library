import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FAMILY_BY_ID, typeList, TYPE_LABELS } from "../../data/families";
import { PARTS_BY_SLUG } from "../../data/parts";
import { RECIPES } from "../../data/stacks";
import type { Recipe } from "../../data/types";
import {
  isFifteenSecondQuestion,
  type Recommendation,
  type StackCheck,
} from "../../lib/stack";
import { QUICK_BRIEFS } from "../../lib/site";
import { useCopy } from "../../lib/hooks";
import {
  ArrowRight,
  CheckIcon,
  ChevronDown,
  ChevronUp,
  CloseIcon,
  DragHandle,
  LinkIcon,
  PlusIcon,
  WarningIcon,
} from "../Icons";
import { PartGlyph } from "../PartGlyph";

interface BuildViewProps {
  brief: string;
  setBrief: (value: string) => void;
  stack: string[];
  check: StackCheck;
  recipeId: string | null;
  activeRecipe: Recipe | null;
  matchesRecipe: boolean;
  recommendation: Recommendation | null;
  shareUrl: string;
  onApplyRecommendation: (recipe: Recipe) => void;
  onApplyRecipe: (recipe: Recipe) => void;
  onOpenPicker: () => void;
  onRemove: (index: number) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onReorder: (from: number, to: number) => void;
  onStartRun: () => void;
}

export function BuildView({
  brief,
  setBrief,
  stack,
  check,
  recipeId,
  activeRecipe,
  matchesRecipe,
  recommendation,
  shareUrl,
  onApplyRecommendation,
  onApplyRecipe,
  onOpenPicker,
  onRemove,
  onMove,
  onReorder,
  onStartRun,
}: BuildViewProps) {
  const { copied, copy } = useCopy();
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const [overrideFor, setOverrideFor] = useState<string | null>(null);
  const quick = isFifteenSecondQuestion(brief);
  const showQuick = quick && overrideFor !== brief.trim();
  const startIssue = check.issues.find(
    (issue) => issue.kind === "start" || issue.kind === "unknown",
  );
  const canCompile = brief.trim().length > 0 && check.parts.length > 0 && !showQuick;

  const issuesByIndex = useMemo(() => {
    const map = new Map<number, string>();
    for (const issue of check.issues) {
      if (issue.kind === "link") map.set(issue.index, issue.message);
    }
    return map;
  }, [check.issues]);

  const stackName = matchesRecipe && activeRecipe ? activeRecipe.name : "Custom stack";
  const rec = recommendation?.recipe ?? null;
  const recInUse = Boolean(rec && recipeId === rec.id && matchesRecipe);

  return (
    <div className="wb-build">
      <header className="wb-head">
        <div>
          <h1 className="wb-title">
            Bring the brief.
            <br />
            <em>Build the stack.</em>
          </h1>
          <p className="wb-sub">
            This page doesn’t call an AI. It compiles your thinking stack into a run
            sheet—a prompt for any model, or a worksheet for your own brain.
          </p>
        </div>
        <div className="wb-steps" aria-label="Workbench steps">
          <span className="wb-flow-step is-done">
            <i>01</i> Brief
          </span>
          <span className="wb-flow-step is-active">
            <i>02</i> Stack
          </span>
          <span className="wb-flow-step">
            <i>03</i> Run sheet
          </span>
        </div>
      </header>

      <div className="wb-build__grid">
        <aside className="wb-brief-col" aria-label="Your brief">
          <div className="wb-panel wb-brief">
            <div className="wb-panel__top">
              <span className="mono">01 / The brief</span>
              <span className="mono">{brief.length} / 1200</span>
            </div>
            <label htmlFor="wb-brief" className="wb-brief__label">
              What are you trying to think through?
            </label>
            <textarea
              id="wb-brief"
              className="wb-textarea"
              value={brief}
              onChange={(event) => setBrief(event.target.value.slice(0, 1200))}
              placeholder="A few sentences: what’s happening, what’s at stake, and what you’re trying to decide."
              rows={8}
              spellCheck
            />
            <p className="wb-brief__hint" id="wb-brief-hint">
              Plain words are fine. You don’t need a perfect question—that’s what Frame is
              for.
            </p>

            <div className="wb-suggest-wrap" aria-live="polite">
              {showQuick ? (
                <div className="wb-quick">
                  <span className="mono wb-quick__kicker">
                    House rule 01 <span aria-hidden="true">·</span> stop here
                  </span>
                  <h2>Could a human answer this in 15 seconds?</h2>
                  <p>Then answer it and proceed. This one doesn’t earn a stack.</p>
                  <button
                    type="button"
                    className="tlink"
                    onClick={() => setOverrideFor(brief.trim())}
                  >
                    I still want a stack <ArrowRight size={13} />
                  </button>
                </div>
              ) : rec ? (
                <div className={`wb-suggest${recInUse ? " is-in-use" : ""}`}>
                  <div className="wb-suggest__top">
                    <span className="mono">Suggested route</span>
                    <span className="mono">
                      {rec.parts.length} parts · ~
                      {rec.parts.reduce(
                        (sum, slug) => sum + (PARTS_BY_SLUG[slug]?.minutes ?? 0),
                        0,
                      )}{" "}
                      min
                    </span>
                  </div>
                  <h2>{rec.name}</h2>
                  <p>{rec.tagline}</p>
                  {recInUse ? (
                    <span className="wb-suggest__inuse">
                      <CheckIcon size={13} /> In use
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--sm btn--ink"
                      onClick={() => onApplyRecommendation(rec)}
                    >
                      {stack.length > 0 ? "Use this route instead" : "Use this stack"}{" "}
                      <ArrowRight size={13} />
                    </button>
                  )}
                </div>
              ) : (
                <div className="wb-suggest wb-suggest--empty">
                  <span className="mono">Suggested route</span>
                  <p>
                    Write a sentence of brief and we’ll point to the prebuilt stack that
                    fits the shape of the problem.
                  </p>
                </div>
              )}
            </div>

            <div className="wb-try">
              <span className="mono">Try one:</span>
              <div>
                {QUICK_BRIEFS.map((item) => (
                  <button key={item} type="button" onClick={() => setBrief(item)}>
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="wb-rule">
              <span className="mono">House rule 01</span>
              <p>
                Could a human answer it within 15 seconds? Then answer it and proceed.
                Not every question earns a stack.
              </p>
            </div>
          </div>

          <p className="wb-local-note mono">
            No account. Your brief, stack, and answers stay in this browser.
          </p>
        </aside>

        <section className="wb-stack-col" aria-labelledby="wb-stack-title">
          <div className="wb-stack-head">
            <div>
              <div className="wb-panel__top wb-panel__top--light">
                <span className="mono">02 / Your stack</span>
                {recipeId && matchesRecipe ? (
                  <span className="mono">Recipe {activeRecipe?.no} / 05</span>
                ) : (
                  <span className="mono">{stack.length > 0 ? "Built by hand" : "Empty tray"}</span>
                )}
              </div>
              <h2 id="wb-stack-title" className="wb-stack-name">
                {stack.length === 0 ? "An empty tray." : stackName}
              </h2>
              {matchesRecipe && activeRecipe ? (
                <p className="wb-stack-tag">{activeRecipe.tagline}</p>
              ) : (
                <p className="wb-stack-tag">
                  {stack.length === 0
                    ? "Add a part, or borrow one of the five routes."
                    : "Add, drop, or reorder parts. The workbench checks the ports as you go."}
                </p>
              )}
            </div>
            <div className="wb-stack-meta">
              <div>
                <strong>{check.parts.length}</strong>
                <span className="mono">parts</span>
              </div>
              <div>
                <strong>{check.minutes || 0}</strong>
                <span className="mono">min</span>
              </div>
            </div>
          </div>

          {stack.length === 0 ? (
            <div className="wb-empty">
              <div className="wb-empty__mark" aria-hidden="true">
                <span className="mono">01</span>
                <span className="wb-empty__plus">+</span>
                <span className="mono">24</span>
              </div>
              <h3>Start with one part—or a whole route.</h3>
              <p>
                Not sure where to begin? A prebuilt stack comes with its own example
                brief. Or open the tray and choose the first part yourself.
              </p>
              <div className="wb-empty__buttons">
                <button type="button" className="btn btn--signal" onClick={onOpenPicker}>
                  Add your first part <PlusIcon size={15} />
                </button>
                <Link to="/library" className="tlink wb-tlink">
                  Or read the 24 specs <ArrowRight size={13} />
                </Link>
              </div>
              <div className="wb-empty__recipes">
                <span className="mono">Or borrow a route</span>
                <div>
                  {RECIPES.map((recipe) => (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => onApplyRecipe(recipe)}
                    >
                      <span className="mono">{recipe.no}</span>
                      {recipe.name}
                      <ArrowRight size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="wb-startline">
                <span className="mono wb-startline__label">Your brief</span>
                <span className="wb-startline__wire" aria-hidden="true" />
                <span className="mono wb-startline__text">
                  reads as a <strong>situation</strong>
                </span>
              </div>
              {startIssue && (
                <div className="wb-warning">
                  <span className="mono">Loose start</span>
                  <p>{startIssue.message}</p>
                </div>
              )}

              <ol className="wb-list">
                {check.parts.map((part, index) => {
                  const family = FAMILY_BY_ID[part.family];
                  const incoming =
                    index === 0 ? part.takes[0] : check.parts[index - 1].makes;
                  const linkIssue = issuesByIndex.get(index + 1);
                  const next = check.parts[index + 1];
                  const style = {
                    "--family": family.color,
                    "--family-soft": family.colorSoft,
                    "--family-ink": family.colorInk,
                  } as CSSProperties;
                  return (
                    <li
                      key={part.slug}
                      className={`wb-item-wrap${dragIndex === index ? " is-dragging" : ""}${
                        dragOver === index && dragIndex !== index ? " is-dragover" : ""
                      }`}
                      draggable
                      onDragStart={(event) => {
                        setDragIndex(index);
                        event.dataTransfer.effectAllowed = "move";
                        event.dataTransfer.setData("text/plain", String(index));
                      }}
                      onDragOver={(event) => {
                        event.preventDefault();
                        event.dataTransfer.dropEffect = "move";
                        setDragOver(index);
                      }}
                      onDragLeave={() => {
                        setDragOver((current) => (current === index ? null : current));
                      }}
                      onDrop={(event) => {
                        event.preventDefault();
                        if (dragIndex !== null && dragIndex !== index) {
                          onReorder(dragIndex, index);
                        }
                        setDragIndex(null);
                        setDragOver(null);
                      }}
                      onDragEnd={() => {
                        setDragIndex(null);
                        setDragOver(null);
                      }}
                    >
                      <div className="wb-item" style={style}>
                        <span className="wb-item__handle" title="Drag to reorder">
                          <DragHandle size={15} />
                        </span>
                        <span className="wb-item__seq mono">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <Link
                          to={`/parts/${part.slug}`}
                          className="wb-item__glyph"
                          aria-label={`Read the ${part.name} spec`}
                        >
                          <PartGlyph name={part.slug} size={35} strokeWidth={1.8} />
                        </Link>
                        <div className="wb-item__body">
                          <div className="wb-item__title">
                            <Link to={`/parts/${part.slug}`} className="wb-item__name">
                              {part.name}
                            </Link>
                            <span className="mono wb-item__family">{family.name}</span>
                            <span className="mono wb-item__time">~{part.minutes} min</span>
                          </div>
                          <p className="wb-item__tagline">{part.tagline}</p>
                          <div className="wb-item__ports mono">
                            <span>
                              in <b>{incoming}</b>
                            </span>
                            <span aria-hidden="true">→</span>
                            <span>
                              out <b>{part.makes}</b>
                            </span>
                          </div>
                        </div>
                        <div className="wb-item__controls">
                          <button
                            type="button"
                            className="wb-ctrl"
                            onClick={() => onMove(index, -1)}
                            disabled={index === 0}
                            aria-label={`Move ${part.name} up`}
                            title="Move up"
                          >
                            <ChevronUp size={14} />
                          </button>
                          <button
                            type="button"
                            className="wb-ctrl"
                            onClick={() => onMove(index, 1)}
                            disabled={index === check.parts.length - 1}
                            aria-label={`Move ${part.name} down`}
                            title="Move down"
                          >
                            <ChevronDown size={14} />
                          </button>
                          <button
                            type="button"
                            className="wb-ctrl wb-ctrl--remove"
                            onClick={() => onRemove(index)}
                            aria-label={`Remove ${part.name} from the stack`}
                            title="Remove part"
                          >
                            <CloseIcon size={14} />
                          </button>
                        </div>
                      </div>
                      {next && (
                        <div
                          className={`wb-connector${linkIssue ? " is-loose" : ""}`}
                          aria-hidden="true"
                        >
                          <span className="wb-connector__wire" />
                          {linkIssue ? (
                            <span className="mono wb-connector__label wb-connector__label--loose">
                              <WarningIcon size={12} /> loose link · {part.name} returns{" "}
                              {TYPE_LABELS[part.makes]} — {next.name} reads{" "}
                              {typeList(next.takes)}
                            </span>
                          ) : (
                            <span className="mono wb-connector__label">
                              <CheckIcon size={11} /> {part.makes} → {next.name} · fits
                            </span>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="wb-list-foot">
                <button type="button" className="wb-add" onClick={onOpenPicker}>
                  <PlusIcon size={16} /> Add another part
                </button>
                <span className="mono wb-list-foot__hint">
                  Drag the handle, or use the arrows, to reorder.
                </span>
              </div>

              <div className="wb-actions">
                <div className="wb-actions__fit">
                  {check.isClean ? (
                    <span className="wb-fit wb-fit--ok">
                      <CheckIcon size={13} /> Every port fits. Ready when you are.
                    </span>
                  ) : (
                    <span className="wb-fit wb-fit--loose">
                      <span className="wb-fit__mark" aria-hidden="true">
                        !
                      </span>
                      {check.issues.length} loose {check.issues.length === 1 ? "link" : "links"} — still
                      runnable, with a bridge note.
                    </span>
                  )}
                  <p className="wb-actions__hint">
                    {showQuick
                      ? "House rule 01 says answer it and proceed. Override the gate above to compile a stack."
                      : !brief.trim()
                      ? "Add a brief on the left to compile the run sheet."
                      : !check.parts.length
                        ? "Add at least one part to compile."
                        : "Next: compile a run sheet for this brief and these parts."}
                  </p>
                </div>
                <div className="wb-actions__buttons">
                  <button
                    type="button"
                    className="btn wb-btn-outline"
                    onClick={() => void copy(shareUrl)}
                  >
                    {copied ? (
                      <>
                        <CheckIcon size={14} /> Link copied
                      </>
                    ) : (
                      <>
                        <LinkIcon size={14} /> Copy link
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn--signal btn--lg wb-compile"
                    disabled={!canCompile}
                    onClick={onStartRun}
                  >
                    Compile the run sheet <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
