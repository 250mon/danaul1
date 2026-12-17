import Image from "next/image";
import Link from "next/link";
import Header from "@/app/ui/Header";
import AnswerBlock from "@/app/ui/AnswerBlock";
import TranslationNote from "@/app/ui/TranslationNote";
import ExerciseClip from "@/app/ui/ExerciseClip";
import { JsonLd, pageJsonLd } from "@/app/lib/jsonld";
import { PAGES } from "@/app/lib/pages";
import { SITE_URL } from "@/app/lib/site";
import { SEO_EN } from "@/app/lib/seo";
import { enPath, localePath } from "@/app/lib/i18n";
import { metadataEn } from "@/app/lib/metadata-en";
import { EXERCISE_ANSWER_EN, EXERCISE_SECTIONS_EN } from "@/app/lib/en/exercise";

const TITLE = "Rehabilitation Exercise Video Guide";

export const metadata = metadataEn(
  "/exercise",
  TITLE,
  `Rehab exercise videos from the Danaul medical team (${SEO_EN.areaSpecialty}): McKenzie extension exercises for lumbar disc, angry cat for spinal stenosis, knee SLR and shoulder pendulum exercises.`,
);

// Posters are the middle frame of each clip, in public/clips/posters/<name>.jpg.
const posterOf = (src: string) => src.replace("/clips/", "/clips/posters/").replace(/\.mp4$/i, ".jpg");
const VIDEO_UPLOAD_DATE = "2026-10-27";

function videoJsonLd() {
  const pageUrl = `${SITE_URL}${enPath(PAGES.exercise.path)}`;
  const clips = EXERCISE_SECTIONS_EN.flatMap((s) => s.clips);
  return {
    "@context": "https://schema.org",
    "@graph": clips.map((clip) => ({
      "@type": "VideoObject",
      "@id": `${pageUrl}#video-${clip.src.split("/").pop()?.replace(/\.mp4$/i, "")}`,
      name: clip.title,
      description: clip.purpose,
      contentUrl: `${SITE_URL}${clip.src}`,
      thumbnailUrl: `${SITE_URL}${posterOf(clip.src)}`,
      duration: clip.duration,
      uploadDate: VIDEO_UPLOAD_DATE,
      inLanguage: "en",
      isPartOf: { "@id": `${pageUrl}#webpage` },
      publisher: { "@id": `${SITE_URL}/#clinic` },
    })),
  };
}

export default function ExercisePageEn() {
  return (
    <div className="min-h-screen relative flex flex-col items-center py-12 px-4">
      <div className="fixed inset-0" aria-hidden="true">
        <Image src="/backgrounds/exercise_bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="fixed inset-0 bg-black/60" aria-hidden="true" />

      <main id="main" className="relative z-10 w-full">
        <JsonLd data={pageJsonLd(PAGES.exercise, TITLE, "en")} />
        <JsonLd data={videoJsonLd()} />
        <Header />

        <h1 className="text-3xl font-bold text-white mb-4 drop-shadow-lg text-center">Danaul Exercise Video Guide</h1>
        <p className="text-white/80 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
          These are the rehab exercises we introduce during visits, collected as videos. If the pain gets worse,
          stop and come in to see us.
        </p>

        <div className="flex gap-4 justify-center mb-8">
          {EXERCISE_SECTIONS_EN.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="px-4 py-2 rounded bg-white/20 text-white hover:bg-white/30 transition-all duration-300 hover:scale-105"
            >
              {section.title.replace(" (Lumbar)", "")}
            </a>
          ))}
        </div>

        {EXERCISE_SECTIONS_EN.map((section) => (
          <section key={section.id} id={section.id} className="w-full max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl font-semibold text-white mb-6 border-l-4 border-blue-400 pl-4">{section.title}</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {section.clips.map((clip) => (
                <div key={clip.src} className="bg-white/10 rounded-xl shadow-lg overflow-hidden flex flex-col items-center">
                  <div className="w-full aspect-video bg-black">
                    <ExerciseClip src={clip.src} title={clip.title} section={section.id} poster={posterOf(clip.src)} />
                  </div>
                  <div className="p-4 w-full text-white">
                    <h3 className="text-center text-base font-semibold mb-3">{clip.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed mb-3">{clip.purpose}</p>
                    <h4 className="text-sm font-bold mb-1">How to do it</h4>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-white/90 leading-relaxed mb-3">
                      {clip.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="text-sm text-amber-200 leading-relaxed">
                      <span className="font-bold">Caution: </span>
                      {clip.caution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="w-full max-w-3xl mx-auto mb-12 rounded-2xl overflow-hidden">
          <AnswerBlock {...EXERCISE_ANSWER_EN} tone="white" />
        </div>

        <TranslationNote modified={PAGES.exercise.modified} className="text-center text-white/80 mb-6 [&_a]:text-white" />
        <p className="text-white/80 text-center max-w-2xl mx-auto leading-relaxed">
          To learn about symptoms and treatment, see the{" "}
          <Link href={localePath("en", "/spine")} className="underline hover:text-white">Spine Clinic</Link> and{" "}
          <Link href={localePath("en", "/joint")} className="underline hover:text-white">Joint Clinic</Link> pages as well.
        </p>
      </main>
    </div>
  );
}
