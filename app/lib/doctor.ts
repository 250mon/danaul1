// Physician profile and content-review status shown on the doctor page and
// as the reviewer byline on clinic pages.
//
// SAMPLE: name and credential come from third-party directories (my-doctor.io,
// ddocdoc), not from the clinic. Everything marked `null` is unknown and is
// rendered as "확인 후 기재". Fill these in with the physician, then set
// CONTENT_REVIEW.draft to false - that removes the 샘플 초안 badges and turns on
// reviewedBy/lastReviewed in the page schema.

export const CONTENT_REVIEW = {
  /** True while the sample copy has not been read and approved by the physician. */
  draft: false as boolean,
  /** Date the physician last reviewed the page copy (ISO). Update on each review. */
  reviewedAt: "2026-12-16",
  /**
   * Date the physician read and approved the ENGLISH translations (ISO), or null.
   * While null, English pages say they are translations of the Korean pages and
   * never claim physician review - the Korean sign-off above does not cover them.
   */
  englishReviewedAt: null as string | null,
} as const;

export const DOCTOR = {
  name: "송제영",
  /** Unconfirmed: directories list the name only, not the clinic title. */
  role: "원장",
  credential: "신경외과 전문의",
  /** From the physician's own profile (doc-profile.md). */
  education: [
    "연세대학교 공과대학 졸업",
    "M.S in Rensselaer Polytechnic Institute, NY",
    "인하대학교 의과대학 졸업",
  ] as string[] | null,
  career: [
    "서울아산병원 신경외과 전문의",
    "고대구로병원 임상강사",
    "구로성심병원 신경외과 과장",
    "최원호병원 신경외과 과장",
    "강서나누리병원 신경외과 과장",
    "파주인본병원 신경외과 과장",
  ] as string[] | null,
  societies: [
    "대한신경외과학회 정회원",
    "대한척추신경외과학회 정회원",
    "대한최소침습척추학회 정회원",
    "대한신경손상학회 정회원",
  ] as string[] | null,
  /** Publication titles only (no link), from the physician's Google Scholar list. */
  publications: [
    "Analysis of associating factors with C2-7 sagittal vertical axis after two-level anterior cervical fusion: comparison between plate augmentation and stand-alone cages",
    "Observation of TCP Vegas Congestion Avoidance Mechanism",
    "Ossified ligamentum flavum causing cervical myelopathy",
    "Preservation of Serviceable Hearing after Gamma Knife Radiosurgery for Vestibular Schwannoma",
    "Treatment and outcomes for gangliogliomas: a single-center review of 16 patients",
  ] as string[] | null,
  photo: null as string | null,
} as const;

export const DOCTOR_ID_PATH = "/doctor#physician";

/**
 * English rendering of DOCTOR. Names are transliterated (Revised Romanization),
 * with the original Korean kept, because the physician's preferred romanization
 * and the institutions' official English names have not been confirmed.
 */
export const DOCTOR_EN = {
  /** Romanization chosen by the clinic. */
  name: "Song Jye Y.",
  nameKo: DOCTOR.name,
  role: "Director",
  credential: "Specialist in Neurosurgery",
  education: [
    "Yonsei University, College of Engineering (graduate)",
    "M.S., Rensselaer Polytechnic Institute, NY",
    "Inha University, College of Medicine (graduate)",
  ],
  career: [
    "Neurosurgery Specialist, Asan Medical Center, Seoul (서울아산병원)",
    "Clinical Fellow, Korea University Guro Hospital (고대구로병원)",
    "Head of Neurosurgery, Guro Sungsim Hospital (구로성심병원)",
    "Head of Neurosurgery, Choi Won-ho Hospital (최원호병원)",
    "Head of Neurosurgery, Gangseo Nanuri Hospital (강서나누리병원)",
    "Head of Neurosurgery, Paju Inbon Hospital (파주인본병원)",
  ],
  societies: [
    "Regular member, Korean Neurosurgical Society",
    "Regular member, Korean Spinal Neurosurgery Society",
    "Regular member, Korean Society of Minimally Invasive Spine Surgery",
    "Regular member, Korean Neurotraumatology Society",
  ],
} as const;
