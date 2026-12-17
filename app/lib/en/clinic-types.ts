import type { PageInfo } from "../pages";

export interface EnSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** Heading above the bullet list ("Common symptoms" unless a section says otherwise). */
  pointsTitle?: string;
  points: string[];
  /** Omitted while a photo for the condition is still missing. */
  image?: string;
  imageAlt?: string;
  align: "left" | "right";
}

export interface EnAnswer {
  id: string;
  question: string;
  answer: string;
  table?: { title: string; caption: string; head: string[]; rows: string[][] };
  list?: { title: string; items: string[]; ordered?: boolean };
}

/** One English clinic page. Mirrors the structure of the Korean page it translates. */
export interface EnClinicPage {
  page: PageInfo;
  /** Page title; the layout's title template appends the clinic name. */
  title: string;
  description: string;
  heroImage: string;
  /** Small caps label above the heading. */
  badge: string;
  heading: string;
  tagline: string;
  intro: { before: string; highlight: string; after?: string; text: string };
  sections: EnSection[];
  answer: EnAnswer;
  faq: { q: string; a: string }[];
  cta: {
    heading: string;
    text: string;
    button: string;
    /** "Rehab exercises you can do at home:" followed by links (Korean paths; localised on render). */
    extra?: { lead: string; links: { label: string; href: string }[] };
  };
}
