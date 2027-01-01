import type { Part } from "./types";

export const ORIENT_PARTS: Part[] = [
  {
    slug: "frame",
    no: 1,
    name: "Frame",
    family: "orient",
    tagline: "Turn a fog into a choice.",
    oneLiner:
      "Turn a vague worry into one decision with a chooser, a deadline, and a point.",
    rule: "If it doesn’t name a chooser and a deadline, it’s a worry—not a frame.",
    thesis:
      "Most hard thinking starts one level too low: symptoms, details, options. Frame steps up to the choice that actually has to be made. It turns a fog into a decision that someone owns by a date.",
    instruction:
      "Turn the brief into one decision, stated as a question, with a chooser, a deadline, and what a good answer would unlock.",
    when: [
      "The conversation keeps circling symptoms, options, or anecdotes.",
      "You have a deadline, but no agreed question.",
      "You suspect you’re solving the wrong problem.",
    ],
    skip: [
      "The decision is already made and you’re only drafting the announcement.",
      "It’s a reversible, 15-second call. Answer it and move on.",
    ],
    steps: [
      "Write the choice as a question beginning with “Should we…” or “Which…”.",
      "Name the person—or group—who actually decides.",
      "Put a date on it. No date means no decision.",
      "Write what a good answer would let you do next.",
      "Write what this is not about. Park it.",
    ],
    questions: [
      "What choice are we actually making?",
      "Who decides, and by when?",
      "What would a good answer unlock?",
      "What are we deliberately not deciding here?",
    ],
    output: [
      { label: "Decision question", hint: "One sentence, phrased as a real choice." },
      { label: "Chooser", hint: "The person or group with the authority to decide." },
      { label: "Deadline", hint: "A date by which the call gets made." },
      { label: "The payoff", hint: "What a good answer lets you do next." },
      { label: "Not this", hint: "The adjacent question you’re parking." },
    ],
    watch: [
      "A frame with no deadline is a diary entry.",
      "If the answer would be “whatever the data says”, you’ve framed a research project, not a decision.",
    ],
    takes: ["situation"],
    makes: "frame",
    minutes: 3,
    example: {
      brief:
        "Our onboarding emails aren’t working. We rewrote them twice and signups still go quiet.",
      blocks: [
        {
          label: "Decision question",
          text: "Should we replace the three-email onboarding sequence before the March cohort?",
        },
        {
          label: "Chooser",
          text: "Maya, Head of Growth. She has one week to decide.",
        },
        { label: "Deadline", text: "23 January." },
        {
          label: "The payoff",
          text: "Either a clear go-ahead to rebuild the sequence, or permission to stop polishing it and test the product instead.",
        },
        {
          label: "Not this",
          text: "Why the copy is weak. That’s a symptom; this is a spend decision.",
        },
      ],
    },
    pairs: ["decompose", "reversibility", "decide"],
    tags: ["decision", "question", "scope", "alignment", "start here"],
  },
  {
    slug: "decompose",
    no: 2,
    name: "Decompose",
    family: "orient",
    tagline: "Cut along the decision, not the topic.",
    oneLiner:
      "Break a big question into a short list of answerable ones—then order them by what decides what.",
    rule: "Split until one part is obvious and one part is interesting.",
    thesis:
      "A big question feels unanswerable because it is really several questions wearing one coat. Decompose cuts along decisions and dependencies, not headings—so answers to the early parts actually change the later ones.",
    instruction:
      "Break the brief into 3–5 answerable sub-questions under one parent question, and say what depends on what.",
    when: [
      "The question is broad enough to mean three different things.",
      "Everyone is researching different parts and nobody can say what the answer will change.",
      "A decision is stalled because it’s secretly several decisions.",
    ],
    skip: [
      "The question is already narrow and testable.",
      "You don’t have permission to spend more than 15 minutes on it.",
    ],
    steps: [
      "Restate the parent question in one sentence.",
      "Split by what would change the answer—not by topic, phase, or team.",
      "Aim for 3–5 parts. If there are more, make a second cut.",
      "For each part, write the one question it must answer.",
      "Put the highest-leverage unknown first. Leave the rest for later.",
    ],
    questions: [
      "What is the parent question?",
      "Which smaller questions must be answered to answer it?",
      "Which of those answers would change the others?",
      "What can stay unresolved without blocking the call?",
    ],
    output: [
      { label: "Parent question", hint: "The single question being broken down." },
      { label: "The parts", hint: "3–5 sub-questions, each answerable in one sitting." },
      { label: "Dependencies", hint: "Which answer has to come first—and why." },
      { label: "First cut", hint: "The one sub-question to answer now." },
    ],
    watch: [
      "If every sub-question is the same size and shape, you’ve made an outline—not a decomposition.",
      "Don’t use “and” to hide two decisions inside one sub-question.",
    ],
    takes: ["situation", "frame", "question"],
    makes: "map",
    minutes: 4,
    example: {
      brief: "Should we move to annual billing?",
      blocks: [
        {
          label: "Parent question",
          text: "Should we offer an annual plan to our 240 monthly customers this year?",
        },
        {
          label: "The parts",
          text: "1) How many customers would switch, and at what discount? 2) What does annual cash do to our runway this year? 3) Can billing and support absorb the change before Q3?",
        },
        {
          label: "Dependencies",
          text: "Part 1 changes the value of part 2. Part 3 is a feasibility gate that doesn’t depend on either.",
        },
        {
          label: "First cut",
          text: "Part 1: would enough customers actually switch? Everything else is arithmetic until that’s answered.",
        },
      ],
    },
    pairs: ["causal-map", "constrain", "smallest-test"],
    tags: ["question", "structure", "breakdown", "scope", "dependencies"],
  },
  {
    slug: "zoom",
    no: 3,
    name: "Zoom",
    family: "orient",
    tagline: "Change the altitude, change the answer.",
    oneLiner:
      "Look at the same problem from three altitudes—then decide which scale it actually lives at.",
    rule: "Every problem looks different from the floor, the roof, and ten years out.",
    thesis:
      "A stuck problem is often a problem of scale: too close to see the shape, or too far away to see the friction. Zoom renders the same brief at three altitudes—the person, the system, the season—and asks which view makes the next move obvious.",
    instruction:
      "Describe the brief from three altitudes—one person, one system, one horizon—and name what changes at each scale.",
    when: [
      "Everyone has a strong opinion and no one can agree on the level of the question.",
      "A local fix keeps being proposed for a systemic-looking problem—or the reverse.",
      "The problem feels dramatic, but you’re not sure it matters at your scale.",
    ],
    skip: [
      "You already know the exact level where the decision lives.",
      "The task is a defined execution step with no strategic choice.",
    ],
    steps: [
      "Write the brief from the floor: one person’s ordinary Tuesday.",
      "Step back to the roof: the system or market around them.",
      "Look out to the horizon: what would make this irrelevant in three years?",
      "Write one sentence about what changes between the views.",
      "Choose the altitude where you can actually act—and name why.",
    ],
    questions: [
      "What does this look like to one person in the middle of it?",
      "What does it look like across the whole system?",
      "What would make this disappear or invert in three years?",
      "At which altitude does our next move actually exist?",
    ],
    output: [
      { label: "The floor", hint: "One person’s lived experience, in concrete detail." },
      { label: "The roof", hint: "The system, incentives, and patterns around them." },
      { label: "The horizon", hint: "The long view, and what it makes irrelevant." },
      {
        label: "The working altitude",
        hint: "Where you’ll act, and the blind spot you’re accepting.",
      },
    ],
    watch: [
      "Three restatements of the same sentence is not a zoom.",
      "Don’t climb to the horizon just to avoid the concrete problem in front of you.",
    ],
    takes: ["frame", "map", "question", "situation"],
    makes: "perspective",
    minutes: 4,
    example: {
      brief: "Nobody uses the analytics dashboard we built.",
      blocks: [
        {
          label: "The floor",
          text: "A franchise manager opens it on Monday, can’t find last week’s number, and goes back to her spreadsheet.",
        },
        {
          label: "The roof",
          text: "The dashboard reports company metrics; store managers are paid on different ones. The data is right and the incentive isn’t.",
        },
        {
          label: "The horizon",
          text: "In three years, the useful interface is a weekly sentence, not a dashboard.",
        },
        {
          label: "The working altitude",
          text: "The store. Stop adding charts; test whether the weekly number arrives in time to change a shift.",
        },
      ],
    },
    pairs: ["frame", "causal-map", "constrain"],
    tags: ["scale", "perspective", "systems", "reframe", "altitude"],
  },
  {
    slug: "backcast",
    no: 4,
    name: "Backcast",
    family: "orient",
    tagline: "Start at done. Work backwards.",
    oneLiner:
      "Describe the outcome as if it already happened, then work backwards to what must be true first.",
    rule: "If you can’t picture the finished thing, you can’t reverse-engineer the route.",
    thesis:
      "Forward planning gets pulled toward what is easy to start. Backcasting starts from a vivid, specific picture of done and asks what had to be true before it. It exposes missing prerequisites early and turns a foggy ambition into a sequence.",
    instruction:
      "Write the finished outcome as a specific past-tense scene, then list the conditions that had to be true, backward, until you reach the next move.",
    when: [
      "A deadline matters and the path from here feels fuzzy.",
      "The team is busy, but no one agrees what “done” looks like.",
      "You’re planning from tools and resources rather than from the result.",
    ],
    skip: [
      "The goal itself isn’t decided yet—frame it first.",
      "It’s a well-known routine with a checklist that already works.",
    ],
    steps: [
      "Write the outcome as a specific scene in the past tense: date, place, what’s true.",
      "List the things that must already be true the day before.",
      "Keep asking “what had to happen before that?” until you reach this week.",
      "Mark the prerequisite you’re least sure is achievable.",
      "Write the first step—the one closest to now.",
    ],
    questions: [
      "What exactly is true on the day it works?",
      "What had to be true the day before?",
      "What before that? Keep going until this week.",
      "Which prerequisite is the real gate?",
    ],
    output: [
      { label: "The finish line", hint: "A dated, specific picture of the outcome." },
      { label: "Prerequisites", hint: "The chain of “must already be true” conditions." },
      { label: "The gate", hint: "The shakiest prerequisite that could sink the rest." },
      { label: "First step", hint: "The nearest backward step you can start now." },
    ],
    watch: [
      "A finish line without a date or a number is a mood.",
      "If every prerequisite appears neatly in sequence with no uncertainty, you’ve written a fantasy—not a backcast.",
    ],
    takes: ["situation", "frame", "plan"],
    makes: "plan",
    minutes: 5,
    example: {
      brief: "We want to run our first in-person workshop in May.",
      blocks: [
        {
          label: "The finish line",
          text: "16 May, 9 a.m. Twelve owners in one room, two joined-up exercises, and every one leaves with a written 30-day plan.",
        },
        {
          label: "Prerequisites",
          text: "A venue booked by 1 March. Eight tickets sold by 10 April. Exercises tested on three past clients by 20 April. A printed workbook after that.",
        },
        {
          label: "The gate",
          text: "Eight paid seats—not a room and a nice agenda.",
        },
        {
          label: "First step",
          text: "This week: email ten past clients one specific invitation and see whether anyone pays today. Everything else can follow.",
        },
      ],
    },
    pairs: ["premortem", "smallest-test", "decide"],
    tags: ["planning", "goals", "backwards", "milestones", "prerequisites"],
  },
  {
    slug: "constrain",
    no: 5,
    name: "Constrain",
    family: "orient",
    tagline: "Change the rule, not the answer.",
    oneLiner:
      "Impose a strange constraint—or drop a silent one—to break the obvious answer open.",
    rule: "The rule you never questioned is the one shaping every option.",
    thesis:
      "Options are usually shaped by constraints we didn’t choose: budget norms, time habits, old commitments. Constrain makes the rules explicit, then bends one: ten times less, ten times more, never, only. The point isn’t the fantasy answer; it’s the real option the changed rule exposes.",
    instruction:
      "Name the constraints shaping the brief, then generate options under three changed rules—ten times less, ten times more, and one rule removed.",
    when: [
      "The options on the table are all mild variations of the same thing.",
      "You hear “we can’t do that here” and can’t find the rule that says so.",
      "You want to test whether a limitation is real or inherited.",
    ],
    skip: [
      "The constraint is a genuine hard limit: law, safety, physics.",
      "You need a precise answer under real conditions. Use the real rules first, then vary one.",
    ],
    steps: [
      "List the constraints in play: money, time, people, brand, policy, physical reality.",
      "Mark which are fixed and which are habits you inherited.",
      "Run the brief under three altered rules: 10× less, 10× more, and one rule removed.",
      "Capture only ideas you’d consider in the real world.",
      "Restore reality. Name the option that got stronger and the assumption you can now test.",
    ],
    questions: [
      "What constraints are shaping this whether we admit it or not?",
      "Which rule is actually fixed, and which is just inherited?",
      "What would we do with a tenth of the budget? Ten times as much?",
      "Which ordinary rule, if removed, changes the shape of the answer?",
    ],
    output: [
      { label: "The rule book", hint: "The explicit and hidden constraints shaping the brief." },
      { label: "Under 10× less", hint: "The frugal version, stripped to its core." },
      { label: "Under 10× more", hint: "What you’d do if resources were abundant." },
      {
        label: "With one rule removed",
        hint: "The option that reappears when an inherited constraint goes.",
      },
      { label: "Back to earth", hint: "The candidate idea that survives real conditions." },
    ],
    watch: [
      "A violated constraint that ignores physics or law isn’t creative; it’s noise.",
      "Don’t stay in the fantasy. The output must land back in reality with a candidate.",
    ],
    takes: ["frame", "map", "options", "plan", "perspective", "situation"],
    makes: "options",
    minutes: 5,
    example: {
      brief: "We need a launch that feels bigger than our budget.",
      blocks: [
        {
          label: "The rule book",
          text: "Budget is €2k; the team is two people; the launch date is fixed. The hidden rule: “we must announce on social media”.",
        },
        {
          label: "Under 10× less",
          text: "Send one hand-written note and a sample to forty people who might actually care.",
        },
        {
          label: "Under 10× more",
          text: "Rent the local cinema for a 25-minute premiere and invite every customer as a guest.",
        },
        {
          label: "With one rule removed",
          text: "No public announcement. Only a private screening for twenty customers—and let them do the talking.",
        },
        {
          label: "Back to earth",
          text: "The private open rehearsal: twenty customers, real work on the walls, invitations only. Small budget, bigger feeling.",
        },
      ],
    },
    pairs: ["diverge", "what-if", "subtract"],
    tags: ["constraints", "options", "creativity", "reframe", "rules"],
  },
  {
    slug: "causal-map",
    no: 6,
    name: "Causal Map",
    family: "orient",
    tagline: "Draw the machine, not the story.",
    oneLiner:
      "Map the causes, effects, and loops around a result to find where a small push goes a long way.",
    rule: "If your diagram is a straight line, you’ve drawn a story—not a system.",
    thesis:
      "Most explanations are a tidy chain: A caused B caused C. Real outcomes are a machine with delays, loops, and side entrances. A causal map puts the system on paper—what feeds what, what loops back, where the inertia sits—so you can choose a lever instead of a culprit.",
    instruction:
      "Map the causes behind the result, then identify one reinforcing loop, one balancing loop, and the most promising point to intervene.",
    when: [
      "The same fix works briefly, then the problem comes back.",
      "Everyone can name a culprit, but no one can explain the pattern.",
      "You suspect a second-order effect is doing the real damage.",
    ],
    skip: [
      "You need a quick decision and already understand the mechanism.",
      "The issue is really about preferences or authority, not causality.",
    ],
    steps: [
      "Write the outcome at the centre. Be specific enough to observe.",
      "Add the direct causes feeding it, then the causes of those causes.",
      "Add effects that feed back into the system. Mark delays with a “//”.",
      "Circle loops where a change reinforces itself, and loops that push back toward equilibrium.",
      "Pick the intervention point with the best leverage and the cheapest safe test.",
    ],
    questions: [
      "What exactly is the outcome we keep seeing?",
      "What feeds it directly—and what feeds those causes?",
      "Where does an effect loop back into the system?",
      "What small push would travel the furthest?",
    ],
    output: [
      { label: "The outcome", hint: "A specific, observable result to explain." },
      { label: "The arrows", hint: "The 5–8 causes and effects that form the machine." },
      { label: "The loops", hint: "One reinforcing loop and one balancing loop, named." },
      { label: "The lever", hint: "The smallest place a change could move the system." },
    ],
    watch: [
      "Don’t map the org chart and call it causality.",
      "A map with thirty nodes and no loops is a to-do list with lines.",
    ],
    takes: ["map", "question", "situation", "perspective"],
    makes: "map",
    minutes: 8,
    example: {
      brief: "We keep missing deadlines, even after we cut scope.",
      blocks: [
        {
          label: "The outcome",
          text: "Client work ships a week late, most weeks.",
        },
        {
          label: "The arrows",
          text: "Scope changes → rework → missed estimates → late nights → tired reviews → more errors → more rework. A promised “quick call” enters as new scope.",
        },
        {
          label: "The loops",
          text: "Reinforcing: rework → pressure → shortcuts → more rework. Balancing: client patience → silence → fewer complaints → less sense of urgency.",
        },
        {
          label: "The lever",
          text: "The “quick call”: every new request goes in a written change note instead of straight into the current sprint. One rule, upstream of three loops.",
        },
      ],
    },
    pairs: ["decompose", "second-order", "constrain"],
    tags: ["systems", "causality", "loops", "leverage", "diagnosis"],
  },
];
