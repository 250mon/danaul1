"use client";

import { useEffect } from "react";
import { CLINIC_INFO_EN } from "@/app/lib/clinic-info";
import { trackEvent } from "@/app/lib/analytics";

export default function ErrorEn({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Something went wrong</h1>
        <p className="text-slate-600 leading-relaxed mb-8">
          Please try again in a moment. If the problem continues, call us at{" "}
          <a
            href={`tel:${CLINIC_INFO_EN.phoneInternational}`}
            onClick={() => trackEvent("tel_click", { location: "error_page_en" })}
            className="text-primary font-bold hover:underline"
          >
            {CLINIC_INFO_EN.phoneInternational}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={reset}
          className="px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-md hover:bg-blue-800 transition-colors"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
