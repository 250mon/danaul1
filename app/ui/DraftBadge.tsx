import { CONTENT_REVIEW } from "@/app/lib/doctor";

/** Inline marker for sample copy. Renders nothing once CONTENT_REVIEW.draft is false. */
export function DraftBadge({ children = "샘플 초안" }: { children?: string }) {
  if (!CONTENT_REVIEW.draft) return null;
  return (
    <span className="inline-block rounded-full bg-amber-100 text-amber-800 text-xs font-bold px-2 py-0.5 align-middle">
      {children}
    </span>
  );
}

/** Banner for a block of sample copy; says what the physician still has to confirm. */
export function DraftNotice({ children }: { children: React.ReactNode }) {
  if (!CONTENT_REVIEW.draft) return null;
  return (
    <p role="note" className="max-w-3xl mx-auto mb-8 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm leading-relaxed px-4 py-3">
      <DraftBadge /> {children}
    </p>
  );
}
