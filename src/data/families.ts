import type { Family, FamilyId, TypeId } from "./types";

export const FAMILIES: Family[] = [
  {
    id: "orient",
    no: "01",
    name: "Orient",
    job: "Find the real question",
    blurb:
      "Before you solve anything, make sure you are solving the thing that is actually in front of you.",
    color: "#1d3fd8",
    colorSoft: "#e7e9fb",
    colorInk: "#10218b",
  },
  {
    id: "widen",
    no: "02",
    name: "Widen",
    job: "Get past the first two options",
    blurb:
      "The first options are rarely the best ones. Make the field bigger before you narrow it.",
    color: "#ef4a1a",
    colorSoft: "#fbe8e0",
    colorInk: "#8b2707",
  },
  {
    id: "test",
    no: "03",
    name: "Test",
    job: "Try to break it before reality does",
    blurb:
      "Put pressure on the idea while it is still cheap to change your mind.",
    color: "#0d6b46",
    colorSoft: "#e0efe6",
    colorInk: "#07442c",
  },
  {
    id: "decide",
    no: "04",
    name: "Decide",
    job: "Turn thought into a move",
    blurb:
      "A thought becomes useful when someone can act on it—and check whether it worked.",
    color: "#6b2db6",
    colorSoft: "#ece3f7",
    colorInk: "#40156f",
  },
];

export const FAMILY_BY_ID = Object.fromEntries(
  FAMILIES.map((family) => [family.id, family]),
) as Record<FamilyId, Family>;

export const FAMILY_ORDER: FamilyId[] = ["orient", "widen", "test", "decide"];

export const TYPE_LABELS: Record<TypeId, string> = {
  situation: "a situation",
  frame: "a decision frame",
  question: "a question",
  map: "a map",
  perspective: "a lens",
  options: "options",
  claim: "a claim",
  plan: "a plan",
  risks: "failure modes",
  countercase: "the strongest countercase",
  evidence: "a reference class",
  test: "a test",
  effects: "second-order effects",
  tradeoff: "a tradeoff",
  decision: "a decision",
  record: "a decision record",
  review: "a review date",
};

export const TYPE_DESCRIPTIONS: Record<TypeId, string> = {
  situation: "the brief, as you would say it out loud",
  frame: "a choice with a chooser and a deadline",
  question: "one question worth answering",
  map: "parts, causes, or dependencies laid out",
  perspective: "the same problem seen from a new altitude",
  options: "distinct candidates to choose between",
  claim: "a belief or hypothesis, stated plainly",
  plan: "a proposed course of action",
  risks: "ways the plan could fail",
  countercase: "the strongest argument against",
  evidence: "what usually happens, or what the data says",
  test: "a cheap way to find out",
  effects: "consequences of the consequences",
  tradeoff: "what each option gives up",
  decision: "a commitment to one option",
  record: "what was decided, why, and when to look",
  review: "a dated checkpoint and a signal",
};

export function typeList(types: TypeId[]): string {
  if (types.length === 0) return "anything";
  const labels = types.map((type) => TYPE_LABELS[type]);
  if (labels.length === 1) return labels[0];
  return `${labels.slice(0, -1).join(", ")} or ${labels[labels.length - 1]}`;
}

export function typePair(takes: TypeId[], makes: TypeId): string {
  const first = TYPE_LABELS[takes[0]] ?? "a situation";
  return `${first} → ${TYPE_LABELS[makes]}`;
}
