import { PARTS_BY_SLUG } from "../data/parts";
import { RECIPES, RECIPE_BY_ID } from "../data/stacks";
import { TYPE_LABELS, typeList } from "../data/families";
import type { Part, Recipe, TypeId } from "../data/types";

export interface StackIssue {
  /** Index of the part this issue belongs to. 0 means it is about the start of the stack. */
  index: number;
  kind: "start" | "link" | "unknown" | "duplicate";
  message: string;
}

export interface StackCheck {
  parts: Part[];
  slugs: string[];
  issues: StackIssue[];
  minutes: number;
  endType?: TypeId;
  isClean: boolean;
}

export function dedupeSlugs(slugs: string[]): string[] {
  const seen = new Set<string>();
  return slugs.filter((slug) => {
    if (seen.has(slug)) return false;
    seen.add(slug);
    return true;
  });
}

export function checkStack(input: string[]): StackCheck {
  const issues: StackIssue[] = [];
  const known: Part[] = [];
  const seen = new Set<string>();

  input.forEach((slug, i) => {
    const part = PARTS_BY_SLUG[slug];
    if (!part) {
      issues.push({
        index: i,
        kind: "unknown",
        message: `There is no part called “${slug}”.`,
      });
      return;
    }
    if (seen.has(slug)) {
      issues.push({
        index: i,
        kind: "duplicate",
        message: `${part.name} is already in this stack. One run per part is plenty.`,
      });
      return;
    }
    seen.add(slug);
    known.push(part);
  });

  known.forEach((part, i) => {
    if (i === 0) {
      if (!part.takes.includes("situation")) {
        issues.push({
          index: 0,
          kind: "start",
          message: `${part.name} expects ${typeList(part.takes)}—not a raw brief. Start with a part that takes a situation.`,
        });
      }
      return;
    }
    const prev = known[i - 1];
    if (!part.takes.includes(prev.makes)) {
      issues.push({
        index: i,
        kind: "link",
        message: `${prev.name} returns ${TYPE_LABELS[prev.makes]}; ${part.name} reads ${typeList(part.takes)}. This link is loose.`,
      });
    }
  });

  const endPart = known[known.length - 1];
  return {
    parts: known,
    slugs: known.map((part) => part.slug),
    issues,
    minutes: known.reduce((sum, part) => sum + part.minutes, 0),
    endType: endPart?.makes,
    isClean: issues.length === 0,
  };
}

export function fitsAfter(last: Part | undefined, candidate: Part): boolean {
  if (!last) return candidate.takes.includes("situation");
  return candidate.takes.includes(last.makes);
}

const RECOMMEND_RULES: { id: string; patterns: RegExp[] }[] = [
  {
    id: "one-way-door",
    patterns: [
      /\bshould (?:we|i)\b/i,
      /\bhire|hiring\b/i,
      /\blease|lease\b/i,
      /\bcontract\b/i,
      /\bcommit(?:ment)?\b/i,
      /\binvest\b/i,
      /\bdecide\b/i,
      /\bchoice\b/i,
      /\bpricing|price\b/i,
      /\boffer\b/i,
    ],
  },
  {
    id: "stuck-problem",
    patterns: [
      /\bwhy\b/i,
      /\bstuck\b/i,
      /\bkeeps? (?:happening|coming back|returning|failing)\b/i,
      /\bkeeps\b/i,
      /\brecurring\b/i,
      /\bnot working\b/i,
      /\bchurn|retention\b/i,
      /\bdrop(?:s|ping)? off\b/i,
      /\bdisappear\b/i,
      /\bplateau\b/i,
      /\bbroken\b/i,
      /\bsame (?:problem|answer|fix)\b/i,
    ],
  },
  {
    id: "too-good-plan",
    patterns: [
      /\blaunch(?:ing)?\b/i,
      /\bplan(?:ning|ned)?\b/i,
      /\broadmap\b/i,
      /\bforecast\b/i,
      /\bproposal\b/i,
      /\bcampaign\b/i,
      /\brollout\b/i,
      /\bassum(?:e|ption)\b/i,
      /\bexpect(?:ing|s)?\b/i,
      /\beveryone\b/i,
      /\bthis (?:will|should) work\b/i,
    ],
  },
  {
    id: "clean-no",
    patterns: [
      /\bstop\b/i,
      /\bdrop\b/i,
      /\bquit\b/i,
      /\bcancel\b/i,
      /\bsunset\b/i,
      /\btoo many\b/i,
      /\bspread (?:too )?thin\b/i,
      /\bsay no\b/i,
      /\bleave\b/i,
      /\bend (?:it|this|the)\b/i,
      /\bcut\b/i,
      /\bcheapest\b/i,
      /\bkeep (?:it|this|the)\b/i,
    ],
  },
  {
    id: "blank-page",
    patterns: [
      /\bhow (?:do|can|might|should) (?:we|i|you)\b/i,
      /\bhow to\b/i,
      /\bidea(?:s)?\b/i,
      /\bconcept\b/i,
      /\bbrand\b/i,
      /\bcreative\b/i,
      /\bdesign\b/i,
      /\bblank\b/i,
      /\bimagine\b/i,
      /\bwhat should\b/i,
      /\bwhat if\b/i,
    ],
  },
];

export interface Recommendation {
  recipe: Recipe;
  matched: string[];
}

const FIFTEEN_SECOND_CUES =
  /\b(lunch|dinner|breakfast|brunch|coffee|tea|snack|rain(?:ing)?|weather|umbrella|gym|workout|reply|outfit|what to wear|what to watch|nap|haircut)\b/i;

const QUICK_PERSONAL_START =
  /^(is it|are we|should i|can i|do i|am i|what should i|what should we have|which should i)\b/i;

const QUICK_TIME_CUE = /\b(now|today|tonight|tomorrow|this (?:morning|afternoon|evening))\b/i;

const REAL_STAKES =
  /\b(job|offer|hire|launch|invest|quit|drop|contract|pricing|company|business|team|client|strategy|budget|product|market|decision|design|plan)\b/i;

/**
 * A deliberately conservative 15-second check. It only catches the obvious
 * everyday calls (lunch, weather, the gym, replying now) so that house rule 01
 * can stop a stack before one is suggested — never a real decision.
 */
export function isFifteenSecondQuestion(brief: string): boolean {
  const text = brief.trim();
  if (text.length < 4 || text.length > 90) return false;
  if (FIFTEEN_SECOND_CUES.test(text)) return true;
  return (
    text.length <= 65 &&
    QUICK_PERSONAL_START.test(text) &&
    QUICK_TIME_CUE.test(text) &&
    !REAL_STAKES.test(text)
  );
}

/** Not all cues are equal: "launch" is a stronger plan signal than "price". */
function cueWeight(ruleId: string, cue: string): number {
  if (ruleId === "too-good-plan") {
    if (/^(launch|launching|plan|planning|planned|roadmap|rollout|forecast|proposal)$/.test(cue)) {
      return 3;
    }
  }
  if (ruleId === "clean-no") {
    if (/^(stop|drop|quit|cut|cancel|sunset|cheapest|too many|say no|spread thin|spread too thin)$/.test(cue)) {
      return 3;
    }
  }
  if (ruleId === "stuck-problem") {
    if (/^(why|stuck|churn|retention|disappear|plateau|broken|recurring)$/.test(cue)) {
      return 2;
    }
  }
  if (ruleId === "blank-page") {
    if (/^(how do we|how can we|how might we|how should we|how to|idea|concept|brand|creative|design|blank|imagine)$/.test(cue)) {
      return 2;
    }
  }
  return 1;
}

/**
 * A deliberately simple, local recommendation: read the brief for cues,
 * pick one of the five stacks. It never overrides an explicit choice.
 */
export function recommendRecipe(brief: string): Recommendation | null {
  const text = brief.trim();
  if (text.length < 4) return null;

  let best: { id: string; score: number; matched: string[] } | null = null;
  for (const rule of RECOMMEND_RULES) {
    const matched: string[] = [];
    for (const pattern of rule.patterns) {
      const m = text.match(pattern);
      if (m) matched.push(m[0].toLowerCase());
    }
    const uniqueMatched = Array.from(new Set(matched));
    const score = uniqueMatched.reduce(
      (sum, cue) => sum + cueWeight(rule.id, cue),
      0,
    );
    if (score > 0 && (!best || score > best.score)) {
      best = { id: rule.id, score, matched: uniqueMatched };
    }
  }

  let recipeId = best?.id;
  if (!recipeId) {
    recipeId = /^\s*(should|which|is|do)\b/i.test(text)
      ? "one-way-door"
      : "stuck-problem";
  }

  const recipe = RECIPE_BY_ID[recipeId] ?? RECIPES[0];
  return recipe ? { recipe, matched: best?.matched ?? [] } : null;
}

export function recipeForPart(slug: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.parts.includes(slug));
}

const BRIEF_PLACEHOLDER =
  "[Paste your brief here. A few sentences is plenty — what’s happening, what’s at stake, and what you’re trying to decide.]";

function partQuestions(part: Part): string {
  return part.questions.map((question) => `- ${question}`).join("\n");
}

function partSteps(part: Part): string {
  return part.steps.map((step, i) => `${i + 1}. ${step}`).join("\n");
}

function watchList(part: Part): string {
  return part.watch.map((item) => `- ${item}`).join("\n");
}

export function compilePartPrompt(part: Part, brief?: string): string {
  const b = (brief ?? "").trim() || BRIEF_PLACEHOLDER;
  return [
    `You are a careful thinking partner. Use one move from The Thinking Library: ${part.name.toUpperCase()}.`,
    "",
    part.thesis,
    "",
    "THE BRIEF",
    b,
    "",
    "THE MOVE",
    part.instruction,
    "",
    "HOW TO RUN IT",
    partSteps(part),
    "",
    "QUESTIONS TO ANSWER",
    partQuestions(part),
    "",
    "WHAT TO RETURN",
    "Use these labels as headings:",
    part.output.map((field) => `- ${field.label}: ${field.hint}`).join("\n"),
    "",
    "WHAT TO AVOID",
    watchList(part),
    "",
    "Rules: use my words and facts only. Mark anything you assume. Do not flatter me or pad the answer. If something essential is missing, name the assumption and proceed. Keep it under 350 words.",
  ].join("\n");
}

export function compileStackPrompt(brief: string, slugs: string[]): string {
  const check = checkStack(slugs);
  if (check.parts.length === 0) return "";
  const b = brief.trim() || BRIEF_PLACEHOLDER;

  const sections = check.parts.map((part, i) => {
    return [
      `${i + 1}. ${part.name.toUpperCase()} — ${part.tagline}`,
      `Do: ${part.instruction}`,
      "Questions:",
      part.questions.map((q) => `   - ${q}`).join("\n"),
      "Return:",
      part.output.map((f) => `   - ${f.label}: ${f.hint}`).join("\n"),
      `Watch for: ${part.watch[0]}`,
    ].join("\n");
  });

  const loose =
    check.issues.length > 0 && check.issues.every((i) => i.kind === "link" || i.kind === "start")
      ? "\nNote: not every part in this stack is typed to feed the next. Where a link is loose, bridge the gap explicitly in one sentence before continuing.\n"
      : "";

  return [
    "You are a careful thinking partner. Work through the thinking stack below with me, in order. Do not skip a part.",
    "",
    "MY BRIEF",
    b,
    "",
    "THE STACK",
    sections.join("\n\n"),
    loose,
    "RULES",
    "- Work one part at a time. Use each part’s name as a heading, in the order given.",
    "- Use my words and facts only. Where you don’t know something, say so and mark the assumption.",
    "- Be specific and concrete. Do not flatter the brief, repeat instructions back to me, or pad the answer.",
    "- Keep each part tight—one screen at most. Total under 1,000 words.",
    "",
    "FINISH WITH",
    "THE NEXT MOVE — one concrete action I can take this week, in one sentence.",
  ].join("\n");
}

export function compileRecordMarkdown(input: {
  brief: string;
  slugs: string[];
  answers: Record<string, string>;
  createdAt?: string;
  nextMove?: string;
}): string {
  const { brief, slugs, answers, createdAt, nextMove } = input;
  const check = checkStack(slugs);
  const date = createdAt ?? new Date().toISOString().slice(0, 10);
  const titleBrief = brief.trim().replace(/\s+/g, " ");

  const lines: string[] = [
    "# Thinking Record",
    "",
    `**Brief:** ${titleBrief || "_No brief given._"}`,
    `**Made:** ${date}`,
    `**Stack:** ${check.parts.map((p, i) => `${String(i + 1).padStart(2, "0")} ${p.name}`).join(" → ")}`,
    `**Estimated time:** ~${check.minutes} minutes`,
    "",
    "---",
    "",
  ];

  check.parts.forEach((part, i) => {
    const answer = (answers[part.slug] ?? "").trim();
    lines.push(`## ${String(i + 1).padStart(2, "0")} · ${part.name}`);
    lines.push("");
    lines.push(`_${part.tagline}_`);
    lines.push("");
    if (answer) {
      lines.push(answer);
    } else {
      lines.push("_Not answered._");
    }
    lines.push("");
    lines.push("---");
    lines.push("");
  });

  if (nextMove?.trim()) {
    lines.push("## The next move");
    lines.push("");
    lines.push(nextMove.trim());
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  if (nextMove?.trim()) {
    lines.push("Made with The Thinking Library — a component library for the work of thinking.");
    lines.push("Two rules: (1) If a human could answer it within 15 seconds, answer it and proceed. (2) If it doesn’t change what you do next, it isn’t thinking yet.");
  } else {
    lines.push("Made with The Thinking Library — unfinished draft, no next move named yet.");
  }
  lines.push("");
  return lines.join("\n");
}

export function encodeShareState(state: { brief: string; stack: string[] }): string {
  const params = new URLSearchParams();
  params.set("stack", state.stack.join(","));
  if (state.brief.trim()) params.set("brief", state.brief.trim());
  return params.toString();
}

export function decodeShareState(search: string): { brief?: string; stack: string[] } {
  const params = new URLSearchParams(search);
  const stack = (params.get("stack") ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean);
  return { brief: params.get("brief") ?? undefined, stack };
}
