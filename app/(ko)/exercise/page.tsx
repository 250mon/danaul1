import type { Metadata } from "next";
import { alternatesFor } from "@/app/lib/i18n";
import Image from "next/image";
import { SEO } from "@/app/lib/seo";
import Link from "next/link";
import { DraftNotice } from "@/app/ui/DraftBadge";
import ReviewByline from "@/app/ui/ReviewByline";
import Header from "@/app/ui/Header";
import AnswerBlock from "@/app/ui/AnswerBlock";
import { JsonLd, pageJsonLd } from "@/app/lib/jsonld";
import { PAGES } from "@/app/lib/pages";
import { SITE_URL } from "@/app/lib/site";
import ExerciseClip from "@/app/ui/ExerciseClip";

export const metadata: Metadata = {
  title: "재활 운동 동영상 가이드",
  description:
    `${SEO.areaSpecialty} 다나을 의료진이 안내하는 재활 운동 영상. 허리디스크 맥켄지 신전 운동, 척추관협착증 앵그리캣, 무릎 SLR, 어깨 펜듈럼 운동을 따라 하실 수 있습니다.`,
  alternates: alternatesFor("/exercise", "ko"),
  openGraph: {
    title: `재활 운동 동영상 가이드${SEO.titleSuffix}`,
    description: `${SEO.areaSpecialty} 재활 운동 영상 가이드`,
    url: "/exercise",
  },
};

const CLIPS = {
  요추: [
    {
      title: "요추 디스크 - 맥켄지 신전 운동 1",
      src: "/clips/lumbar_mckenzie1.MP4",
      duration: "PT2.25S",
      purpose: "허리 근육의 긴장을 풀고 다음 단계의 신전 운동을 준비하는 자세입니다.",
      steps: [
        "바닥이나 단단한 침대에 엎드려 눕고, 두 팔은 몸 옆에 둡니다.",
        "고개를 한쪽으로 편하게 돌리고 이마나 볼을 바닥에 둡니다.",
        "허리와 엉덩이의 힘을 완전히 뺍니다.",
        "편안하게 숨을 쉬며 자세를 유지합니다.",
      ],
      caution: "엎드리는 자세에서 허리나 다리 통증이 심해지면 무리하지 말고 중단하세요.",
    },
    {
      title: "요추 디스크 - 맥켄지 신전 운동 2",
      src: "/clips/lumbar_mckenzie2.MP4",
      duration: "PT2.08S",
      purpose: "허리를 부드럽게 젖혀 디스크에 가해지는 압력을 줄이는 데 쓰이는 운동입니다.",
      steps: [
        "엎드린 자세에서 팔꿈치를 어깨 바로 아래에 둡니다.",
        "팔꿈치로 바닥을 밀며 상체를 받칩니다.",
        "골반은 바닥에 붙인 채 허리의 힘을 빼고 편안하게 버팁니다.",
        "숨을 고르게 쉬며 자세를 유지한 뒤 천천히 내려옵니다.",
      ],
      caution: "다리나 발로 뻗치는 저림이 심해지거나 통증이 허리 아래로 퍼지면 중단하세요.",
    },
    {
      title: "요추 디스크 - 맥켄지 신전 운동 3",
      src: "/clips/lumbar_mckenzie3.MP4",
      duration: "PT2.75S",
      purpose: "2단계보다 허리를 더 젖혀 신전 범위를 넓히는 운동입니다.",
      steps: [
        "엎드린 자세에서 두 손바닥을 가슴 옆 바닥에 짚습니다.",
        "골반은 바닥에 붙인 채 팔을 펴며 상체를 천천히 들어 올립니다.",
        "허리와 엉덩이의 힘은 뺀 상태로 잠시 유지합니다.",
        "천천히 팔을 굽혀 원래 자세로 내려옵니다.",
      ],
      caution: "허리를 억지로 끝까지 젖히지 말고 통증 없이 가능한 범위까지만 하세요. 다리 저림이 심해지면 중단하세요.",
    },
    {
      title: "요추 디스크 - 맥켄지 신전 운동 4",
      src: "/clips/lumbar_mckenzie4.MP4",
      duration: "PT2.25S",
      purpose: "엎드릴 수 없는 곳에서도 서서 할 수 있는, 허리를 젖히는 운동입니다.",
      steps: [
        "두 발을 어깨너비로 벌리고 바르게 섭니다.",
        "두 손으로 허리 뒤쪽을 받칩니다.",
        "무릎은 편 채로 상체를 뒤로 천천히 젖힙니다.",
        "잠시 유지한 뒤 천천히 바로 섭니다.",
      ],
      caution: "어지럽거나 다리 저림이 심해지면 중단하고, 균형이 불안하면 벽이나 의자 가까이에서 하세요.",
    },
    {
      title: "척추관협착증 - 앵그리캣 운동",
      src: "/clips/lumbar_stenosis_angry_cat.MP4",
      duration: "PT2.42S",
      purpose: "허리를 굽히는 방향으로 움직여 척추 주변을 부드럽게 풀어 주는 운동입니다.",
      steps: [
        "손은 어깨 아래, 무릎은 엉덩이 아래에 두고 네발기기 자세를 취합니다.",
        "숨을 내쉬며 배꼽을 보듯 등을 둥글게 말아 올립니다.",
        "숨을 들이쉬며 천천히 원래 자세로 돌아옵니다.",
        "움직임은 통증이 없는 범위에서 천천히 반복합니다.",
      ],
      caution: "손목이나 무릎이 아프면 담요나 쿠션을 받치세요. 다리 저림이 심해지면 중단하세요.",
    },
  ],
  무릎: [
    {
      title: "무릎 - SLR 운동",
      src: "/clips/knee_slr.MP4",
      duration: "PT1.58S",
      purpose: "무릎에 체중을 싣지 않고 허벅지 앞쪽 근육을 단련해 무릎을 지지하는 힘을 키우는 운동입니다.",
      steps: [
        "바닥에 누워 한쪽 무릎은 세우고, 운동할 다리는 곧게 폅니다.",
        "운동할 다리의 허벅지에 힘을 주어 무릎을 끝까지 곧게 유지합니다.",
        "무릎을 편 채로 다리를 세운 무릎 높이까지 천천히 들어 올립니다.",
        "잠시 멈춘 뒤 천천히 내립니다.",
      ],
      caution: "다리를 들 때 무릎이 굽혀지지 않게 하세요. 무릎 통증이 심해지거나 붓는다면 중단하세요.",
    },
  ],
  어깨: [
    {
      title: "어깨 - 펜듈럼 운동",
      src: "/clips/shoulder_pendulum.MP4",
      duration: "PT1.58S",
      purpose: "어깨 관절을 힘을 빼고 부드럽게 움직여 굳어 가는 어깨의 움직임을 유지하는 운동입니다.",
      steps: [
        "한 손으로 탁자나 의자 등받이를 짚고 상체를 앞으로 숙입니다.",
        "운동할 팔은 힘을 완전히 빼고 아래로 늘어뜨립니다.",
        "팔 힘이 아니라 몸을 살짝 흔들어 팔이 앞뒤로 움직이게 합니다.",
        "같은 방식으로 작은 원을 그리듯 움직이다가 반대 방향으로도 합니다.",
      ],
      caution: "어깨에 힘을 주어 팔을 돌리지 마세요. 어깨 통증이 심해지면 중단하세요.",
    },
  ],
};

// One VideoObject per clip, from the same CLIPS list that renders the page, so the
// markup cannot describe a video the page does not show.
// Posters are the middle frame of each clip, in public/clips/posters/<name>.jpg;
// `duration` (ISO 8601) is each file's length. Re-export both if a clip is replaced.
// uploadDate is the date the clip files were added to the repo (2026-10-27).
const posterOf = (src: string) => src.replace("/clips/", "/clips/posters/").replace(/\.mp4$/i, ".jpg");

const VIDEO_UPLOAD_DATE = "2026-10-27";

function videoJsonLd() {
  const pageUrl = `${SITE_URL}${PAGES.exercise.path}`;
  const clips = Object.values(CLIPS).flat();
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
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${pageUrl}#webpage` },
      publisher: { "@id": `${SITE_URL}/#clinic` },
    })),
  };
}

export default function ExercisePage() {
  return (
    <div className="min-h-screen relative flex flex-col items-center py-12 px-4">
      {/* Background with overlay */}
      <div className="fixed inset-0" aria-hidden="true">
        <Image
          src="/backgrounds/exercise_bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="fixed inset-0 bg-black/60" aria-hidden="true" />

      {/* Content */}
      <main id="main" className="relative z-10 w-full">
        <JsonLd data={pageJsonLd(PAGES.exercise, metadata.title as string)} />
        <JsonLd data={videoJsonLd()} />
        <Header />

        <h1 className="text-3xl font-bold text-white mb-4 drop-shadow-lg text-center">
          다나을 운동 동영상 가이드
        </h1>
        <p className="text-white/80 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
          진료 중 안내드리는 재활 운동을 영상으로 정리했습니다. 통증이 심해지면 중단하고
          내원해 주세요.
        </p>
        <DraftNotice>
          동작 설명은 샘플입니다. 각 영상의 실제 동작과 일치하는지 원장님 확인이 필요합니다. 운동 횟수와 빈도는 일부러 적지 않았으니 진료 시 안내받은 대로 하세요.
        </DraftNotice>
        <div className="flex gap-4 justify-center mb-8">
          <a href="#lumbar" className="px-4 py-2 rounded bg-white/20 text-white hover:bg-white/30 transition-all duration-300 hover:scale-105">요추</a>
          <a href="#knee" className="px-4 py-2 rounded bg-white/20 text-white hover:bg-white/30 transition-all duration-300 hover:scale-105">무릎</a>
          <a href="#shoulder" className="px-4 py-2 rounded bg-white/20 text-white hover:bg-white/30 transition-all duration-300 hover:scale-105">어깨</a>
        </div>

        {Object.entries(CLIPS).map(([section, clips]) => (
          <section
            key={section}
            id={
              section === "요추"
                ? "lumbar"
                : section === "무릎"
                ? "knee"
                : section === "어깨"
                ? "shoulder"
                : undefined
            }
            className="w-full max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-2xl font-semibold text-white mb-6 border-l-4 border-blue-400 pl-4">
              {section}
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {clips.map((clip, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 rounded-xl shadow-lg overflow-hidden flex flex-col items-center"
                >
                  <div className="w-full aspect-video bg-black">
                    <ExerciseClip
                      src={clip.src}
                      title={clip.title}
                      section={section}
                      poster={posterOf(clip.src)}
                    />
                  </div>
                  <div className="p-4 w-full text-white">
                    <h3 className="text-center text-base font-semibold mb-3">{clip.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed mb-3">{clip.purpose}</p>
                    <h4 className="text-sm font-bold mb-1">운동 방법</h4>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-white/90 leading-relaxed mb-3">
                      {clip.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="text-sm text-amber-200 leading-relaxed">
                      <span className="font-bold">주의: </span>
                      {clip.caution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="w-full max-w-3xl mx-auto mb-12 rounded-2xl overflow-hidden">
          <AnswerBlock
            id="exercise"
            tone="white"
            question="허리·무릎·어깨 재활 운동은 어떻게 따라 하면 되나요?"
            answer="광진구 다나을신경외과의원은 허리디스크·척추관협착증 운동 5개, 무릎 운동 1개, 어깨 운동 1개로 모두 7개의 재활 운동 영상을 안내합니다. 영상 아래 설명을 순서대로 따라 하되, 운동 횟수와 빈도는 진료 시 안내받은 대로 하시고 통증이 심해지면 바로 중단하세요."
            table={{
              title: "부위별 운동과 목적",
              caption: "다나을신경외과 재활 운동 영상의 부위별 운동과 목적",
              head: ["부위", "운동", "목적"],
              rows: [
                ["요추", "맥켄지 신전 운동 1~4", "허리 긴장을 풀고 허리를 젖혀 디스크에 가해지는 압력을 줄입니다"],
                ["요추", "앵그리캣 운동", "허리를 굽히는 방향으로 움직여 척추 주변을 부드럽게 풉니다"],
                ["무릎", "SLR 운동", "무릎에 체중을 싣지 않고 허벅지 앞쪽 근육을 단련합니다"],
                ["어깨", "펜듈럼 운동", "힘을 빼고 어깨를 부드럽게 움직여 굳어 가는 움직임을 유지합니다"],
              ],
            }}
            list={{
              title: "이런 경우에는 운동을 멈추고 내원하세요",
              items: [
                "허리나 다리 통증이 심해지거나 다리 저림이 심해질 때",
                "무릎 통증이 심해지거나 무릎이 붓는다면",
                "어깨 통증이 심해질 때",
              ],
            }}
            draftNote="운동 목적과 중단 기준은 위 영상 설명을 그대로 옮긴 것으로, 실제 영상 동작과 일치하는지 원장님 확인이 필요합니다."
          />
        </div>

        <ReviewByline className="text-center text-white/80 mb-6 [&_a]:text-white" />
        <p className="text-white/80 text-center max-w-2xl mx-auto leading-relaxed">
          증상과 치료가 궁금하시면{" "}
          <Link href="/spine" className="underline hover:text-white">척추 클리닉</Link>,{" "}
          <Link href="/joint" className="underline hover:text-white">관절 클리닉</Link> 안내를 함께 확인해 보세요.
        </p>
      </main>
    </div>
  );
}
