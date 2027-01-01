export const SITE_NAME = "The Thinking Library";
export const SITE_URL = "https://the-thinking-library.vercel.app";
export const SITE_TAGLINE = "A component library for the work of thinking.";
export const SITE_DESCRIPTION =
  "Twenty-four small, reusable thinking moves—each with a clear input, a clear output, and a prompt that runs anywhere. Frame a decision, widen your options, test the idea, and make the call.";
export const NAV_ITEMS = [
  { label: "Library", to: "/library" },
  { label: "Stacks", to: "/stacks" },
  { label: "Workbench", to: "/workbench" },
  { label: "About", to: "/about" },
] as const;

export const QUICK_BRIEFS = [
  "Should we hire a full-time designer?",
  "Users sign up, then disappear after week one.",
  "How do we make onboarding feel less like paperwork?",
] as const;

export function workbenchLinkForRecipe(recipeId: string): string {
  return `/workbench?recipe=${encodeURIComponent(recipeId)}`;
}

export function workbenchLinkForBrief(brief: string): string {
  return `/workbench?brief=${encodeURIComponent(brief)}&suggest=1`;
}
