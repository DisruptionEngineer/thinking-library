import type { Recipe } from "./types";

export const RECIPES: Recipe[] = [
  {
    id: "one-way-door",
    no: "01",
    name: "The One-Way Door",
    tagline: "For the decision you can’t quietly undo.",
    when: "A hire, a big contract, a move, a public bet—something that would be expensive to take back. You want a decision you can defend, and a way to make it less permanent.",
    brief: "Should we hire a full-time designer?",
    parts: [
      "frame",
      "reversibility",
      "invert",
      "crux",
      "smallest-test",
      "decide",
      "review",
    ],
    outcome:
      "A decision you can defend, the cheapest test that could change it, and a date to look again.",
    sequence:
      "Make the choice explicit, check how permanent it really is, then try to break it before you commit.",
  },
  {
    id: "stuck-problem",
    no: "02",
    name: "The Stuck Problem",
    tagline: "For when the same answer keeps coming back.",
    when: "You’ve tried the obvious fixes and the problem keeps returning. You need to understand the machine before you touch it again.",
    brief: "Users sign up, then disappear after week one.",
    parts: [
      "decompose",
      "causal-map",
      "constrain",
      "diverge",
      "crux",
      "smallest-test",
    ],
    outcome:
      "A map of what’s really happening, a wider set of options, and one small test to run next.",
    sequence:
      "Cut the problem down, trace the loops, then widen and test—in that order.",
  },
  {
    id: "too-good-plan",
    no: "03",
    name: "The Too-Good Plan",
    tagline: "For the plan everyone already loves.",
    when: "The room agrees too quickly. The deck has no slide for “what would prove us wrong”. You want to find the weak point before reality does.",
    brief: "We’re launching the new pricing next month.",
    parts: ["premortem", "crux", "base-rate", "falsify", "decide", "review"],
    outcome:
      "The real risks, the number that would change your mind, and a call with a tripwire.",
    sequence:
      "Run the failure story first, then use the outside view and a falsifying test to correct for optimism.",
  },
  {
    id: "clean-no",
    no: "04",
    name: "The Clean No",
    tagline: "For deciding what to stop.",
    when: "You know something has to go, but every commitment has a constituency. You need a decision that names what ends, when, and what the space is for.",
    brief: "Our cheapest package eats our week. Should we drop it?",
    parts: ["frame", "subtract", "tradeoff", "say-no", "decide", "review"],
    outcome:
      "A short, dated stop-doing list, the message you’ll send, and a date to check the space paid off.",
    sequence:
      "Decide what goes, price the loss honestly, then make the no explicit and put it on the record.",
  },
  {
    id: "blank-page",
    no: "05",
    name: "The Blank Page",
    tagline: "For an idea you can’t quite see yet.",
    when: "The brief is fuzzy, the usual references are tired, and you need a direction worth testing. You want range without losing the thread.",
    brief: "How do we make onboarding feel less like paperwork?",
    parts: ["frame", "analogy", "what-if", "diverge", "crux", "smallest-test"],
    outcome:
      "A sharper question, a wider option set, and one cheap way to see which idea has legs.",
    sequence:
      "Frame the question, borrow and bend mechanisms, generate range, then isolate what to test.",
  },
];

export const RECIPE_BY_ID: Record<string, Recipe> = Object.fromEntries(
  RECIPES.map((recipe) => [recipe.id, recipe]),
);

export const RECIPE_ORDER: string[] = RECIPES.map((recipe) => recipe.id);

export function recipesWithPart(slug: string): Recipe[] {
  return RECIPES.filter((recipe) => recipe.parts.includes(slug));
}
