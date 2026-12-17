import ClinicPageEn from "@/app/ui/ClinicPageEn";
import { SPINE_EN } from "@/app/lib/en/spine";
import { metadataEn } from "@/app/lib/metadata-en";

export const metadata = metadataEn("/spine", SPINE_EN.title, SPINE_EN.description);

export default function Page() {
  return <ClinicPageEn content={SPINE_EN} />;
}
