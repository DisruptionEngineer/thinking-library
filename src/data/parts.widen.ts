import type { Part } from "./types";

export const WIDEN_PARTS: Part[] = [
  {
    slug: "diverge",
    no: 7,
    name: "Diverge",
    family: "widen",
    tagline: "Make twelve before you keep one.",
    oneLiner:
      "Generate a wide spread of options before anyone gets to critique them.",
    rule: "Volume first. Taste later.",
    thesis:
      "Most option lists are a binary and a compromise. Diverge borrows the discipline of a design studio: separate making from judging, aim for range not polish, and force a few options that feel wrong. You don’t need twelve finalists—you need enough spread to see the real choices.",
    instruction:
      "Generate 12 distinct options for the brief without judging them, then mark the three most different and the three worth developing.",
    when: [
      "The conversation is stuck between two options.",
      "You can already predict every idea in the room.",
      "You’re about to choose from a list that was never really widened.",
    ],
    skip: [
      "You need to execute a known choice.",
      "The option space is genuinely closed by a hard constraint—open it with Constrain first.",
    ],
    steps: [
      "Restate the brief as one question. If you can’t, frame it first.",
      "Set a quota: 12 options. No critique until the quota is met.",
      "Use a spread: safe, boring, weird, against-the-rules, and one you’d never tell anyone.",
      "Add three deliberately bad options, then steal one good thing from each.",
      "Mark three most different and three worth developing. Don’t merge them yet.",
    ],
    questions: [
      "What is the question we’re making options for?",
      "What are the obvious, safe answers—and what’s a 10× version?",
      "What would a competitor do? An artist? A teenager?",
      "What are three options we’d be embarrassed to say out loud?",
    ],
    output: [
      { label: "The question", hint: "One line restating what the options are for." },
      { label: "Twelve options", hint: "A numbered list of 12 distinct candidates, no critique." },
      {
        label: "Three wild cards",
        hint: "The most different options and what’s alive in them.",
      },
      {
        label: "Three to develop",
        hint: "The candidates worth a closer look—and why.",
      },
    ],
    watch: [
      "Don’t solve or shoot down options while you’re still generating.",
      "If the options are all variations on one idea, aim for a wider spread, not more variations.",
    ],
    takes: ["question", "options", "frame", "map", "perspective", "situation"],
    makes: "options",
    minutes: 5,
    example: {
      brief: "How do we make a launch feel bigger than our budget?",
      blocks: [
        {
          label: "The question",
          text: "What could make our tiny product launch feel like an event?",
        },
        {
          label: "Twelve options",
          text: "1. Launch on a Tuesday. 2. Give it away to 40 specific people. 3. Rent a one-screen cinema. 4. Build in public for a week. 5. Publish the failure log. 6. Partner with one small shop. 7. Run a 24-hour radio station. 8. Hand-deliver samples. 9. Let customers name the price. 10. Open a tiny museum exhibition. 11. Announce it quietly. 12. Buy the town’s cheapest billboard for a day.",
        },
        {
          label: "Three wild cards",
          text: "The tiny museum, the radio station, the quiet launch. The quiet launch says the product needs no launch; that’s worth noticing.",
        },
        {
          label: "Three to develop",
          text: "Hand-delivered samples (cheap, personal); live build in public (honest, shareable); tiny museum exhibition (small, memorable).",
        },
      ],
    },
    pairs: ["analogy", "constrain", "crux"],
    tags: ["options", "ideation", "brainstorm", "range", "creativity"],
  },
  {
    slug: "analogy",
    no: 8,
    name: "Analogy",
    family: "widen",
    tagline: "Steal the answer from another room.",
    oneLiner:
      "Find a domain that solved a structurally similar problem, then bring its mechanism home.",
    rule: "Look for the shape, not the resemblance.",
    thesis:
      "An analogy is a transplant, not a metaphor: you borrow the mechanism from somewhere else and adapt it to the organs you’ve got. This move hunts for the underlying structure—the same shape of problem solved under different surface conditions—then maps it back.",
    instruction:
      "Find three contexts that solved a structurally similar problem, extract the mechanism in each, and map the most useful one back to the brief.",
    when: [
      "The problem feels novel and you want a proven pattern.",
      "The obvious industry examples are boring and over-copied.",
      "You need a cheap way to get unstuck.",
    ],
    skip: [
      "The analogy is being used to prove a conclusion rather than open an option.",
      "The domains are only connected by a nice-sounding metaphor. That’s decoration, not thinking.",
    ],
    steps: [
      "State the problem as a structure: who needs what, under what constraint, with what tradeoff?",
      "Leave your industry. List three places that face the same structure: nature, another craft, a service, a game.",
      "In each, write the mechanism in one sentence—no metaphors.",
      "Map it back: what would our version of that mechanism be?",
      "Name one thing about your context that breaks the analogy.",
    ],
    questions: [
      "What is the underlying shape of this problem?",
      "Where else does this shape appear—and get solved well?",
      "What is the mechanism, stripped of the metaphor?",
      "What breaks when we bring it back here?",
    ],
    output: [
      { label: "The structure", hint: "The problem, stripped to its underlying shape." },
      { label: "Three analogies", hint: "Three other domains that face the same shape." },
      { label: "The borrowed mechanism", hint: "One mechanism that could translate back." },
      {
        label: "The break point",
        hint: "What makes your context different, and how to adapt.",
      },
    ],
    watch: [
      "If you can’t state the mechanism without the metaphor, it’s a mood board, not an analogy.",
      "Always name where the analogy breaks. That’s where the real design work starts.",
    ],
    takes: ["map", "question", "frame", "situation"],
    makes: "options",
    minutes: 6,
    example: {
      brief: "How do we make onboarding feel less like paperwork?",
      blocks: [
        {
          label: "The structure",
          text: "A newcomer must learn our rules and give us data before they get any reward.",
        },
        {
          label: "Three analogies",
          text: "A library card desk. A tour guide’s first walk. A restaurant’s first bite. A hotel’s first five minutes. A gym’s first session.",
        },
        {
          label: "The borrowed mechanism",
          text: "The restaurant’s amuse-bouche: give a small, real taste of the benefit before asking for the full order. Our version: deliver one finished, useful artifact before the profile form.",
        },
        {
          label: "The break point",
          text: "We need billing details before we can run anything. So invert the order: collect the minimum, produce a genuine first result, then ask for the rest.",
        },
      ],
    },
    pairs: ["diverge", "what-if", "combine"],
    tags: ["analogy", "borrowing", "creativity", "pattern", "mechanism"],
  },
  {
    slug: "invert",
    no: 9,
    name: "Invert",
    family: "widen",
    tagline: "Ask how to guarantee failure.",
    oneLiner:
      "Flip the goal: list all the ways to make it fail, then turn the sharpest ones into moves.",
    rule: "The route to success is easier to see once you’ve mapped the route to ruin.",
    thesis:
      "The usual question is “How do we make this work?” It invites optimism, generic best practices, and a blind spot for the obvious traps. Invert asks the opposite: “How would we guarantee failure?” The list is easier to write, more honest—and every item is a counter-move waiting to happen.",
    instruction:
      "List 8–10 ways to guarantee failure on the brief, then pick the three most likely and turn each into a concrete counter-move.",
    when: [
      "A plan has only upside on the slide.",
      "You need to break out of generic, agreeable brainstorming.",
      "The topic is too big—or too politically delicate—for direct criticism.",
    ],
    skip: [
      "You need a detailed risk register, not a generative jolt. Use Premortem.",
      "The team can already name the failure modes. Go straight to deciding what to do about them.",
    ],
    steps: [
      "State the goal: “We want X to fail completely by [date].”",
      "List 8–10 ways to guarantee it. Be petty, precise, and realistic.",
      "Add the subtle ones: what would a tired, well-meaning person do?",
      "Choose the three most plausible ways you’re already doing this.",
      "Flip each into one concrete move—written as an action, not an aspiration.",
    ],
    questions: [
      "If we wanted this to fail badly, what would we do?",
      "Which of these are we already doing by accident?",
      "What would a reasonable, tired person do that guarantees failure?",
      "What’s the counter-move for the three most likely?",
    ],
    output: [
      { label: "The goal", hint: "What we’re trying to make succeed." },
      {
        label: "Ways to guarantee failure",
        hint: "8–10 specific, believable failure routes.",
      },
      {
        label: "What we’re already doing",
        hint: "The three most likely failure routes, present tense.",
      },
      { label: "Counter-moves", hint: "One concrete action that flips each." },
    ],
    watch: [
      "Don’t stop at witty one-liners; every item has to become a counter-move.",
      "If you’re inventing absurd failures, you’re doing comedy, not inversion.",
    ],
    takes: ["frame", "plan", "options", "decision", "situation"],
    makes: "risks",
    minutes: 4,
    example: {
      brief: "We want our first cohort to finish the course.",
      blocks: [
        {
          label: "The goal",
          text: "Twelve people finish Useful AI Lab and each ships one workflow.",
        },
        {
          label: "Ways to guarantee failure",
          text: "Record the first two modules, say they’re live, and never post a new one. Make the homework vague. Let the group go quiet for a week. Schedule live calls when half can’t make them. Let one person dominate. Keep feedback private. Never ask for a real workflow.",
        },
        {
          label: "What we’re already doing",
          text: "Recordings are “coming soon”; the kickoff-to-first-assignment gap is nine days; no one owns the monthly nudge.",
        },
        {
          label: "Counter-moves",
          text: "Publish a one-page assignment at the end of session one. Have every participant text one real workflow to a buddy within 48 hours. Put a named owner and a date on every next step.",
        },
      ],
    },
    pairs: ["premortem", "steelman", "crux"],
    tags: ["inversion", "risks", "failure", "options", "premortem"],
  },
  {
    slug: "subtract",
    no: 10,
    name: "Subtract",
    family: "widen",
    tagline: "Take something away. See what’s left.",
    oneLiner:
      "Remove one feature, step, rule, or person—and see whether the thing gets better.",
    rule: "The best version might be the one with one less thing in it.",
    thesis:
      "We default to adding: another feature, another meeting, another ritual. Subtract asks what happens if you remove something instead. It’s cheaper than adding and often reveals that the load was coming from something you chose, not something you need.",
    instruction:
      "Find 3–5 things the brief could live without, imagine the version with one removed, and name what gets better or worse.",
    when: [
      "A plan has grown by accumulation and no one can name what would be cut.",
      "You’re drowning in maintenance or coordination costs.",
      "You need a version that costs less, ships sooner, or is easier to understand.",
    ],
    skip: [
      "The problem is genuinely missing a capability, not carrying too much.",
      "Removal would break safety, trust, or a legal obligation.",
    ],
    steps: [
      "List every component of the current plan: features, steps, meetings, owners, rules.",
      "For each, ask: what would happen if this disappeared tomorrow?",
      "Pick three to test-remove. For each, write the smaller version it creates.",
      "Name what would get worse—the real cost of losing it.",
      "Choose the removal that improves more than it loses, or name the one thing you’ll protect.",
    ],
    questions: [
      "What’s in this plan that nobody would miss?",
      "Which piece is most expensive to keep—not to build, to keep?",
      "What would this look like with one less ___?",
      "What would break if we removed it—and could we live with that?",
    ],
    output: [
      { label: "The inventory", hint: "The parts of the plan that could be removed." },
      { label: "Three subtractions", hint: "The smaller version you’d get if each went." },
      { label: "The cost of cutting", hint: "What would actually get worse without it." },
      {
        label: "What to remove",
        hint: "The one thing you’ll drop—and what you’ll protect.",
      },
    ],
    watch: [
      "Removing the only thing doing a quiet job—trust, care, repair—is not subtraction; it’s neglect.",
      "Don’t just list cuts. Name what would get worse; that’s the honest part.",
    ],
    takes: ["plan", "options", "frame", "map", "risks", "situation"],
    makes: "options",
    minutes: 4,
    example: {
      brief: "Our weekly product meeting takes an hour and decides nothing.",
      blocks: [
        {
          label: "The inventory",
          text: "Monday status round, roadmap review, design critique, a demo, open discussion, action-item readout.",
        },
        {
          label: "Three subtractions",
          text: "Cut the status round (tickets exist). Cut the demo to once a month. Cut “open discussion”—replace it with two written questions before the meeting.",
        },
        {
          label: "The cost of cutting",
          text: "Losing the social ritual and the early warning that status sometimes surfaced. Fix: a five-minute async written check-in.",
        },
        {
          label: "What to remove",
          text: "The status round and open discussion. Protect the critique; that’s the only part that makes the next decision.",
        },
      ],
    },
    pairs: ["constrain", "say-no", "tradeoff"],
    tags: ["subtraction", "simplicity", "simplify", "priorities", "via negativa"],
  },
  {
    slug: "what-if",
    no: 11,
    name: "What If",
    family: "widen",
    tagline: "Change one rule of the world.",
    oneLiner:
      "Bend one assumption—time, money, attention, rules—and work out what becomes possible.",
    rule: "One changed premise is worth more than ten new ideas.",
    thesis:
      "What If is a controlled experiment on reality: pick one assumption behind the brief, flip or exaggerate it, and see which options appear only in that altered world. The point isn’t prediction; it’s to discover which “impossible” options are actually blocked by one assumption you could change.",
    instruction:
      "Identify the assumptions shaping the brief, alter three of them one at a time, and find the option worth bringing back into the real world.",
    when: [
      "Every option is being measured against the same unexamined assumption.",
      "You need fresh options quickly and analogies feel too indirect.",
      "A “we could never” has entered the conversation too early.",
    ],
    skip: [
      "You want a forecast. What If is for opening possibility, not predicting.",
      "You haven’t yet stated the assumptions. Start with Frame or Decompose.",
    ],
    steps: [
      "List 4–5 assumptions behind the brief: budget, time, audience, rules, technology.",
      "Pick three and change one at a time: reverse it, remove it, 10× it, or set it to a deadline.",
      "For each world, ask: what would we do here that we can’t do today?",
      "Extract the option that could survive in our real world with a small change.",
      "Name the assumption you’d need to relax to actually do it.",
    ],
    questions: [
      "What are we assuming is true here?",
      "What if the opposite were true? What if it were 10× bigger or smaller?",
      "What if we had only one day? Or no need for permission?",
      "What becomes possible—and which single assumption would we need to relax?",
    ],
    output: [
      { label: "The assumptions", hint: "The rules we assumed without saying them." },
      { label: "Three altered worlds", hint: "What changes if this rule bends." },
      { label: "The unlocked option", hint: "What becomes possible only in that world." },
      {
        label: "The real-world test",
        hint: "The smallest assumption you’d relax to try it.",
      },
    ],
    watch: [
      "Don’t fall in love with the altered world; bring something portable back.",
      "If you changed five assumptions at once, you’re in fiction, not a what-if.",
    ],
    takes: ["frame", "plan", "options", "map", "situation"],
    makes: "options",
    minutes: 4,
    example: {
      brief: "How should we announce our new service?",
      blocks: [
        {
          label: "The assumptions",
          text: "It must be announced publicly; it must happen at launch; the founder must be the voice; more reach is better.",
        },
        {
          label: "Three altered worlds",
          text: "No launch day—tell customers as they arrive. Only 20 customers hear about it at all. The service has to sell itself with no founder post.",
        },
        {
          label: "The unlocked option",
          text: "A quiet launch: personally invite 20 people you’d love to work with, and let the case studies carry it.",
        },
        {
          label: "The real-world test",
          text: "Skip the public announcement. Send 20 specific invitations over two days, then publish one real result.",
        },
      ],
    },
    pairs: ["constrain", "analogy", "diverge"],
    tags: ["what if", "assumptions", "scenario", "possibility", "creativity"],
  },
  {
    slug: "combine",
    no: 12,
    name: "Combine",
    family: "widen",
    tagline: "Put two existing things together.",
    oneLiner:
      "Join two assets, options, or ideas to make a third thing that neither could be alone.",
    rule: "New isn’t always from scratch. Often it’s two old things finally introduced.",
    thesis:
      "Most options are judged alone. Combine puts two candidates on one table and asks what they’d make together: two services, two channels, an old asset and a new audience, a constraint and a format. It produces more than a blend—a fresh third option with a clear reason to exist.",
    instruction:
      "Pick two pieces from the brief or option set, combine them into a third option, and explain what each contributes and why the pair is better than either alone.",
    when: [
      "You have good parts, but no whole that feels new.",
      "The obvious options are all single moves.",
      "You want to reuse what you already have: skills, audiences, formats, code.",
    ],
    skip: [
      "The pieces are incompatible in a way you can’t explain—don’t force a mashup.",
      "The combination is just “A plus B” on the same slide. It needs a new mechanism.",
    ],
    steps: [
      "List your raw material: assets, services, audiences, formats, skills, moments.",
      "Pick two that normally live apart. For each pair, complete: “If we put X inside Y, we get…”",
      "Describe the third thing in one sentence: what is it, for whom, and how is it different?",
      "Name what each piece contributes to the new thing.",
      "Test the combination: would anyone miss it if it disappeared? If no, discard.",
    ],
    questions: [
      "What do we already have that could be joined?",
      "What two things are adjacent but never combined?",
      "What new thing does the pair create that neither is alone?",
      "Would the combination be missed if it disappeared?",
    ],
    output: [
      { label: "The ingredients", hint: "The two pieces being joined, and what each brings." },
      { label: "The third thing", hint: "The combination, in one clear sentence." },
      {
        label: "Why together",
        hint: "The mechanism that makes the pair better than either alone.",
      },
      {
        label: "The test",
        hint: "The cheapest way to see if the combination is a real thing.",
      },
    ],
    watch: [
      "A mashup with no reason to exist is just two ideas holding hands.",
      "Don’t overstuff: two ingredients is usually enough.",
    ],
    takes: ["options", "plan", "situation", "perspective", "map"],
    makes: "options",
    minutes: 5,
    example: {
      brief: "We need another revenue stream besides client projects.",
      blocks: [
        {
          label: "The ingredients",
          text: "Our library of 60 reusable automation templates; the owners who ask us for one-off help; our monthly newsletter.",
        },
        {
          label: "The third thing",
          text: "The Automation Clinic: a monthly, paid, small-group session where owners bring one broken workflow and leave with a working recipe.",
        },
        {
          label: "Why together",
          text: "Templates make it cheap to run; the clinic gives the templates an audience; the newsletter gives the clinic a warm list. None of the three works as well alone.",
        },
        {
          label: "The test",
          text: "Run one free clinic for five past clients within three weeks. If four bring a real workflow and two ask about the next one, build the paid version.",
        },
      ],
    },
    pairs: ["analogy", "diverge", "crux"],
    tags: ["combination", "recombination", "assets", "options", "creativity"],
  },
];
