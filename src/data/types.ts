export type FamilyId = "orient" | "widen" | "test" | "decide";

/**
 * The shared type vocabulary for ports. A part's output type tells you
 * what it produces; a later part lists the types it knows how to read.
 */
export type TypeId =
  | "situation"
  | "frame"
  | "question"
  | "map"
  | "perspective"
  | "options"
  | "claim"
  | "plan"
  | "risks"
  | "countercase"
  | "evidence"
  | "test"
  | "effects"
  | "tradeoff"
  | "decision"
  | "record"
  | "review";

export interface Family {
  id: FamilyId;
  no: string;
  name: string;
  job: string;
  blurb: string;
  color: string;
  colorSoft: string;
  colorInk: string;
}

export interface OutputField {
  label: string;
  hint: string;
}

export interface ExampleBlock {
  label: string;
  text: string;
}

export interface Part {
  /** URL slug and glyph key. Kebab-case, unique. */
  slug: string;
  /** Catalogue number, 1–24. */
  no: number;
  name: string;
  family: FamilyId;
  /** Short phrase under the name on a detail page: a complete sentence or a compact phrase. */
  tagline: string;
  /** One sentence, 8–18 words, used on cards and in search results. */
  oneLiner: string;
  /** A memorable rule of thumb. 10–20 words. */
  rule: string;
  /** Two or three sentences: what this move is and why it exists. */
  thesis: string;
  /** One imperative sentence telling a model or a person what to do. */
  instruction: string;
  /** Three bullets: reach for it when… */
  when: string[];
  /** Two bullets: don't reach for it when… */
  skip: string[];
  /** Three to five imperative steps for a human. */
  steps: string[];
  /** Three or four questions to answer while running the part. */
  questions: string[];
  /** The exact shape of the output: 3–5 labelled fields. */
  output: OutputField[];
  /** Two bullets: how this move goes wrong. */
  watch: string[];
  /** Types of input this part can read. */
  takes: TypeId[];
  /** Type of artifact this part produces. */
  makes: TypeId;
  /** Suggested time in minutes. */
  minutes: number;
  /** A worked output. `blocks` should correspond to `output` labels. */
  example: {
    brief: string;
    blocks: ExampleBlock[];
  };
  /** Three slugs that pair well with this part. */
  pairs: string[];
  /** Lowercase search keywords. */
  tags: string[];
}

export interface Recipe {
  id: string;
  no: string;
  name: string;
  /** One line: who this is for. */
  tagline: string;
  /** One or two sentences describing the situation. */
  when: string;
  /** An example brief to prefill in the workbench. */
  brief: string;
  /** Ordered part slugs. */
  parts: string[];
  /** What you leave with. */
  outcome: string;
  /** A short note on how the stack is sequenced. */
  sequence: string;
}
