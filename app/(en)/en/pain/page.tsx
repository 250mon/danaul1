import ClinicPageEn from "@/app/ui/ClinicPageEn";
import { PAIN_EN } from "@/app/lib/en/pain";
import { metadataEn } from "@/app/lib/metadata-en";

export const metadata = metadataEn("/pain", PAIN_EN.title, PAIN_EN.description);

export default function Page() {
  return <ClinicPageEn content={PAIN_EN} />;
}
