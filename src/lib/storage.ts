export interface Draft {
  brief: string;
  stack: string[];
  answers: Record<string, string>;
  recipeId: string | null;
  nextMove: string;
}

const DRAFT_KEY = "thinking-library.draft.v1";

export const EMPTY_DRAFT: Draft = {
  brief: "",
  stack: [],
  answers: {},
  recipeId: null,
  nextMove: "",
};

export function readDraft(): Draft {
  if (typeof window === "undefined") return { ...EMPTY_DRAFT };
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return { ...EMPTY_DRAFT };
    const parsed = JSON.parse(raw) as Partial<Draft>;
    return {
      brief: typeof parsed.brief === "string" ? parsed.brief : "",
      stack: Array.isArray(parsed.stack)
        ? parsed.stack.filter((slug): slug is string => typeof slug === "string")
        : [],
      answers:
        parsed.answers && typeof parsed.answers === "object"
          ? (parsed.answers as Record<string, string>)
          : {},
      recipeId: typeof parsed.recipeId === "string" ? parsed.recipeId : null,
      nextMove: typeof parsed.nextMove === "string" ? parsed.nextMove : "",
    };
  } catch {
    return { ...EMPTY_DRAFT };
  }
}

export function writeDraft(draft: Draft): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    window.dispatchEvent(new CustomEvent("tl:draft"));
  } catch {
    // Private mode or a full quota: the workbench still works in memory.
  }
}

export function clearDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DRAFT_KEY);
    window.dispatchEvent(new CustomEvent("tl:draft"));
  } catch {
    // no-op
  }
}

/** Add a part to the saved draft from a part detail page. */
export function addPartToDraft(slug: string): Draft {
  const draft = readDraft();
  if (!draft.stack.includes(slug)) {
    draft.stack = [...draft.stack, slug];
  }
  writeDraft(draft);
  return draft;
}

export function draftStackCount(): number {
  return readDraft().stack.length;
}
