import ClinicPageEn from "@/app/ui/ClinicPageEn";
import { OBESITY_EN } from "@/app/lib/en/obesity";
import { metadataEn } from "@/app/lib/metadata-en";

export const metadata = metadataEn("/obesity", OBESITY_EN.title, OBESITY_EN.description);

export default function Page() {
  return <ClinicPageEn content={OBESITY_EN} />;
}
