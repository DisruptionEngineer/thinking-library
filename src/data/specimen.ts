export interface SpecimenBlock {
  label: string;
  text: string;
}

export interface SpecimenPart {
  slug: string;
  blocks: SpecimenBlock[];
}

export interface Specimen {
  id: string;
  no: string;
  title: string;
  question: string;
  standfirst: string;
  stackId: string;
  brief: string;
  result: string;
  shift: string;
  quote: string;
  parts: SpecimenPart[];
  note: string;
}

export const SPECIMEN: Specimen = {
  id: "first-designer",
  no: "001",
  title: "Should we hire a full-time designer?",
  question: "Should we hire a full-time designer?",
  standfirst:
    "A four-person studio keeps turning down design work. One partner wants to hire now; the other wants to wait. Seven parts later, the question is no longer “can we afford a designer?” It is “will anyone pay for design before we commit?”",
  stackId: "one-way-door",
  brief:
    "We’re a four-person product studio. Design work keeps landing on the two founders, and we’re turning down projects because of it. A strong designer we’ve worked with before is available from March. A full-time hire costs about €96k a year; we have 14 months of runway. The partners disagree: one wants to hire now; the other wants to wait until we’ve sold more work.",
  result:
    "Do not hire yet. Sell two paid design sprints in the next 14 days. If they clear, make a three-month contract-to-hire offer—with a real exit and a date to use it.",
  shift:
    "The hire became a two-way door. The question became a 14-day demand test with a number attached.",
  quote:
    "The real question isn’t whether we can afford a designer. It’s whether we can afford to hire one before the demand is paid for.",
  parts: [
    {
      slug: "frame",
      blocks: [
        {
          label: "Decision question",
          text: "Should we commit to a full-time product designer by 1 March—and on what terms?",
        },
        {
          label: "Chooser",
          text: "The two partners, in a 45-minute session on 24 January.",
        },
        {
          label: "Deadline",
          text: "24 January. If the call slips, the candidate takes another offer.",
        },
        {
          label: "The payoff",
          text: "A clear answer on the hire, a role we can describe in one paragraph, and the conditions under which we would walk away.",
        },
        {
          label: "Not this",
          text: "Whether we like the candidate. That matters—but the spend and the shape of the role are the real question.",
        },
      ],
    },
    {
      slug: "reversibility",
      blocks: [
        {
          label: "The door",
          text: "A full-time hire is mostly one-way: roughly €24k to recruit and onboard, three months to ramp, and a second hire’s worth of time to recover from a misfire. The exit exists, but it is slow and expensive.",
        },
        {
          label: "The mismatch",
          text: "The current plan treats it as a binary: hire, or keep improvising. That is the wrong door to walk through first.",
        },
        {
          label: "The process",
          text: "Do not commit to permanent headcount before the demand is paid for. Start with a three-month contract-to-hire and an explicit conversion review.",
        },
        {
          label: "The cheaper exit",
          text: "A six-week contract, or a three-month contract-to-hire with a written 30/60/90. Pay slightly more per month for the right to stop at 90 days.",
        },
      ],
    },
    {
      slug: "invert",
      blocks: [
        {
          label: "The goal",
          text: "The hire works: in six months, design is no longer the bottleneck and the studio is taking the work it used to turn down.",
        },
        {
          label: "Ways to guarantee failure",
          text: "Hire ahead of demand. Leave “what the designer owns” vague. Have both partners brief separately. Give them production-only work. Start in the busiest month. Skip the 30-day check-in. Let every client request route directly to the new designer. Expect the hire to rescue the partners’ overflow.",
        },
        {
          label: "What we’re already doing",
          text: "We are choosing the busiest possible start month—March—and we cannot yet name the first three projects the designer would own.",
        },
        {
          label: "Counter-moves",
          text: "Name the first three projects and one owner before any offer. Book the 30-day review on day one. Write a one-page “how we work” brief. Keep billing and client contact with the partners.",
        },
      ],
    },
    {
      slug: "crux",
      blocks: [
        {
          label: "The choice",
          text: "Commit to a full-time designer on 1 March, or wait until after Q2.",
        },
        {
          label: "The unknowns",
          text: "Whether there is enough paid design demand; how fast the candidate would ramp; what the role actually owns; whether clients would pay a design premium; whether the partners can manage design.",
        },
        {
          label: "The crux",
          text: "Will at least two current or past clients commit to paid design work in the next 14 days—enough demand to keep a designer 70% utilised? If yes, the hire is funded by work we would otherwise turn down. If no, we are hiring ahead of demand.",
        },
        {
          label: "What would resolve it",
          text: "Two paid design proposals accepted, or four concrete briefs with budget, before 7 February. No invoice, no signal.",
        },
      ],
    },
    {
      slug: "smallest-test",
      blocks: [
        {
          label: "The belief",
          text: "There is enough paid design demand to keep a full-time designer busy and worthwhile by Q3.",
        },
        {
          label: "The test",
          text: "Send a paid, two-week design sprint offer (€4,500) to ten past clients and three warm prospects. Sell two slots before 7 February.",
        },
        {
          label: "The signal",
          text: "Signed scope and deposit—not “we might need design help”.",
        },
        {
          label: "The threshold",
          text: "2+ sold → hire on a contract-to-hire. 1 → take the contract, not the full-time hire. 0 → don’t hire; keep a bench.",
        },
        {
          label: "Date",
          text: "Offers go out Monday; replies by 7 February. The candidate is asked whether she would take a three-month contract by 24 January.",
        },
      ],
    },
    {
      slug: "decide",
      blocks: [
        {
          label: "The decision",
          text: "Run the two-week demand test now. If at least two paid design sprints are signed by 7 February, offer a three-month contract-to-hire at €96k pro rata, with a 30/60/90 review and conversion decided on 31 May. If fewer than two sell, do not hire; keep the bench and revisit in September.",
        },
        {
          label: "The reason",
          text: "The constraint is real, but demand isn’t proven. A contract-to-hire buys the answer without a permanent commitment, and the two-sprint test makes demand concrete before the offer.",
        },
        {
          label: "Confidence",
          text: "65% that we end up hiring on these terms. The main uncertainty: whether past clients will buy design as a separate scope quickly enough.",
        },
        {
          label: "The review",
          text: "1 May for the working bet; 31 May for convert or don’t. Check: two sprints delivered, designer utilisation ≥60%, design-related revenue ≥€18k, partner design hours under 8 a week. If utilisation is under 35% at 30 days, pause and re-scope.",
        },
      ],
    },
    {
      slug: "review",
      blocks: [
        {
          label: "The decision",
          text: "Contract-to-hire only after the demand test clears. Review the decision on 1 May and conversion on 31 May.",
        },
        {
          label: "The date",
          text: "1 May for the working bet; 31 May for convert or don’t.",
        },
        {
          label: "The signals",
          text: "Design revenue ≥€18k, utilisation ≥60%, partner design hours under 8 a week, and two clients willing to buy again.",
        },
        {
          label: "The lesson",
          text: "On 1 May we’ll ask: did the test actually predict paid demand? If the sprints sold but the work didn’t repeat, the bottleneck wasn’t capacity—it was positioning. If the work repeats and utilisation is still low, our selling was the bottleneck.",
        },
      ],
    },
  ],
  note:
    "A specimen, not client work. Names, figures, and outcomes are illustrative—but every output follows the contract of the part it came from.",
};
