import { CLINIC_INFO } from "@/app/lib/clinic-info";
import { SITE_URL } from "@/app/lib/site";
import { PAGES } from "@/app/lib/pages";
import { enPath } from "@/app/lib/i18n";
import { conditionPath, publishedConditions } from "@/app/lib/conditions";

export const dynamic = "force-static";

// Plain-text site summary for LLM tools. Built from CLINIC_INFO and PAGES so it
// cannot drift from the site; add condition lists here only when a page shows them.
export function GET() {
  const { name, nameEn, phone, address, transit, hours, specialty, areas } = CLINIC_INFO;
  const page = ({ path, name }: { path: string; name: string }, note = "") =>
    `- [${name}](${SITE_URL}${path})${note}`;

  const body = [
    `# ${name} (${nameEn})`,
    `> ${areas.districts.join("·")} ${specialty.label}. ${address.full}, ${transit.subway}. 예약 ${phone}.`,
    "",
    "## 진료 안내",
    page(PAGES.doctor),
    page(PAGES.spine),
    page(PAGES.joint),
    page(PAGES.pain),
    page(PAGES.surgery),
    page(PAGES.obesity),
    page(PAGES.exercise),
    page(PAGES.contact, `: 평일 ${hours.weekday}, 화요일 야간진료 ${hours.tuesday_evening}, 토요일 ${hours.saturday}, 일요일·공휴일 ${hours.closed}`),
    "",
    "## English (international patients)",
    ...Object.values(PAGES).map(({ path, nameEn }) => `- [${nameEn}](${SITE_URL}${enPath(path)})`),
    "",
    ...(publishedConditions().length
      ? [
          "## 질환 안내",
          ...publishedConditions().map((c) => page({ path: conditionPath(c.slug), name: c.name })),
          "",
        ]
      : []),
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
