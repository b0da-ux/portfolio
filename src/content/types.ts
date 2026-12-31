export type Lang = 'en' | 'ar';
export type Bi = Record<Lang, string>;

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: Bi;
  caption?: Bi;
}

export type Media =
  | { kind: 'window'; shot: Shot }
  | { kind: 'plain'; shot: Shot }
  | { kind: 'beforeAfter'; before: Shot; after: Shot }
  | { kind: 'direction' }
  | { kind: 'phones'; shots: Shot[] }
  | { kind: 'store'; shots: Shot[] }
  | { kind: 'cards'; shots: Shot[] }
  | { kind: 'rides'; items: { src: string; name: Bi; price: number }[] }
  | { kind: 'survey'; note: Bi; items: { value: number; label: Bi }[] };

export interface Section {
  heading: Bi;
  body: Bi[];
  media?: Media;
}

export interface Project {
  slug: string;
  /** Sets the tone of the writing. See .agents/rules/copy-and-tone.md */
  audience: 'b2b' | 'b2c';
  status: Bi;
  title: Bi;
  /** One sentence, used on the home page and as the page description. */
  line: Bi;
  intro: Bi;
  role: Bi;
  platform: Bi;
  timeline: Bi;
  tools: string;
  /** Background behind the images. `onDark` switches captions to light text. */
  slab: string;
  onDark?: boolean;
  lead: Media;
  sections: Section[];
  behance?: string;
}
