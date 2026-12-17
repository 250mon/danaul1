import { PAGES } from "../pages";
import type { EnClinicPage } from "./clinic-types";

// English translation of app/(ko)/joint/page.tsx.
export const JOINT_EN: EnClinicPage = {
  page: PAGES.joint,
  title: "Joint Clinic · Knee and Shoulder Pain",
  description:
    "Joint care in Gwangjin-gu, Seoul. Knee osteoarthritis, rotator cuff disease and frozen shoulder, ankle sprain and wrist tendinitis, treated with ultrasound-guided injections and shock wave therapy.",
  heroImage: "/danaul/knee_bg.jpg",
  badge: "Danaul Joint Center",
  heading: "Joint Clinic",
  tagline: "In an age of 100-year lives, healthy joints promise an active later life.",
  intro: {
    before: "Before surgery, ",
    highlight: "conservative treatment",
    after: " comes first",
    text: "We pinpoint the cause of joint pain in the knee, shoulder, ankle, wrist and elsewhere, and focus on fundamental regenerative treatment such as ligament-strengthening injections and shock wave therapy.",
  },
  sections: [
    {
      id: "knee",
      title: "Knee Osteoarthritis",
      subtitle: "Knee Osteoarthritis",
      description:
        "A condition in which the cartilage that protects the knee joint wears away through aging, excess weight or overuse, so that bone rubs against bone and causes inflammation and pain.",
      points: [
        "Your knee aches when you go up or down stairs.",
        "Your knee swells or fills with fluid after a long walk.",
        "Your knee makes noise or hurts when you stand up from sitting.",
        "Your knee aches more when the weather is overcast.",
      ],
      image: "/danaul/joint/joint-stepping-down-knee-pain.webp",
      align: "left",
    },
    {
      id: "shoulder",
      title: "Shoulder Conditions (Rotator Cuff Disease and Frozen Shoulder)",
      subtitle: "Shoulder Impingement Syndrome",
      description:
        "Rotator cuff disease is a condition in which the tendons that move the shoulder are swollen and damaged. Frozen shoulder (adhesive capsulitis) is a condition in which the joint capsule stiffens and limits movement. The two have similar symptoms, so an accurate differential diagnosis is essential.",
      points: [
        "It is hard to lift your arm up or reach behind you (frozen shoulder).",
        "You have severe pain at a certain angle and your arm feels weak (rotator cuff disease).",
        "Shoulder pain is often worse at night and disturbs your sleep (night pain).",
        "Your shoulder is stiff, so putting on and taking off clothes is difficult.",
      ],
      image: "/danaul/joint/joint-shoulder-impingement.webp",
      align: "right",
    },
    {
      id: "ankle",
      title: "Ankle Sprain and Instability",
      subtitle: "Ankle Sprain & Instability",
      description:
        "Commonly described as a twisted ankle, this is an injury to the ankle ligaments. If it is not properly immobilized or treated early, the ligaments can loosen and progress to chronic ankle instability, in which you keep spraining your ankle.",
      points: [
        "The sprained area is swollen and bruised.",
        "Your ankle feels unstable and painful when you walk.",
        "Even a slightly uneven path makes your ankle feel as though it will give way.",
        "One spot is very tender when you press on the ankle.",
      ],
      image: "/danaul/joint/joint-ankle-sprain.webp",
      align: "left",
    },
    {
      id: "wrist",
      title: "Wrist Arthritis and Tendinitis",
      subtitle: "Wrist Arthritis & Tendinitis",
      description:
        "A condition in which overuse of the hand and wrist inflames the joint or the sheath that surrounds a tendon. Patient numbers have grown with the rise in smartphone and computer use.",
      points: [
        "It hurts when you bend or straighten your wrist or grip something.",
        "The thumb side of your wrist is swollen and painful to press (de Quervain's).",
        "You may feel a lump on your wrist (ganglion cyst).",
        "Your finger clicks and is hard to straighten (trigger finger).",
      ],
      image: "/danaul/joint/joint-wrist-pain.webp",
      align: "right",
    },
  ],
  answer: {
    id: "joint",
    question: "What treatment can I get for joint pain before considering surgery?",
    answer:
      "For joint pain such as knee osteoarthritis, shoulder conditions, ankle sprain and wrist tendinitis, conservative treatment comes before surgery. Danaul Neurosurgery Clinic in Gwangjin-gu treats the cause of the pain with ultrasound-guided injections, ligament-strengthening injections and extracorporeal shock wave therapy.",
    table: {
      title: "Typical symptoms by joint",
      caption: "Typical symptoms by joint at the Danaul Neurosurgery Clinic joint clinic",
      head: ["Joint", "Typical symptoms"],
      rows: [
        ["Knee", "Aches on stairs and swells after a long walk"],
        ["Shoulder", "Hard to lift your arm, and pain is worse at night"],
        ["Ankle", "The sprained area swells and bruises, and the ankle feels unstable when walking"],
        ["Wrist", "Hurts when bending the wrist or gripping something"],
      ],
    },
    list: {
      title: "Come in soon if",
      items: [
        "The injured joint is badly swollen and you can hardly put weight on it",
        "You cannot lift your arm, or night pain keeps disturbing your sleep",
        "The pain does not go away with rest, or you keep injuring the same place",
      ],
    },
  },
  faq: [
    {
      q: "How are frozen shoulder and rotator cuff disease different?",
      a: "Frozen shoulder (adhesive capsulitis) is a condition in which the joint capsule stiffens and limits shoulder movement. Rotator cuff disease is a condition in which the tendons that move the shoulder are swollen and damaged. If it is hard to lift your arm up or reach behind you, frozen shoulder is suspected; if you have severe pain at a certain angle and your arm feels weak, rotator cuff disease is suspected. The symptoms are similar, so an accurate differential diagnosis is needed.",
    },
    {
      q: "Is it all right to leave a sprained ankle alone?",
      a: "An ankle sprain is an injury to the ligaments. If it is not properly immobilized or treated early, the ligaments can loosen and progress to chronic ankle instability, in which you keep spraining your ankle. If the sprained area is swollen and bruised, or your ankle feels unstable when you walk, see a doctor.",
    },
    {
      q: "What treatments are there for knee arthritis besides surgery?",
      a: "Danaul Neurosurgery Clinic uses conservative treatment before surgery and offers ultrasound-guided injections, ligament-strengthening injections and extracorporeal shock wave therapy. Which treatment suits you is decided after an examination, according to your condition.",
    },
  ],
  cta: {
    heading: "Joint pain left alone becomes a bigger problem",
    text: "We will protect your joint health with more than 10 years of know-how. Get an accurate diagnosis at Danaul Neurosurgery Clinic.",
    button: "Book an appointment",
    extra: {
      lead: "Rehab exercises you can do at home:",
      links: [
        { label: "Knee SLR exercise video", href: "/exercise#knee" },
        { label: "Shoulder pendulum exercise video", href: "/exercise#shoulder" },
      ],
    },
  },
};
