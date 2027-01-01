import {
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { FAMILY_BY_ID } from "../../data/families";
import type { StackCheck } from "../../lib/stack";
import { compileRecordMarkdown, compileStackPrompt } from "../../lib/stack";
import { downloadText, useCopy } from "../../lib/hooks";
import {
  ArrowLeft,
  ArrowRight,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  LinkIcon,
  PrintIcon,
} from "../Icons";
import { PartGlyph } from "../PartGlyph";

export type RunTab = "worksheet" | "prompt" | "record";

interface RunViewProps {
  brief: string;
  check: StackCheck;
  answers: Record<string, string>;
  setAnswer: (slug: string, value: string) => void;
  nextMove: string;
  setNextMove: (value: string) => void;
  step: number;
  setStep: (step: number) => void;
  runTab: RunTab;
  setRunTab: (tab: RunTab) => void;
  shareUrl: string;
  onBackToBuild: () => void;
  onStartFresh: () => void;
}

const TABS: { id: RunTab; no: string; label: string }[] = [
  { id: "worksheet", no: "01", label: "Worksheet" },
  { id: "prompt", no: "02", label: "Prompt for a model" },
  { id: "record", no: "03", label: "Record" },
];

export function RunView({
  brief,
  check,
  answers,
  setAnswer,
  nextMove,
  setNextMove,
  step,
  setStep,
  runTab,
  setRunTab,
  shareUrl,
  onBackToBuild,
  onStartFresh,
}: RunViewProps) {
  const prompt = compileStackPrompt(brief, check.slugs);
  const promptCopy = useCopy();
  const linkCopy = useCopy();
  const markdownCopy = useCopy();
  const date = new Date();
  const dateISO = date.toISOString().slice(0, 10);
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
  const answered = check.parts.filter((part) => (answers[part.slug] ?? "").trim().length > 0)
    .length;
  const recordReady = answered > 0 && nextMove.trim().length > 0;
  const safeStep = Math.min(Math.max(step, 0), Math.max(check.parts.length - 1, 0));
  const part = check.parts[safeStep];
  const answer = part ? (answers[part.slug] ?? "") : "";
  const activeTabIndex = TABS.findIndex((tab) => tab.id === runTab);
  const recordMarkdown = compileRecordMarkdown({
    brief,
    slugs: check.slugs,
    answers,
    nextMove,
    createdAt: dateISO,
  });
  const lastStepRef = useRef(safeStep);
  const lastTabRef = useRef(runTab);

  useEffect(() => {
    if (lastStepRef.current === safeStep && lastTabRef.current === runTab) return;
    lastStepRef.current = safeStep;
    lastTabRef.current = runTab;
    document.getElementById("wb-run-body")?.scrollIntoView({ block: "start" });
  }, [safeStep, runTab]);

  function handleTabKey(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (activeTabIndex + 1) % TABS.length
        : (activeTabIndex - 1 + TABS.length) % TABS.length;
    setRunTab(TABS[nextIndex].id);
    document.getElementById(`run-tab-${TABS[nextIndex].id}`)?.focus();
  }

  if (!part) {
    return (
      <div className="wb-run">
        <p className="wb-sub">This stack is empty. Go back and add a part.</p>
        <button type="button" className="btn wb-btn-outline" onClick={onBackToBuild}>
          <ArrowLeft size={14} /> Back to the stack
        </button>
      </div>
    );
  }

  return (
    <div className="wb-run">
      <header className="wb-runhead">
        <div className="wb-runhead__copy">
          <button type="button" className="wb-backlink" onClick={onBackToBuild}>
            <ArrowLeft size={14} /> Edit the stack
          </button>
          <h1 className="wb-title">
            Your <em>run sheet.</em>
          </h1>
          <p className="wb-sub">
            Work it through on the page, or copy the compiled prompt into any model. The
            choice is yours—nothing here calls an AI for you.
          </p>
        </div>
        <div className="wb-runhead__aside">
          <div className="wb-runhead__stats">
            <div>
              <strong>{check.parts.length}</strong>
              <span className="mono">parts</span>
            </div>
            <div>
              <strong>~{check.minutes}</strong>
              <span className="mono">min</span>
            </div>
            <div>
              <strong>{answered}</strong>
              <span className="mono">answered</span>
            </div>
          </div>
          <div className="wb-runhead__actions">
            <button
              type="button"
              className="btn wb-btn-outline btn--sm"
              onClick={() => void linkCopy.copy(shareUrl)}
            >
              {linkCopy.copied ? (
                <>
                  <CheckIcon size={13} /> Link copied
                </>
              ) : (
                <>
                  <LinkIcon size={13} /> Copy link
                </>
              )}
            </button>
            <button type="button" className="tlink wb-tlink" onClick={onStartFresh}>
              Start over
            </button>
          </div>
        </div>
      </header>

      <div id="wb-run-body" className="wb-runsheet">
        <div className="wb-runsheet__head">
          <div>
            <span className="mono wb-runsheet__kicker">Run sheet · {dateLabel}</span>
            <h2 className="wb-runsheet__brief">{brief || "Untitled brief"}</h2>
          </div>
          <div className="wb-runsheet__stack">
            {check.parts.map((item) => {
              const family = FAMILY_BY_ID[item.family];
              return (
                <span
                  key={item.slug}
                  title={item.name}
                  style={{ "--dot": family.color } as CSSProperties}
                >
                  <i aria-hidden="true" />
                  {item.name}
                </span>
              );
            })}
          </div>
        </div>

        <div className="wb-tabs" role="tablist" aria-label="Run sheet view">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`run-tab-${tab.id}`}
              aria-selected={runTab === tab.id}
              aria-controls={`run-panel-${tab.id}`}
              tabIndex={runTab === tab.id ? 0 : -1}
              className={`wb-tab${runTab === tab.id ? " is-active" : ""}`}
              onClick={() => setRunTab(tab.id)}
              onKeyDown={handleTabKey}
            >
              <span className="mono">{tab.no}</span>
              {tab.label}
              {tab.id === "record" && answered > 0 && (
                <span className="wb-tab__count">
                  {answered}/{check.parts.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {runTab === "worksheet" && (
          <div
            className="wb-ws"
            id="run-panel-worksheet"
            role="tabpanel"
            aria-labelledby="run-tab-worksheet"
          >
            <aside className="wb-ws__steps" aria-label="Stack progress">
              <p className="mono wb-ws__steps-title">The route</p>
              <ol>
                {check.parts.map((item, index) => {
                  const family = FAMILY_BY_ID[item.family];
                  const done = (answers[item.slug] ?? "").trim().length > 0;
                  return (
                    <li key={item.slug}>
                      <button
                        type="button"
                        className={`wb-stepbtn${index === safeStep ? " is-current" : ""}${
                          done ? " is-done" : ""
                        }`}
                        aria-current={index === safeStep ? "step" : undefined}
                        onClick={() => setStep(index)}
                        style={{ "--dot": family.color } as CSSProperties}
                      >
                        <span className="wb-stepbtn__no mono">
                          {done ? <CheckIcon size={12} /> : String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="wb-stepbtn__name">{item.name}</span>
                        <i className="wb-stepbtn__dot" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ol>
              <div className="wb-ws__progress">
                <div className="wb-ws__bar" aria-hidden="true">
                  <span style={{ width: `${(answered / check.parts.length) * 100}%` }} />
                </div>
                <p className="mono">
                  {answered} of {check.parts.length} answered · autosaved
                </p>
              </div>
            </aside>

            <div
              className="wb-step"
              id="wb-step"
              style={
                {
                  "--family": FAMILY_BY_ID[part.family].color,
                  "--family-soft": FAMILY_BY_ID[part.family].colorSoft,
                  "--family-ink": FAMILY_BY_ID[part.family].colorInk,
                } as CSSProperties
              }
            >
              <div className="wb-step__top">
                <span className="mono">
                  Part {String(safeStep + 1).padStart(2, "0")} of{" "}
                  {String(check.parts.length).padStart(2, "0")}
                </span>
                <span className="mono">
                  {FAMILY_BY_ID[part.family].name} · ~{part.minutes} min
                </span>
              </div>

              <div className="wb-step__title">
                <span className="wb-step__glyph" aria-hidden="true">
                  <PartGlyph name={part.slug} size={58} strokeWidth={1.7} />
                </span>
                <div>
                  <h2>{part.name}</h2>
                  <p>{part.tagline}</p>
                </div>
              </div>

              <p className="wb-step__instruction">{part.instruction}</p>

              <div className="wb-step__grid">
                <div className="wb-step__questions">
                  <span className="mono">Ask yourself</span>
                  <ul>
                    {part.questions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </div>
                <div className="wb-step__output">
                  <span className="mono">Aim for</span>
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

              <details className="wb-step__method">
                <summary className="mono">
                  Show the method · {part.steps.length} steps
                </summary>
                <ol>
                  {part.steps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </details>

              <div className="wb-step__answer">
                <label htmlFor="wb-answer" className="mono">
                  Your answer · {part.name}
                </label>
                <textarea
                  id="wb-answer"
                  className="wb-answer"
                  value={answer}
                  onChange={(event) => setAnswer(part.slug, event.target.value)}
                  placeholder={`Write your output of ${part.name} here. A few honest sentences beat a perfect one.`}
                  rows={8}
                />
                <div className="wb-step__answer-meta">
                  <span className="mono">{answer.trim().length} characters</span>
                  <span className="mono">Saved in this browser</span>
                </div>
              </div>

              <div className="wb-step__nav">
                <button
                  type="button"
                  className="btn wb-btn-outline"
                  onClick={() => setStep(Math.max(0, safeStep - 1))}
                  disabled={safeStep === 0}
                >
                  <ArrowLeft size={14} /> Previous
                </button>
                <span className="mono wb-step__count">
                  {String(safeStep + 1).padStart(2, "0")} /{" "}
                  {String(check.parts.length).padStart(2, "0")}
                </span>
                {safeStep < check.parts.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={() => setStep(Math.min(check.parts.length - 1, safeStep + 1))}
                  >
                    Next part <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={() => setRunTab("record")}
                  >
                    Make my record <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {runTab === "prompt" && (
          <div
            className="wb-promptpane"
            id="run-panel-prompt"
            role="tabpanel"
            aria-labelledby="run-tab-prompt"
          >
            <div className="wb-promptpane__intro">
              <div>
                <span className="mono">Prompt for a model</span>
                <h2>One prompt. Your stack. Any model.</h2>
                <p>
                  It includes your brief, each part’s method, the questions to answer, and
                  the shape of the output. Paste it into the model you already use—this
                  page won’t call one for you.
                </p>
              </div>
              <div className="wb-promptpane__meta">
                <span className="mono">
                  ≈ {prompt.trim().split(/\s+/).length} words ·{" "}
                  {check.parts.length} parts
                </span>
                {!check.isClean && (
                  <span className="mono wb-warn-chip">
                    {check.issues.length} loose link
                    {check.issues.length === 1 ? "" : "s"} — bridge note included
                  </span>
                )}
              </div>
            </div>

            <div
              className="promptbox wb-promptbox"
              style={{ "--family": "var(--orange)" } as CSSProperties}
            >
              <div className="promptbox__bar">
                <span className="mono">
                  <span className="promptbox__dot" aria-hidden="true" /> prompt /
                  {check.parts.length}-part-run.txt
                </span>
                <button
                  type="button"
                  className={`promptbox__copy${promptCopy.copied ? " is-copied" : ""}`}
                  onClick={() => void promptCopy.copy(prompt)}
                >
                  {promptCopy.copied ? (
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
              <pre className="promptbox__pre wb-promptbox__pre" tabIndex={0}>
                {prompt}
              </pre>
            </div>

            <div className="wb-promptpane__foot">
              <p>
                <strong>How to use it:</strong> paste the whole prompt in one message. If a
                model starts to drift, reply “continue from part X, keep the labels.”
              </p>
              <button
                type="button"
                className="tlink"
                onClick={() => setRunTab("worksheet")}
              >
                Prefer to think it through yourself? <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}

        {runTab === "record" && (
          <div
            className="wb-recordpane"
            id="run-panel-record"
            role="tabpanel"
            aria-labelledby="run-tab-record"
          >
            {answered === 0 ? (
              <div className="wb-record-empty">
                <span className="mono">Record</span>
                <h2>Nothing written down yet.</h2>
                <p>
                  Answer at least one part in the worksheet and your record will appear
                  here—ready to copy, download, or print. Or take the prompt to a model
                  and bring the answer back.
                </p>
                <div>
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={() => setRunTab("worksheet")}
                  >
                    Open the worksheet <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="tlink"
                    onClick={() => setRunTab("prompt")}
                  >
                    Copy the prompt instead
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="wb-record-actions">
                  <div>
                    <span className="mono">Your thinking record</span>
                    <p>
                      {recordReady
                        ? "Saved in this browser. Copy the Markdown, download it, or print it."
                        : "Name one next move below to finish this record. Export unlocks when you do."}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn wb-btn-outline btn--sm"
                      onClick={() => void markdownCopy.copy(recordMarkdown)}
                      disabled={!recordReady}
                      aria-describedby={!recordReady ? "record-not-ready" : undefined}
                    >
                      {markdownCopy.copied ? (
                        <>
                          <CheckIcon size={13} /> Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} /> Copy Markdown
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn wb-btn-outline btn--sm"
                      onClick={() =>
                        downloadText(`thinking-record-${dateISO}.md`, recordMarkdown)
                      }
                      disabled={!recordReady}
                      aria-describedby={!recordReady ? "record-not-ready" : undefined}
                    >
                      <DownloadIcon size={13} /> .md
                    </button>
                    <button
                      type="button"
                      className="btn wb-btn-outline btn--sm"
                      onClick={() => window.print()}
                      disabled={!recordReady}
                      aria-describedby={!recordReady ? "record-not-ready" : undefined}
                    >
                      <PrintIcon size={13} /> Print
                    </button>
                  </div>
                </div>

                {!recordReady && (
                  <div className="wb-record-rule" id="record-not-ready" role="note">
                    <span className="mono">House rule 02</span>
                    <p>
                      If it doesn’t change what you do next, it isn’t thinking yet. Name
                      one concrete move in the field below to finish this record.
                    </p>
                  </div>
                )}

                <article className="wb-record">
                  <header className="wb-record__head">
                    <div className="wb-record__topline">
                      <span className="mono">Thinking record</span>
                      <span className="mono">{dateLabel}</span>
                    </div>
                    <h2>{brief}</h2>
                    <div className="wb-record__stack">
                      {check.parts.map((item, i) => (
                        <span key={item.slug}>
                          {String(i + 1).padStart(2, "0")} {item.name}
                        </span>
                      ))}
                    </div>
                  </header>

                  {check.parts.map((item, index) => {
                    const family = FAMILY_BY_ID[item.family];
                    const text = (answers[item.slug] ?? "").trim();
                    return (
                      <section
                        key={item.slug}
                        className="wb-record__part"
                        style={{ "--dot": family.color } as CSSProperties}
                      >
                        <header>
                          <span className="mono">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3>{item.name}</h3>
                          <span className="mono wb-record__family">{family.name}</span>
                        </header>
                        {text ? (
                          <p className="wb-record__answer">{text}</p>
                        ) : (
                          <p className="wb-record__answer wb-record__answer--empty">
                            Not answered.
                          </p>
                        )}
                      </section>
                    );
                  })}

                  <section className="wb-record__nextmove">
                    <label htmlFor="wb-next-move" className="mono">
                      The next move — one concrete action this week
                    </label>
                    <textarea
                      id="wb-next-move"
                      value={nextMove}
                      onChange={(event) => setNextMove(event.target.value)}
                      placeholder="Write one thing you’ll actually do. Then put it somewhere you’ll see it."
                      rows={2}
                    />
                  </section>

                  <footer className="wb-record__foot">
                    {recordReady ? (
                      <>
                        <p className="mono">
                          Made with The Thinking Library · {dateLabel}
                        </p>
                        <p className="mono">
                          Rule 02 — If it doesn’t change what you do next, it isn’t
                          thinking yet.
                        </p>
                      </>
                    ) : (
                      <p className="mono">
                        Unfinished draft · {dateLabel} · no next move named yet.
                      </p>
                    )}
                  </footer>
                </article>

                <div className="wb-record__after">
                  <button
                    type="button"
                    className="tlink"
                    onClick={() => setRunTab("worksheet")}
                  >
                    <ArrowLeft size={13} /> Edit your answers
                  </button>
                  <p className="mono">
                    A share link carries the brief and stack only—not your answers.
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
