import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PARTS_BY_SLUG } from "../data/parts";
import { RECIPE_BY_ID } from "../data/stacks";
import type { Recipe } from "../data/types";
import {
  checkStack,
  dedupeSlugs,
  isFifteenSecondQuestion,
  recommendRecipe,
} from "../lib/stack";
import { clearDraft, readDraft, writeDraft } from "../lib/storage";
import { usePageMeta } from "../lib/hooks";
import { BuildView } from "../components/workbench/BuildView";
import { RunView, type RunTab } from "../components/workbench/RunView";
import { PartPicker } from "../components/workbench/PartPicker";
import { CheckIcon, StarIcon } from "../components/Icons";

interface InitState {
  brief: string;
  stack: string[];
  recipeId: string | null;
  answers: Record<string, string>;
  nextMove: string;
  phase: "build" | "run";
  toast: string | null;
}

function validStack(slugs: string[]): string[] {
  return dedupeSlugs(slugs.filter((slug) => Boolean(PARTS_BY_SLUG[slug])));
}

function sameStringList(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function initialState(): InitState {
  const params = new URLSearchParams(window.location.search);
  const draft = readDraft();
  const draftStack = validStack(draft.stack);
  const draftRecipe = draft.recipeId && RECIPE_BY_ID[draft.recipeId] ? draft.recipeId : null;
  const draftAnswers = draft.answers ?? {};
  const draftBrief = draft.brief ?? "";
  const draftNextMove = draft.nextMove ?? "";
  const view = params.get("view") === "run";
  const withPhase = (
    state: Omit<InitState, "phase">,
  ): InitState => ({
    ...state,
    phase: view && state.stack.length > 0 ? "run" : "build",
  });

  const added = params.get("added");
  if (added && PARTS_BY_SLUG[added]) {
    const stack = dedupeSlugs([
      ...(draft.stack.includes(added) ? draft.stack : [...draft.stack, added]),
    ]).filter((slug) => Boolean(PARTS_BY_SLUG[slug]));
    return withPhase({
      brief: draftBrief,
      stack,
      recipeId: draftRecipe,
      answers: draftAnswers,
      nextMove: draftNextMove,
      toast: `${PARTS_BY_SLUG[added].name} added to the end of your stack.`,
    });
  }

  const stackParam = params.get("stack");
  if (stackParam !== null) {
    const stack = validStack(stackParam.split(","));
    const briefParam = params.get("brief");
    const sameAsDraft =
      stack.length > 0 &&
      sameStringList(stack, draftStack) &&
      (briefParam ?? draftBrief) === draftBrief;
    const brief = briefParam ?? (sameAsDraft ? draftBrief : "");
    const recipeParam = params.get("recipe");
    let recipeId: string | null = null;
    if (recipeParam && RECIPE_BY_ID[recipeParam] && sameStringList(RECIPE_BY_ID[recipeParam].parts, stack)) {
      recipeId = recipeParam;
    }
    return withPhase({
      brief,
      stack,
      recipeId,
      answers: sameAsDraft ? draftAnswers : {},
      nextMove: sameAsDraft ? draftNextMove : "",
      toast: stack.length > 0 ? "Stack loaded from link." : null,
    });
  }

  const recipeParam = params.get("recipe");
  if (recipeParam && RECIPE_BY_ID[recipeParam]) {
    const recipe = RECIPE_BY_ID[recipeParam];
    const brief = params.get("brief") ?? recipe.brief;
    const sameAsDraft = sameStringList(recipe.parts, draftStack) && brief === draftBrief;
    return withPhase({
      brief,
      stack: [...recipe.parts],
      recipeId: recipe.id,
      answers: sameAsDraft ? draftAnswers : {},
      nextMove: sameAsDraft ? draftNextMove : "",
      toast: null,
    });
  }

  if (params.get("suggest") === "1" && params.get("brief")) {
    const brief = (params.get("brief") ?? "").trim();
    const rec = isFifteenSecondQuestion(brief) ? null : recommendRecipe(brief);
    const stack = rec ? [...rec.recipe.parts] : [];
    const sameAsDraft = sameStringList(stack, draftStack) && brief === draftBrief;
    return withPhase({
      brief,
      stack,
      recipeId: rec ? rec.recipe.id : null,
      answers: sameAsDraft ? draftAnswers : {},
      nextMove: sameAsDraft ? draftNextMove : "",
      toast: rec
        ? `Reads like ${rec.recipe.name}. Stack suggested.`
        : isFifteenSecondQuestion(brief)
          ? "House rule 01 — could a human answer this in 15 seconds?"
          : null,
    });
  }

  return withPhase({
    brief: draftBrief,
    stack: draftStack,
    recipeId: draftRecipe,
    answers: draftAnswers,
    nextMove: draftNextMove,
    toast: null,
  });
}

export function Workbench() {
  const navigate = useNavigate();
  const [initial] = useState<InitState>(() => initialState());
  const [brief, setBrief] = useState(initial.brief);
  const [stack, setStack] = useState(initial.stack);
  const [recipeId, setRecipeId] = useState<string | null>(initial.recipeId);
  const [answers, setAnswers] = useState<Record<string, string>>(initial.answers);
  const [nextMove, setNextMove] = useState(initial.nextMove);
  const [phase, setPhase] = useState<"build" | "run">(initial.phase);
  const [runTab, setRunTab] = useState<RunTab>("worksheet");
  const [step, setStep] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(initial.toast);
  const cleanedUrl = useRef(false);
  const toastTimer = useRef<number | undefined>(undefined);

  usePageMeta(
    "The workbench",
    "Bring a brief, build a stack from the 24 thinking parts, and compile a run sheet you can use with any model or fill in by hand.",
  );

  const check = useMemo(() => checkStack(stack), [stack]);
  const recommendation = useMemo(() => recommendRecipe(brief), [brief]);
  const activeRecipe = recipeId ? (RECIPE_BY_ID[recipeId] ?? null) : null;
  const matchesRecipe = Boolean(
    activeRecipe && sameStringList(activeRecipe.parts, check.slugs),
  );

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (stack.length > 0) params.set("stack", stack.join(","));
    if (brief.trim()) params.set("brief", brief.trim());
    if (matchesRecipe && recipeId) params.set("recipe", recipeId);
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `${origin}/workbench?${params.toString()}`;
  }, [brief, stack, recipeId, matchesRecipe]);

  // Wipe the incoming query once it has been read into state. The draft lives
  // locally, so a refresh restores it without re-initialising from the link.
  useEffect(() => {
    if (cleanedUrl.current) return;
    cleanedUrl.current = true;
    if (window.location.search) {
      navigate(initial.phase === "run" ? "/workbench?view=run" : "/workbench", {
        replace: true,
      });
    }
  }, [navigate, initial.phase]);

  // Autosave the working draft (never sent anywhere).
  useEffect(() => {
    writeDraft({ brief, stack, answers, recipeId, nextMove });
  }, [brief, stack, answers, recipeId, nextMove]);

  // Jump to the top whenever the workbench changes phase.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [phase]);

  // Toast dismissal.
  useEffect(() => {
    if (!toast) return;
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(toastTimer.current);
  }, [toast]);

  function applyRecipe(recipe: Recipe, options: { fillBrief?: boolean; toast?: string } = {}) {
    setStack([...recipe.parts]);
    setRecipeId(recipe.id);
    if (options.fillBrief && !brief.trim()) setBrief(recipe.brief);
    setStep(0);
    if (options.toast) setToast(options.toast);
  }

  function addPart(slug: string) {
    const part = PARTS_BY_SLUG[slug];
    if (!part || stack.includes(slug)) return;
    setStack([...stack, slug]);
    setToast(`${part.name} added to the end of your stack.`);
  }

  function removePart(index: number) {
    setStack(stack.filter((_, i) => i !== index));
  }

  function movePart(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= stack.length) return;
    const next = [...stack];
    [next[index], next[target]] = [next[target], next[index]];
    setStack(next);
  }

  function reorderPart(from: number, to: number) {
    if (from === to || from < 0 || to < 0 || from >= stack.length || to >= stack.length) return;
    const next = [...stack];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setStack(next);
  }

  function setAnswer(slug: string, value: string) {
    setAnswers((current) => ({ ...current, [slug]: value }));
  }

  function startRun() {
    if (!brief.trim() || check.parts.length === 0) return;
    const firstUnanswered = check.parts.findIndex(
      (part) => (answers[part.slug] ?? "").trim().length === 0,
    );
    setStep(firstUnanswered >= 0 ? firstUnanswered : 0);
    setRunTab(firstUnanswered >= 0 ? "worksheet" : "record");
    setPhase("run");
    setToast(null);
    navigate("/workbench?view=run", { replace: true });
  }

  function backToBuild() {
    setPhase("build");
    setToast(null);
    navigate("/workbench", { replace: true });
  }

  function startFresh() {
    clearDraft();
    setBrief("");
    setStack([]);
    setRecipeId(null);
    setAnswers({});
    setNextMove("");
    setStep(0);
    setRunTab("worksheet");
    setPhase("build");
    setPickerOpen(false);
    setToast("A clean tray. Start with a brief or a part.");
    navigate("/workbench", { replace: true });
  }

  return (
    <main id="main" className="workbench">
      <div className="wrap">
        <div className="wb-topline">
          <span className="mono">
            <StarIcon size={10} /> The workbench
          </span>
          <div className="wb-topline__right">
            <span className="mono">Drafts stay in this browser · No account</span>
            {phase === "build" && (
              <button type="button" className="mono wb-topline__reset" onClick={startFresh}>
                Start fresh
              </button>
            )}
          </div>
        </div>

        {phase === "build" ? (
          <BuildView
            brief={brief}
            setBrief={setBrief}
            stack={stack}
            check={check}
            recipeId={recipeId}
            activeRecipe={activeRecipe}
            matchesRecipe={matchesRecipe}
            recommendation={recommendation}
            shareUrl={shareUrl}
            onApplyRecommendation={(recipe) =>
              applyRecipe(recipe, {
                fillBrief: false,
                toast: `${recipe.name} loaded. Your brief stays as it is.`,
              })
            }
            onApplyRecipe={(recipe) =>
              applyRecipe(recipe, {
                fillBrief: true,
                toast: `${recipe.name} loaded. Its example brief is in the panel.`,
              })
            }
            onOpenPicker={() => setPickerOpen(true)}
            onRemove={removePart}
            onMove={movePart}
            onReorder={reorderPart}
            onStartRun={startRun}
          />
        ) : (
          <RunView
            brief={brief}
            check={check}
            answers={answers}
            setAnswer={setAnswer}
            nextMove={nextMove}
            setNextMove={setNextMove}
            step={step}
            setStep={setStep}
            runTab={runTab}
            setRunTab={setRunTab}
            shareUrl={shareUrl}
            onBackToBuild={backToBuild}
            onStartFresh={startFresh}
          />
        )}
      </div>

      {pickerOpen && (
        <PartPicker
          stack={stack}
          onAdd={addPart}
          onClose={() => setPickerOpen(false)}
        />
      )}

      {toast && (
        <div className="toast is-visible" role="status" aria-live="polite">
          <CheckIcon size={14} /> {toast}
        </div>
      )}
    </main>
  );
}
