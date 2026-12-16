import Link from "next/link";
import { CONTENT_REVIEW, DOCTOR } from "@/app/lib/doctor";
import { DraftBadge } from "./DraftBadge";

export default function ReviewByline({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-slate-500 ${className}`}>
      감수:{" "}
      <Link href="/doctor" className="font-semibold text-slate-700 underline">
        {DOCTOR.name} {DOCTOR.role} ({DOCTOR.credential})
      </Link>{" "}
      · 최종 업데이트{" "}
      <time dateTime={CONTENT_REVIEW.reviewedAt}>{CONTENT_REVIEW.reviewedAt.replace(/-/g, ".")}</time>{" "}
      <DraftBadge />
    </p>
  );
}
