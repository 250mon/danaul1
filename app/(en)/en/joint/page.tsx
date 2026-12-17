import ClinicPageEn from "@/app/ui/ClinicPageEn";
import { JOINT_EN } from "@/app/lib/en/joint";
import { metadataEn } from "@/app/lib/metadata-en";

export const metadata = metadataEn("/joint", JOINT_EN.title, JOINT_EN.description);

export default function Page() {
  return <ClinicPageEn content={JOINT_EN} />;
}
