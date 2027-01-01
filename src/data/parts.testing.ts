import type { Part } from "./types";

export const TEST_PARTS: Part[] = [
  {
    slug: "premortem",
    no: 13,
    name: "Premortem",
    family: "test",
    tagline: "Assume it failed. Write the story.",
    oneLiner:
      "Imagine the plan is already dead—then write the most believable story of how it died.",
    rule: "A plan’s weak point is easiest to name when the failure is already in the past tense.",
    thesis:
      "Asking “What could go wrong?” gets polite, generic answers. Premortem moves the failure into the past: it’s six months from now, the plan has failed, and you’re explaining why. That narrative release lets people say the true risks, not the diplomatic ones.",
    instruction:
      "Assume the plan failed by a stated date. Write the most believable 2–3 paragraph story of how it happened, then list the top risks and their early warning signs.",
    when: [
      "A plan is about to be committed and everyone feels good about it.",
      "The team is optimistic and the risk section of the deck is empty.",
      "You want to surface unspoken doubts quickly.",
    ],
    skip: [
      "You need to generate ideas or counter-moves—use Invert.",
      "Failure would be catastrophic and immediate. You need a real risk audit, not a narrative.",
    ],
    steps: [
      "Set the scene: it’s [date six months out], and the plan has failed badly.",
      "Write the story of what happened—not a list. Start with the first quiet warning.",
      "Name the earliest sign that would have told you this was coming.",
      "Turn the story into 3–5 named risks and mark which are already visible.",
      "Pick one risk to address now; write what “addressed” would look like.",
    ],
    questions: [
      "It’s six months later and this failed. What happened?",
      "What was the first small warning we ignored?",
      "Who was doing what when the plan started to slip?",
      "Which risk is already showing its face?",
    ],
    output: [
      { label: "The failure story", hint: "A short narrative of how the plan failed." },
      { label: "The first warning", hint: "The earliest visible sign we missed." },
      { label: "The risks", hint: "3–5 named risks drawn from the story." },
      { label: "Address now", hint: "The one risk to act on before we proceed." },
    ],
    watch: [
      "A premortem without a story becomes a risk list—and a risk list usually stays abstract.",
      "Don’t assign blame. The story is about the plan, not a person.",
    ],
    takes: ["plan", "frame", "options", "decision", "situation"],
    makes: "risks",
    minutes: 6,
    example: {
      brief: "We’re migrating all customers to the new dashboard in April.",
      blocks: [
        {
          label: "The failure story",
          text: "By mid-May, adoption is 40%. The migration worked technically—but the people who relied on the old saved reports never found their replacements. Support fills with “where is my chart?” and account managers route around the new dashboard for their best clients.",
        },
        {
          label: "The first warning",
          text: "The beta group only tested accounts with fewer than ten saved views. The five biggest clients weren’t in it.",
        },
        {
          label: "The risks",
          text: "Power users’ saved views break (already visible); account managers keep an old version alive; no owner for the migration; training is a video nobody clicks.",
        },
        {
          label: "Address now",
          text: "Have the five biggest accounts personally dry-run their saved views this month. If they can’t rebuild their three most-used reports in ten minutes, pause the migration.",
        },
      ],
    },
    pairs: ["invert", "base-rate", "crux"],
    tags: ["premortem", "risk", "failure", "planning", "pessimism"],
  },
  {
    slug: "steelman",
    no: 14,
    name: "Steelman",
    family: "test",
    tagline: "Make the other side’s best case.",
    oneLiner:
      "State the strongest possible version of the view you reject—then argue with that, not a caricature.",
    rule: "If your opponent wouldn’t sign your summary of their view, you’re not ready to disagree.",
    thesis:
      "Most disagreement is aimed at a weak version of the other side. Steelman builds the strongest version: the values it serves, the evidence it has, the point where it’s right. Then—and only then—you can say where it breaks. It makes agreement safer and disagreement sharper.",
    instruction:
      "State the opposing view at its strongest, including what it gets right; then name the specific place where your original view still holds and what would have to be true for either to change.",
    when: [
      "You’re about to argue against a position you can’t pass a fair-mind test on.",
      "A decision has split the room and each side is describing a cartoon of the other.",
      "You want to test your own view before committing.",
    ],
    skip: [
      "The other side is acting in bad faith and no charitable reading exists.",
      "You need to decide quickly and the disagreement is factual, not interpretive.",
    ],
    steps: [
      "Name the view you disagree with and the decision it implies.",
      "Write its best case: the core value, the strongest evidence, and the good it protects.",
      "Say what your own side gets wrong or ignores.",
      "State the sharpest point where the steelman still fails—and what evidence would settle it.",
      "Revise your position if the steelman earned it.",
    ],
    questions: [
      "What is the other view, stated so its smartest advocate would nod?",
      "What is it right about? What would we lose if it were ignored?",
      "What does our view ignore or overstate?",
      "Where exactly does the steelman still fail—and what evidence would decide it?",
    ],
    output: [
      { label: "The view", hint: "The opposing position, stated fairly." },
      {
        label: "Its best case",
        hint: "The strongest values, evidence, and benefits it brings.",
      },
      {
        label: "What it gets right",
        hint: "The part of the opposing view you should adopt.",
      },
      {
        label: "Where it still fails",
        hint: "The specific weakness that survives the strongest version.",
      },
    ],
    watch: [
      "A steelman that’s easy to knock down is a strawman in a nicer coat.",
      "If you can’t say what it gets right, keep working.",
    ],
    takes: ["claim", "frame", "options", "plan", "decision"],
    makes: "countercase",
    minutes: 5,
    example: {
      brief: "I think we should stop offering custom work and go product-only.",
      blocks: [
        {
          label: "The view",
          text: "Stay bespoke: custom work is the business, and productising will starve us of the cash and learning that made us good.",
        },
        {
          label: "Its best case",
          text: "Every product we’ve tried grew from a custom problem. Bespoke work pays now, keeps us close to clients, and is hard for competitors to copy.",
        },
        {
          label: "What it gets right",
          text: "Custom work is our best source of real problems and about 70% of revenue. A product without that input will drift.",
        },
        {
          label: "Where it still fails",
          text: "The bespoke work consumes 90% of the team’s time for 70% of revenue. The issue isn’t “product vs custom”—it’s that custom has no cap. Keep custom, cap it at two clients, and protect one day a week for a product.",
        },
      ],
    },
    pairs: ["invert", "falsify", "tradeoff"],
    tags: ["steelman", "argument", "disagreement", "debate", "perspective"],
  },
  {
    slug: "base-rate",
    no: 15,
    name: "Base Rate",
    family: "test",
    tagline: "Start with what usually happens.",
    oneLiner:
      "Find the reference class your plan belongs to and start from its ordinary outcome—then adjust.",
    rule: "Your plan is not a special case until you’ve checked the class it belongs to.",
    thesis:
      "The inside view feels vivid and unique: our plan, our team, our timing. Base Rate replaces that story with a starting point from the outside: what usually happens to projects like this? Then you can adjust for what’s genuinely different instead of starting from hope.",
    instruction:
      "Identify the relevant reference class, estimate its typical outcome, then adjust for the two or three things that make this case different.",
    when: [
      "A forecast is built entirely from the plan’s own narrative.",
      "You’re about to say “this time is different”—maybe it is, but name why.",
      "You need a reality check on a timeline or a conversion rate.",
    ],
    skip: [
      "No reasonable reference class exists: the work is genuinely unprecedented.",
      "The question is about values or taste, not likelihood.",
    ],
    steps: [
      "Describe the class: “projects like this”—by stage, scope, type, and conditions.",
      "Find 3–5 comparable outcomes: your own records, public data, or a small sample of peers.",
      "Set the baseline: the typical range, not the best case.",
      "List the 2–3 things that genuinely make this case different.",
      "Adjust from the baseline and state your confidence in plain words.",
    ],
    questions: [
      "What class of thing is this? What usually happens to it?",
      "What does our own history say—not our hopes?",
      "What would make this case genuinely better or worse than the class?",
      "What number would we put on it now, and how confident are we?",
    ],
    output: [
      { label: "The reference class", hint: "The comparable group this plan belongs to." },
      { label: "The base rate", hint: "What typically happens, with a source or sample." },
      { label: "The adjustment", hint: "The 2–3 real reasons this case differs." },
      {
        label: "The forecast",
        hint: "A plain-number estimate with a confidence range.",
      },
    ],
    watch: [
      "A flattering comparison isn’t a base rate. Use cases that look like yours when nobody is watching.",
      "Don’t stop at the average; the range is where the decision lives.",
    ],
    takes: ["question", "frame", "plan", "options", "claim", "situation"],
    makes: "evidence",
    minutes: 6,
    example: {
      brief: "We think our new trade-show booth will bring in 40 qualified leads.",
      blocks: [
        {
          label: "The reference class",
          text: "First-time booths at a regional B2B trade show, small product, 20-minute demos.",
        },
        {
          label: "The base rate",
          text: "Our last two shows: 18 and 22 scans, of which 5 and 7 were qualified. Vendor anecdotes put first-time booths at 15–30 scans.",
        },
        {
          label: "The adjustment",
          text: "We have a pre-booked list of nine meetings—a real difference. We have no giveaway or follow-up owner—negative.",
        },
        {
          label: "The forecast",
          text: "Base 6 qualified. Add 3 from pre-booked meetings. Call it 7–10 qualified leads, not 40; confidence low. A follow-up owner is worth more than a bigger booth.",
        },
      ],
    },
    pairs: ["premortem", "falsify", "smallest-test"],
    tags: ["base rate", "estimate", "forecast", "probability", "outside view"],
  },
  {
    slug: "falsify",
    no: 16,
    name: "Falsify",
    family: "test",
    tagline: "Name the receipt that would change your mind.",
    oneLiner:
      "State what evidence would prove this wrong—before you go looking for reasons it’s right.",
    rule: "A belief without a falsifier isn’t a belief. It’s a commitment.",
    thesis:
      "Opinions feel more solid the more evidence we gather for them. Falsify turns a belief into a bet by asking: what would I expect to see if I were wrong? What would count against it? Write the test and the stopping rule before you look. Now you can learn something even when the answer is no.",
    instruction:
      "State the belief, name what you’d expect if it were false, specify the evidence that would count against it, and set a threshold that would change your mind.",
    when: [
      "You’re confident and want to know whether that confidence is earned.",
      "A research question keeps collecting confirming examples.",
      "You’re about to commit based on a claim nobody has tried to break.",
    ],
    skip: [
      "You’re still forming options, not evaluating one. Use Diverge first.",
      "The claim is a matter of preference; there’s nothing to falsify.",
    ],
    steps: [
      "Write the claim as a testable sentence: “X will cause Y, at least Z.”",
      "Ask: if this were false, what would the world look like?",
      "Name the observation that would count against it—and where you’d find it.",
      "Set the threshold in advance: how much counter-evidence would change your mind?",
      "Run the smallest honest check. Record what you found, including what you didn’t.",
    ],
    questions: [
      "What exactly am I claiming, and how could it be wrong?",
      "What would I expect to see if this weren’t true?",
      "What evidence would count against it—and where is it?",
      "What would have to happen for me to change my mind?",
    ],
    output: [
      { label: "The claim", hint: "A clear, testable statement of what you believe." },
      {
        label: "If false",
        hint: "What the world would look like if the claim were wrong.",
      },
      {
        label: "The falsifier",
        hint: "The specific evidence that would count against it.",
      },
      {
        label: "The threshold",
        hint: "What would have to be true for you to change your mind.",
      },
    ],
    watch: [
      "Don’t move the goalposts after you see the evidence.",
      "A falsifier you can’t observe is just a worry. Name where and when you could check.",
    ],
    takes: [
      "claim",
      "evidence",
      "question",
      "plan",
      "options",
      "decision",
      "frame",
      "situation",
    ],
    makes: "test",
    minutes: 5,
    example: {
      brief: "I’m sure customers leave because our price is too high.",
      blocks: [
        {
          label: "The claim",
          text: "At least half of churned customers leave because our price is too high.",
        },
        {
          label: "If false",
          text: "Churned customers would name fit, timing, or missing features, and price would rarely come up unprompted.",
        },
        {
          label: "The falsifier",
          text: "Ask 15 churned customers, unprompted, why they left. Count how many raise price first. Check cancellation notes.",
        },
        {
          label: "The threshold",
          text: "If fewer than 5 of 15 name price before I prompt them, the price story is wrong.",
        },
      ],
    },
    pairs: ["base-rate", "smallest-test", "premortem"],
    tags: ["falsify", "evidence", "hypothesis", "experiment", "bias"],
  },
  {
    slug: "second-order",
    no: 17,
    name: "Second-Order",
    family: "test",
    tagline: "Then what? Then what?",
    oneLiner:
      "Follow the consequences of the consequence for three moves—before reality does it for you.",
    rule: "First-order answers are easy. The bill usually arrives second.",
    thesis:
      "Decisions are judged by their immediate effect. But most real outcomes show up one or two steps later: what people do in response, what becomes true because of that, what gets crowded out. Second-Order traces the chain—who adapts, what they do next, and what that makes normal.",
    instruction:
      "For the proposed action, trace consequences three orders out: direct effect, who adapts and how, then the resulting equilibrium—and name one unintended cost and one unintended benefit.",
    when: [
      "A plan looks obviously good at first glance.",
      "An incentive is being planted where people can react to it.",
      "You’re choosing between options with similar first-order benefits.",
    ],
    skip: [
      "The action is trivially reversible and short-lived.",
      "You need to explore genuinely different options; use Widen moves first.",
    ],
    steps: [
      "Write the action and its first-order effect—the one everyone can see.",
      "Ask who changes their behaviour in response. List the main actors.",
      "Trace their move to a second effect, then a third.",
      "Name one benefit and one cost that appear only at order two or three.",
      "Decide: does the long tail change the choice, or does it call for a guardrail?",
    ],
    questions: [
      "What happens immediately, and who adapts to it?",
      "Then what? What does that behaviour cause?",
      "What becomes normal or attractive at the end of that chain?",
      "Which delayed cost should we design a guardrail for?",
    ],
    output: [
      { label: "The action", hint: "The proposal whose ripple we’re tracing." },
      { label: "First order", hint: "The direct, intended effect." },
      {
        label: "Second order",
        hint: "How people adapt, and what their response causes.",
      },
      {
        label: "Third order",
        hint: "The resulting norm, cost, or upside that’s easy to miss.",
      },
      {
        label: "The guardrail",
        hint: "One change that captures the upside and blocks the late cost.",
      },
    ],
    watch: [
      "One clever “then what” isn’t enough. Go three links—and look for who adapts.",
      "Don’t treat every downstream effect as a reason to do nothing; some are upside.",
    ],
    takes: [
      "plan",
      "frame",
      "options",
      "decision",
      "risks",
      "tradeoff",
      "situation",
    ],
    makes: "effects",
    minutes: 5,
    example: {
      brief: "Let’s add a free tier to bring in more signups.",
      blocks: [
        {
          label: "The action",
          text: "Add a genuinely useful free tier with no time limit.",
        },
        {
          label: "First order",
          text: "Signups rise. Top of funnel grows; support volume rises a bit.",
        },
        {
          label: "Second order",
          text: "Sales starts quoting “stay on free”, support spends more on free users, and product prioritises free-tier requests because they’re loudest.",
        },
        {
          label: "Third order",
          text: "Positioning drifts to free, paid conversion falls, and the users we learn most from become the least profitable. Meanwhile a small group of free users becomes our best referral engine.",
        },
        {
          label: "The guardrail",
          text: "Free tier deliberately limited to one seat and one project, and a team metric for paid activation—not just signups.",
        },
      ],
    },
    pairs: ["causal-map", "premortem", "tradeoff"],
    tags: ["second order", "consequences", "incentives", "externalities", "systems"],
  },
  {
    slug: "crux",
    no: 18,
    name: "Crux",
    family: "test",
    tagline: "Find the one question that decides it.",
    oneLiner:
      "Isolate the single unknown that would most change your answer—and what would resolve it.",
    rule: "If everything is uncertain, nothing has been prioritised. Pick the uncertainty that changes the call.",
    thesis:
      "When a decision feels stuck, the temptation is to learn more about everything. Crux sorts uncertainty by consequence: which unknown, if you knew the answer tomorrow, would actually flip your choice? That’s the question to spend on. Everything else is trivia until it moves.",
    instruction:
      "List the main unknowns, then choose the one that would most change the decision; state what answers would point each way and the cheapest way to find it.",
    when: [
      "There are too many unknowns and not enough time.",
      "Research is sprawling and the decision remains unmade.",
      "You’re debating details that don’t change the choice.",
    ],
    skip: [
      "You don’t have options or a frame yet; do the earlier moves first.",
      "A single unknown has a known, cheap test already waiting to be run. Go do it.",
    ],
    steps: [
      "Write the decision and the two options currently on the table.",
      "List the 5–8 unknowns that feel relevant.",
      "For each, ask: if I knew this tomorrow, would the choice change? If not, set it aside.",
      "Pick the one with the highest chance × impact of changing the call—the crux.",
      "Write what answers would point each way, and the cheapest way to get one.",
    ],
    questions: [
      "What are we choosing between, and what are we unsure about?",
      "Which unknown, if resolved, would actually change the choice?",
      "What would an answer in each direction make us do?",
      "What’s the cheapest way to get close to an answer?",
    ],
    output: [
      { label: "The choice", hint: "The decision and the options in play." },
      {
        label: "The unknowns",
        hint: "What’s uncertain—and which ones don’t move the call.",
      },
      { label: "The crux", hint: "The one uncertainty that most changes the answer." },
      {
        label: "What would resolve it",
        hint: "The signals that point each way, and the cheapest test.",
      },
    ],
    watch: [
      "The crux often looks boring. “Will they actually use it?” beats “Which brand colour?”",
      "If you list every unknown as critical, you’ve skipped the sort.",
    ],
    takes: [
      "options",
      "map",
      "risks",
      "question",
      "claim",
      "evidence",
      "countercase",
      "effects",
      "frame",
      "situation",
    ],
    makes: "question",
    minutes: 4,
    example: {
      brief: "Should we move to annual billing?",
      blocks: [
        {
          label: "The choice",
          text: "Offer an annual plan now, or stay monthly and revisit in six months.",
        },
        {
          label: "The unknowns",
          text: "Discount needed, cash impact, churn rate, build time, support load, competitor moves, customer appetite.",
        },
        {
          label: "The crux",
          text: "Would enough customers actually switch to make the discount worth it? Everything else is arithmetic after that.",
        },
        {
          label: "What would resolve it",
          text: "Offer annual in a price test to 30 customers. If fewer than 8 click through at 20% off, the whole question is moot.",
        },
      ],
    },
    pairs: ["base-rate", "falsify", "smallest-test"],
    tags: ["crux", "uncertainty", "prioritise", "research", "decision"],
  },
];
