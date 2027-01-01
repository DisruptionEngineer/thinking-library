import type { Part } from "./types";

export const DECIDE_PARTS: Part[] = [
  {
    slug: "tradeoff",
    no: 19,
    name: "Tradeoff",
    family: "decide",
    tagline: "Name the price of the choice.",
    oneLiner:
      "Write down what each option gives up—not just what it gets—and choose the loss you can live with.",
    rule: "No option is free. The real question is which price you can pay.",
    thesis:
      "Options are usually compared on benefits: this one’s faster, that one’s cheaper, the other’s more exciting. Tradeoff forces the other column onto the page: what it costs, what it rules out, what you’ll miss. A choice becomes easier when the loss is named, not hidden.",
    instruction:
      "For each option in the brief, state what it gains, what it gives up, and who bears that cost; then name the loss you can live with.",
    when: [
      "The options look evenly matched and the debate is going in circles.",
      "Someone is arguing for an option with no downside.",
      "You’re avoiding a choice because every path costs something.",
    ],
    skip: [
      "You’re still generating options; don’t kill them early.",
      "The choice is between a clearly unacceptable option and a good one.",
    ],
    steps: [
      "List the real options—including wait or do nothing.",
      "For each, write what it gains in one line.",
      "Write what it gives up: time, money, optionality, identity, relationships, attention.",
      "Name who pays the cost, if not you.",
      "Choose the tradeoff you can live with; state what you’ll stop mourning.",
    ],
    questions: [
      "What are we really choosing between?",
      "What does each option make impossible or expensive?",
      "Which cost is reversible? Which one compounds?",
      "Which loss can we live with—and who else pays it?",
    ],
    output: [
      {
        label: "The options",
        hint: "The real alternatives, including “wait” or “do nothing”.",
      },
      { label: "What each buys", hint: "The gain each option is trying to sell." },
      {
        label: "What each costs",
        hint: "The time, money, optionality, or value each gives up.",
      },
      {
        label: "The tradeoff",
        hint: "The loss you’re choosing—and the one you’re refusing.",
      },
    ],
    watch: [
      "An option with no downside isn’t an option; it’s a pitch.",
      "Include do nothing and wait. They are options, and they have prices too.",
    ],
    takes: ["options", "frame", "plan", "countercase", "effects", "risks", "decision"],
    makes: "tradeoff",
    minutes: 5,
    example: {
      brief: "Should we hire a full-time designer or contract one?",
      blocks: [
        {
          label: "The options",
          text: "Full-time hire; ongoing contract; stay with the current freelance bench.",
        },
        {
          label: "What each buys",
          text: "Hire: deep ownership and speed. Contract: range and a clean exit. Bench: cash flexibility.",
        },
        {
          label: "What each costs",
          text: "Hire: €96k a year, three months to ramp, one person’s range, a one-way commitment. Contract: €132k a year, less ownership. Bench: slower and no one leading design.",
        },
        {
          label: "The tradeoff",
          text: "Choose the hire and pay for commitment and focus; choose the contract and pay for flexibility with higher burn. The loss we can live with: cash certainty matters less than coming out of the bottleneck this year.",
        },
      ],
    },
    pairs: ["reversibility", "decide", "subtract"],
    tags: ["tradeoff", "cost", "choice", "opportunity cost", "decide"],
  },
  {
    slug: "reversibility",
    no: 20,
    name: "Reversibility",
    family: "decide",
    tagline: "Match the speed to the exit.",
    oneLiner:
      "Ask how hard it is to undo—then spend the right amount of process on it.",
    rule: "Speed is a habit. Match it to the cost of being wrong.",
    thesis:
      "Some decisions are two-way doors: walk through, and if you don’t like it, walk back. Others are one-way. Treating both the same is costly: overthinking reversible choices wastes weeks; underthinking irreversible ones can cost years. Reversibility sorts the decision first, then sets the process.",
    instruction:
      "Classify the decision by what it would cost to undo, then set the process: what to decide fast, what needs a test or approval, and what makes it more reversible.",
    when: [
      "A decision is being treated as permanent—or too casually.",
      "The team is spending weeks on something easily undone.",
      "You’re about to make a costly commitment without a way back.",
    ],
    skip: [
      "The decision is clearly low-stakes and already settled.",
      "You know it’s irreversible and the cost is obvious; go straight to deciding.",
    ],
    steps: [
      "State the decision and the current default: what happens if you don’t choose?",
      "Ask: if we’re wrong, what does undo cost—time, money, trust, reputation? How long until it’s truly hard to reverse?",
      "Sort it: two-way door, one-way door, or something in between.",
      "Set the process: speed, who needs to agree, what evidence is worth gathering, what check-in catches a mistake.",
      "Make it more reversible if you can: pilot, contract-to-hire, staged release, kill switch.",
    ],
    questions: [
      "If this is wrong, what does the exit cost—and how long?",
      "Is this a one-way or a two-way door?",
      "Does the process match the exit cost?",
      "What would make this more reversible?",
    ],
    output: [
      {
        label: "The door",
        hint: "Two-way, one-way, or partly reversible—with the undo cost.",
      },
      {
        label: "The mismatch",
        hint: "Where current process is too heavy or too light.",
      },
      {
        label: "The process",
        hint: "Speed, approvals, and evidence that fit this door.",
      },
      {
        label: "The cheaper exit",
        hint: "One design choice that makes the decision easier to undo.",
      },
    ],
    watch: [
      "Not every reversible choice should be fast. Speed is only useful when cheap.",
      "One-way doors can sometimes be redesigned into two-way experiments. Ask before accepting the commitment.",
    ],
    takes: ["frame", "options", "plan", "decision"],
    makes: "decision",
    minutes: 4,
    example: {
      brief: "Should we sign a two-year office lease?",
      blocks: [
        {
          label: "The door",
          text: "Mostly one-way. A two-year lease is ~€72k committed; exit costs six months’ rent plus the move. Market conditions can make subletting slow or lossy.",
        },
        {
          label: "The mismatch",
          text: "The team wants three months of analysis, but a short co-working trial could answer the real question: can we share one floor without losing our heads?",
        },
        {
          label: "The process",
          text: "Decide within two weeks, but only commit six months with a renewal option. Both partners sign off; walk away above the rent ceiling.",
        },
        {
          label: "The cheaper exit",
          text: "A six-month lease with a three-month renewal option, or a co-working trial with a two-month exit. Pay a small premium for the exit.",
        },
      ],
    },
    pairs: ["frame", "smallest-test", "decide"],
    tags: ["reversible", "reversibility", "process", "speed", "commitment"],
  },
  {
    slug: "smallest-test",
    no: 21,
    name: "Smallest Test",
    family: "decide",
    tagline: "Buy the answer cheaply.",
    oneLiner:
      "Turn the crux uncertainty into the smallest real-world test that could change your mind.",
    rule: "The cheapest way to know is to try the smallest thing that could go wrong.",
    thesis:
      "A lot of planning is buying certainty at retail. Smallest Test finds the smallest thing you can do—not a research report, not a pilot plan, a real test—that would tell you whether the idea is worth more. It attaches a signal and a stop rule so the result can’t be argued away.",
    instruction:
      "Take the key uncertainty and design the smallest concrete test: what you’ll do, what you’ll measure, the threshold that means go or stop, and how long it takes.",
    when: [
      "You’re about to commit money, time, or reputation on a belief you could test.",
      "The team is asking for a six-month pilot when a two-week test would do.",
      "A decision hinges on a behaviour you haven’t observed yet.",
    ],
    skip: [
      "You already have enough evidence; more testing is avoidance.",
      "The cost of the test or the damage of a false negative is high—design an audit instead.",
    ],
    steps: [
      "Write the belief being tested as a prediction: “We believe X will lead to Y.”",
      "Pick one observable signal that would be hard to fake.",
      "Set the smallest test: one customer, one week, one landing page, one manual run.",
      "Set the threshold before you start: what result means go, what means stop?",
      "Run it. Write down the result and what you’d do differently.",
    ],
    questions: [
      "What do we believe, and what would confirm or kill it?",
      "What’s the smallest real thing we could do to find out?",
      "What signal would be hard to explain away?",
      "What result means go or stop—and by when?",
    ],
    output: [
      { label: "The belief", hint: "The assumption being tested, as a prediction." },
      { label: "The test", hint: "The smallest real-world action that would test it." },
      { label: "The signal", hint: "One concrete observation to count." },
      {
        label: "The threshold",
        hint: "The number or event that means go or stop, set in advance.",
      },
      {
        label: "Date",
        hint: "When you’ll look, and what you’ll do with either answer.",
      },
    ],
    watch: [
      "If the test can succeed without anyone changing their behaviour, it’s a survey, not a test.",
      "Don’t move the threshold after you see the result.",
    ],
    takes: [
      "question",
      "claim",
      "plan",
      "options",
      "frame",
      "evidence",
      "test",
      "countercase",
      "situation",
    ],
    makes: "test",
    minutes: 4,
    example: {
      brief: "We think small businesses will pay €200 for an AI workflow audit.",
      blocks: [
        {
          label: "The belief",
          text: "At least 3 of 10 owners will pay €200 within two weeks for a one-hour workflow audit.",
        },
        {
          label: "The test",
          text: "Send a simple offer to 10 known owners. No landing page, no branding. If they pay, you deliver manually.",
        },
        {
          label: "The signal",
          text: "Paid bookings—not “interesting”, not “maybe later”.",
        },
        {
          label: "The threshold",
          text: "3 paid among 10 = go. 1–2 = rework the offer and try 10 more. 0 = the price or the promise is wrong.",
        },
        {
          label: "Date",
          text: "Two weeks. Calendar reminders set; same message to everyone.",
        },
      ],
    },
    pairs: ["falsify", "crux", "reversibility"],
    tags: ["experiment", "test", "validation", "learning", "prototype"],
  },
  {
    slug: "say-no",
    no: 22,
    name: "Say No",
    family: "decide",
    tagline: "Decide what you’re not doing.",
    oneLiner:
      "Turn a vague “we should do fewer things” into a short, dated stop-doing list.",
    rule: "A yes is only real if it comes with a no.",
    thesis:
      "Priorities are what you refuse. Say No converts a plan’s hidden non-choices into explicit commitments: what stops, when, who’s told, and what gets reclaimed. It’s the most direct way to turn a direction into a decision.",
    instruction:
      "List what you will stop doing, set a date for each, write the sentence you’ll tell people, and name what the freed capacity is for.",
    when: [
      "The plan adds commitments but removes none.",
      "You’re saying yes to everything and finishing nothing.",
      "A team agrees on direction but keeps every old obligation alive.",
    ],
    skip: [
      "You don’t yet know what matters; run Frame or Tradeoff first.",
      "The thing to stop is a safety or legal obligation.",
    ],
    steps: [
      "List the commitments currently consuming time, attention, or money.",
      "For each, ask: would we start this today, knowing what we know?",
      "Pick the ones that fail that test. Add what you’ll tell people and when.",
      "Say it out loud: “We are not doing X after [date].”",
      "Name what the freed time will be spent on—or it will fill itself.",
    ],
    questions: [
      "What are we currently doing that we wouldn’t start today?",
      "What will we stop doing—by when?",
      "Who needs to hear the no, and how will we say it?",
      "What will the reclaimed time go toward?",
    ],
    output: [
      {
        label: "The stop list",
        hint: "2–4 commitments you’re ending or declining.",
      },
      {
        label: "The date",
        hint: "When each stops—immediately, or the end of the month.",
      },
      { label: "The message", hint: "Who you’ll tell, in one plain sentence." },
      {
        label: "The reclaim",
        hint: "What the freed time or money is now for.",
      },
    ],
    watch: [
      "A no that never gets communicated isn’t a decision; it’s a hope.",
      "Don’t reclaim time into nothing. The empty space will be filled for you.",
    ],
    takes: ["plan", "options", "frame", "tradeoff", "situation"],
    makes: "decision",
    minutes: 4,
    example: {
      brief: "We’re spread too thin across five services.",
      blocks: [
        {
          label: "The stop list",
          text: "Stop offering the €500 one-page website. Stop yes-anding workshop add-ons. Stop the Friday newsletter after this month.",
        },
        {
          label: "The date",
          text: "Website ends with current clients (31 January); add-ons end today; newsletter ends after the January issue.",
        },
        {
          label: "The message",
          text: "“We’re focusing on our two main services, so we won’t be taking on one-page sites after January. Here’s who I’d recommend.”",
        },
        {
          label: "The reclaim",
          text: "Roughly six hours a week—moved to one paid audit offer and a better case study.",
        },
      ],
    },
    pairs: ["subtract", "tradeoff", "review"],
    tags: ["no", "priorities", "focus", "stop doing", "boundaries"],
  },
  {
    slug: "decide",
    no: 23,
    name: "Decide",
    family: "decide",
    tagline: "Make the call. Leave a receipt.",
    oneLiner:
      "Commit to one option, write down why, and decide when you’ll check if you were right.",
    rule: "A decision without a record is just a guess with a meeting attached.",
    thesis:
      "Thinking doesn’t become a decision until someone can act on it. Decide closes the loop: choose, state confidence, name the evidence that would change your mind, and set a date to revisit. The record makes it easier to act now and learn later.",
    instruction:
      "Choose one option, state the reason, confidence, what you’re giving up, and the date and signal for review. Write it as a record someone could act on.",
    when: [
      "The debate has enough substance and needs to end.",
      "You’ve been circling a choice and calling it “still exploring”.",
      "You want the team to remember why the choice was made.",
    ],
    skip: [
      "You haven’t got the crux or tradeoff on the table yet.",
      "The choice is so reversible the answer is “try it now”.",
    ],
    steps: [
      "State the decision in one sentence. No “consider” or “explore”—a choice.",
      "Pick the option. Write the date and who’s accountable.",
      "Name what you’re giving up and why that’s acceptable.",
      "Write your confidence: “I’m about 70% sure this is right.”",
      "Set a review date and the one signal you’ll check. Put it in the calendar.",
    ],
    questions: [
      "What exactly are we choosing, and what’s the choice?",
      "What are we giving up—and why is that acceptable?",
      "How sure are we? What would change our mind?",
      "When will we check, and what will we look at?",
    ],
    output: [
      {
        label: "The decision",
        hint: "One sentence: what we’re doing, from when.",
      },
      { label: "The reason", hint: "The case in three sentences—not a transcript." },
      {
        label: "Confidence",
        hint: "A plain-number estimate and what it’s based on.",
      },
      {
        label: "The review",
        hint: "Date, signal, and what would trigger a change.",
      },
    ],
    watch: [
      "A decision that names no owner and no date is a discussion with a title.",
      "Don’t set the review date and then ignore it. Put it in the calendar.",
    ],
    takes: [
      "tradeoff",
      "options",
      "test",
      "decision",
      "question",
      "plan",
      "countercase",
      "effects",
      "risks",
      "evidence",
      "frame",
    ],
    makes: "record",
    minutes: 3,
    example: {
      brief: "We’ve debated annual billing for a month.",
      blocks: [
        {
          label: "The decision",
          text: "Offer annual billing at 20% off from 1 March; keep monthly as the default.",
        },
        {
          label: "The reason",
          text: "The crux test got 11 of 30 clicks at 20% off. Annual improves runway by roughly two months, and build is two days.",
        },
        {
          label: "Confidence",
          text: "70%. The audience was existing customers, not new ones; the discount may need to be 25%.",
        },
        {
          label: "The review",
          text: "1 June. Check annual mix and churn. If annual take-up is under 10%, raise the discount or pull the offer.",
        },
      ],
    },
    pairs: ["tradeoff", "reversibility", "review"],
    tags: ["decide", "decision record", "commitment", "confidence", "close"],
  },
  {
    slug: "review",
    no: 24,
    name: "Review",
    family: "decide",
    tagline: "Book the return trip.",
    oneLiner:
      "Set a date and a signal to check whether the decision was right—and what to do differently.",
    rule: "You don’t learn from experience. You learn from a check you actually scheduled.",
    thesis:
      "Most decisions are never revisited: the outcome is chalked up to intuition or luck. Review turns a decision into a learning loop. Before the result arrives, pick the date, the signal, and the question—so a surprise becomes information, not a story.",
    instruction:
      "Set a review date, choose one or two signals to check, write what would count as success, and name what you’d do differently in either case.",
    when: [
      "You’ve made a decision and want to get better at making them.",
      "An outcome will be visible in a few weeks or months.",
      "You’re running a test and need to protect the read.",
    ],
    skip: [
      "The outcome is already obvious and the lesson is trivial.",
      "You haven’t recorded what you expected; run Decide first.",
    ],
    steps: [
      "Dig up the original decision and what you expected.",
      "Pick a date when the signal will be visible—not too early, not never.",
      "Name one or two observables to check, in advance.",
      "Write the question: “Was this right because of our reasoning, or despite it?”",
      "Schedule it. On the date, write what you’d do differently next time.",
    ],
    questions: [
      "What did we decide, and what did we expect?",
      "When will the result be visible—and what exactly will we look at?",
      "Was it right because of the reasoning, or despite it?",
      "What will we do differently next time?",
    ],
    output: [
      { label: "The decision", hint: "What was decided and what was expected." },
      {
        label: "The date",
        hint: "When the result will be visible enough to read.",
      },
      {
        label: "The signals",
        hint: "One or two observables to check, named in advance.",
      },
      {
        label: "The lesson",
        hint: "What was right, what was luck, and what to change.",
      },
    ],
    watch: [
      "A review without a predicted expectation is just a post-mortem of your mood.",
      "Don’t move the date because you’re nervous. The date exists to make you look.",
    ],
    takes: ["record", "decision", "plan", "test"],
    makes: "review",
    minutes: 3,
    example: {
      brief: "We raised prices 20% in November and want to know if it was right.",
      blocks: [
        {
          label: "The decision",
          text: "Raise list prices 20% on new projects from 1 November; expected 10–15% fewer inbound, same revenue.",
        },
        {
          label: "The date",
          text: "1 February—90 days is enough for the new pipeline to show.",
        },
        {
          label: "The signals",
          text: "Close rate on new proposals, average deal value, and two lost-deal conversations.",
        },
        {
          label: "The lesson",
          text: "If close rate holds and average deal value rose, the increase worked. If close rate dropped more than 20%, test a smaller raise or a packaging change. Write the finding in the decision log.",
        },
      ],
    },
    pairs: ["decide", "base-rate", "second-order"],
    tags: ["review", "learning", "calibration", "accountability", "feedback"],
  },
];
