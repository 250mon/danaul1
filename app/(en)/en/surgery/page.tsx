import ClinicPageEn from "@/app/ui/ClinicPageEn";
import { SURGERY_EN } from "@/app/lib/en/surgery";
import { metadataEn } from "@/app/lib/metadata-en";

export const metadata = metadataEn("/surgery", SURGERY_EN.title, SURGERY_EN.description);

export default function Page() {
  return <ClinicPageEn content={SURGERY_EN} />;
}
