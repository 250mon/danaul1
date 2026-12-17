import Link from "next/link";
import { CONTENT_REVIEW, DOCTOR_EN } from "@/app/lib/doctor";

/**
 * Honest provenance line for English pages. The Korean pages were signed off by
 * the physician; the English text was not, until CONTENT_REVIEW.englishReviewedAt
 * is set - so until then the page says it is a translation and nothing more.
 */
export default function TranslationNote({ modified, className = "" }: { modified: string; className?: string }) {
  const reviewed = CONTENT_REVIEW.englishReviewedAt;
  return (
    <p className={`text-sm text-slate-500 ${className}`}>
      {reviewed ? (
        <>
          Reviewed by{" "}
          <Link href="/en/doctor" className="font-semibold text-slate-700 underline">
            Dr. {DOCTOR_EN.name} ({DOCTOR_EN.credential})
          </Link>{" "}
          on <time dateTime={reviewed}>{reviewed}</time>.{" "}
        </>
      ) : (
        <>English translation of our Korean-language page. If the two differ, the Korean page applies. </>
      )}
      Last updated <time dateTime={modified}>{modified}</time>.
    </p>
  );
}
