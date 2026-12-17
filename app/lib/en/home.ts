import { PAGES } from "../pages";
import { SEO_EN } from "../seo";
import { CLINIC_INFO_EN } from "../clinic-info";

// English translation of `sections` in app/lib/data.ts (the Korean home page).
export const HOME_HERO_EN = {
  bg: "/danaul/hero_bg.jpg",
  subtitle: SEO_EN.areaSpecialty,
  title: CLINIC_INFO_EN.name,
  description: "Spine · Joint · Pain · Surgery · Obesity",
};

export const HOME_SECTIONS_EN = [
  {
    id: "spine",
    bg: "/danaul/spine_bg.jpg",
    subtitle: "Years of spine surgery and non-surgical treatment",
    title: PAGES.spine.nameEn,
    description: `Our spine specialist, with more than 10 years of experience in surgery and procedures for spinal stenosis, cervical disc and lumbar disc conditions, sees and treats you personally.
We follow a non-surgical-first principle, using nerve blocks, physical therapy, shock wave therapy and more.
We look for the root cause of the condition and provide lifestyle correction and exercise therapy tailored to each patient.`,
    link: PAGES.spine.path,
  },
  {
    id: "joint",
    bg: "/danaul/knee_bg.jpg",
    subtitle: "Patient-tailored joint treatment, centered on non-surgical care",
    title: PAGES.joint.nameEn,
    description: `We first identify exactly what is behind pain in the knee, shoulder, wrist, ankle and other joints.
We aim for evidence-based medical treatment and provide effective non-surgical care with up-to-date equipment.
We offer non-surgical treatments such as ultrasound-guided injections and extracorporeal shock wave therapy.`,
    link: PAGES.joint.path,
  },
  {
    id: "pain",
    bg: "/danaul/pain_bg.jpg",
    subtitle: "Not just imaging: clinical experience is the key to diagnosis",
    title: PAGES.pain.nameEn,
    description: `A neurosurgery specialist personally treats nerve-related pain conditions such as headache, neck and back pain, and shingles-related nerve pain.
When pain lasts, it can develop from simple inflammation into a problem of the nerves and brain, so an accurate differential diagnosis and early intervention are important.`,
    link: PAGES.pain.path,
  },
  {
    id: "surgery",
    bg: "/danaul/suture.jpg",
    subtitle: "Falls, collisions, traffic accidents: every moment of injury",
    title: "Surgery / Wound Infection Clinic",
    description: `We accurately diagnose and promptly treat injuries from falls, collisions, sports and traffic accidents.
We diagnose fractures, internal bleeding and tissue tears in real time with imaging equipment such as ultrasound and X-ray.
After an injury or wound infection, we provide surgical treatment and wound care that help the wound heal quickly and without scarring.
We also treat minor surgical conditions such as ingrown toenails and sebaceous (epidermoid) cysts.`,
    link: PAGES.surgery.path,
  },
  {
    id: "obesity",
    bg: "/danaul/jogging_bg.jpg",
    subtitle: "Losing weight is not a choice. It is the start of treating a disease.",
    title: PAGES.obesity.nameEn,
    description: `Being overweight or obese is not simply a matter of body shape.
It is the starting point of metabolic syndrome, which leads to back pain, joint disease, diabetes, high blood pressure and sleep apnea.
Excess weight is a major cause of spine and joint pain, and weight-loss treatment alone has been shown to improve pain.`,
    link: PAGES.obesity.path,
  },
];
