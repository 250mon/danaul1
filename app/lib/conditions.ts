// Condition library: one in-depth page per condition at /conditions/<slug>.
//
// Two kinds of text live in a condition file, and they must stay apart:
//  - clinic facts (what 다나을 offers, symptoms already shown on the clinic page)
//    come from the site itself;
//  - general medical statements are `Cited`: every one names reference keys that
//    exist in the condition's `references`, each a page someone actually opened.
// A section with no content renders a visible "확인 후 기재" placeholder.
//
// A condition is public only when `published` is true AND the physician has
// signed off (CONTENT_REVIEW.draft === false). Until then the page is noindex
// and absent from sitemap.xml, llms.txt and every link.

import { CONTENT_REVIEW } from "./doctor";
import { migraine } from "./conditions/migraine";
import { tensionCervicogenicHeadache } from "./conditions/tension-cervicogenic-headache";
import { chronicNeckPain } from "./conditions/chronic-neck-pain";
import { postHerpeticNeuralgia } from "./conditions/post-herpetic-neuralgia";
import { neuropathicPain } from "./conditions/neuropathic-pain";
import { obesity } from "./conditions/obesity";
import { obesityMedication } from "./conditions/obesity-medication";
import { dietManagement } from "./conditions/diet-management";
import { lumbarDisc } from "./conditions/lumbar-disc";
import { spinalStenosis } from "./conditions/spinal-stenosis";
import { shoulder } from "./conditions/shoulder";
import { ingrownToenail } from "./conditions/ingrown-toenail";
import { epidermoidCyst } from "./conditions/epidermoid-cyst";
import { cervicalDisc } from "./conditions/cervical-disc";
import { kneeArthritis } from "./conditions/knee-arthritis";
import { ankleSprain } from "./conditions/ankle-sprain";
import { triggerFinger } from "./conditions/trigger-finger";
import { fingerSprain } from "./conditions/finger-sprain";
import { mildHeadTrauma } from "./conditions/mild-head-trauma";
import { tennisElbow } from "./conditions/tennis-elbow";
import { golfersElbow } from "./conditions/golfers-elbow";

export interface Reference {
  key: string;
  title: string;
  publisher: string;
  url: string;
  year?: number;
  language: "ko" | "en";
}

export interface Cited {
  text: string;
  refs: string[];
}

export interface Treatment {
  name: string;
  purpose: string;
  evidence: string;
  refs: string[];
}

export interface Condition {
  slug: string;
  name: string;
  nameEn: string;
  /** The clinic page this condition belongs to, and the section id on it. */
  clinic: { path: string; name: string; anchor?: string };
  /** Set true only once the content below is complete; see the header note. */
  published: boolean;
  /** ISO date of the last content change (feeds sitemap lastmod). */
  modified: string;
  description: string;
  /** Self-contained answer that names the clinic; from the clinic page's own wording. Empty if none. */
  answer: string;
  /** Symptoms exactly as the clinic page lists them; empty when the clinic page has none. */
  symptoms: string[];
  /** Cited definition and symptoms, used when `answer` / `symptoms` have no clinic-page source. */
  overview?: Cited[];
  symptomsCited?: Cited[];
  /** What the clinic offers for this condition, as the clinic page states it. */
  /** Only what the clinic has stated; empty means the clinic section is hidden until the physician supplies it. */
  clinicTreatments: { name: string; method?: string; suitable?: string }[];
  /** Section titles that differ from the defaults (e.g. a condition treated by a procedure). */
  headings?: { treatments?: string; surgery?: string; clinic?: string };
  causes: Cited[];
  diagnosis: Cited[];
  naturalCourse: Cited[];
  redFlags: Cited[];
  treatments: Treatment[];
  surgery: Cited[];
  selfCare: Cited[];
  references: Reference[];
}

export const CONDITIONS: Condition[] = [
  lumbarDisc,
  cervicalDisc,
  spinalStenosis,
  kneeArthritis,
  ankleSprain,
  shoulder,
  tennisElbow,
  golfersElbow,
  triggerFinger,
  fingerSprain,
  mildHeadTrauma,
  ingrownToenail,
  epidermoidCyst,
  migraine,
  tensionCervicogenicHeadache,
  chronicNeckPain,
  postHerpeticNeuralgia,
  neuropathicPain,
  obesity,
  obesityMedication,
  dietManagement,
];

export const conditionPath = (slug: string) => `/conditions/${slug}`;

export const isPublished = (c: Condition) => c.published && !CONTENT_REVIEW.draft;

export const publishedConditions = () => CONDITIONS.filter(isPublished);

export const getCondition = (slug: string) => CONDITIONS.find((c) => c.slug === slug);
