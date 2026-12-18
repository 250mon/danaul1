import { PAGES } from "../pages";
import type { EnClinicPage } from "./clinic-types";

// English translation of app/(ko)/surgery/page.tsx.
export const SURGERY_EN: EnClinicPage = {
  page: PAGES.surgery,
  title: "Surgery Clinic · Wound Care and Fractures",
  description:
    "Surgical care in Gwangjin-gu, Seoul. Laceration repair, contusions and fractures, ingrown toenails, sebaceous (epidermoid) cyst removal and wound infection, diagnosed with X-ray and ultrasound and treated to minimize scarring.",
  heroImage: "/danaul/suture.jpg",
  badge: "Danaul Surgery Clinic",
  heading: "Surgery Clinic",
  tagline: "After a sudden accident, quick and accurate care reduces scarring.",
  intro: {
    before: "A trusted ",
    highlight: "surgical doctor",
    after: " close to home",
    text: "From scrapes to fractures, the first treatment decides the outcome. Danaul Neurosurgery Clinic's experienced physicians provide careful treatment that keeps scarring to a minimum.",
  },
  sections: [
    {
      id: "laceration",
      title: "Laceration (Cut Wound)",
      subtitle: "Laceration",
      description:
        "A wound in which the skin is torn and bleeds. Prompt cleaning and suturing (stitches) may be needed to prevent infection and minimize scarring. We do our best to manage scarring, including the use of fine suture material.",
      points: [
        "Bleeding does not stop or is heavy.",
        "The wound is deep and the tissue underneath (fat, muscle) can be seen.",
        "The wound is gaping open.",
        "A foreign object (glass, a thorn and so on) is stuck in it and will not come out.",
      ],
      image: "/danaul/trauma/trauma-laceration.jpg",
      align: "left",
    },
    {
      id: "fracture",
      title: "Contusion and Fracture",
      subtitle: "Contusion & Fracture",
      description:
        "A bruise (contusion) from a fall or a blow and a fracture, in which the continuity of the bone is lost, can look alike at first. Imaging such as X-ray is needed to check accurately whether the bone is injured.",
      points: [
        "The injured area is badly swollen and bruised.",
        "Pressing on a specific spot causes a stabbing pain (a fracture is suspected).",
        "It is hard to move the injured limb or put force on it.",
        "The shape of the limb looks deformed.",
      ],
      image: "/danaul/trauma/trauma-finger-fracture.webp",
      align: "right",
    },
    {
      id: "ingrowing",
      title: "Ingrown Toenail",
      subtitle: "Ingrowing Toe Nail",
      description:
        "A condition in which the nail digs into the flesh and causes pain and inflammation. Left alone, it can cause pain severe enough to make walking hard, along with secondary infection. It can be resolved with partial nail removal or corrective treatment. We treat ingrown toenails with a simple resection procedure that takes only about 10 to 15 minutes, lets you return to normal activity immediately, causes little or no pain, and has a very low recurrence rate.",
      points: [
        "The area around your big toe is red, swollen and painful.",
        "The pain gets worse when you wear shoes or walk.",
        "Pus may come out when the inflammation is severe.",
        "Granulation tissue (a bump of raised flesh) forms around the nail.",
      ],
      image: "/danaul/trauma/trauma-ingrowing-toenail.webp",
      align: "left",
    },
    {
      id: "cyst",
      title: "Sebaceous Cyst (Epidermoid Cyst)",
      subtitle: "Sebaceous Cyst",
      description:
        "A lump in which a sac forms under the skin and fills with keratin and sebum. If it is small and causes no symptoms it can be watched, but if it grows or becomes inflamed it needs treatment. It comes back if part of the cyst wall is left, so complete removal is important.",
      points: [
        "You can feel a round, soft lump under the skin.",
        "A small dark pore-like opening is visible at the center of the lump.",
        "Squeezing releases a white, foul-smelling material.",
        "If it is red, swollen and painful, it has become inflamed.",
      ],
      align: "right",
    },
    {
      id: "infection",
      title: "Wound Infection",
      subtitle: "Wound Infection",
      description:
        "A condition in which bacteria enter a wound and cause inflammation. If proper disinfection, antibiotic treatment and, when needed, drainage (releasing the pus) are delayed, it can progress to cellulitis or sepsis, so care is needed.",
      points: [
        "The wound turns red and feels hot.",
        "Swelling gradually increases and the pain gets worse.",
        "Yellow pus or fluid comes out.",
        "A fever or chills over the whole body may come with it.",
      ],
      image: "/danaul/trauma/trauma-infectious-wound.webp",
      align: "left",
    },
  ],
  answer: {
    id: "surgery",
    question: "Which wounds and surgical conditions do you treat?",
    answer:
      "Danaul Neurosurgery Clinic in Gwangjin-gu treats lacerations, contusions and fractures, ingrown toenails, sebaceous (epidermoid) cysts and wound infections. If a fracture is suspected we check with X-ray and ultrasound; wounds are treated with cleaning and suturing, and infections with disinfection and drainage.",
    table: {
      title: "Care by situation",
      caption: "Care by situation at the Danaul Neurosurgery Clinic surgery clinic",
      head: ["Situation", "Care"],
      rows: [
        ["Torn skin (laceration)", "Cleaning, then suturing if needed"],
        ["Suspected bruise or fracture", "Imaging such as X-ray to check the bone"],
        ["Ingrown toenail", "Partial nail removal or corrective treatment"],
        ["Sebaceous cyst", "Watched if small and symptom-free; treated if it grows or is inflamed"],
        ["Wound infection", "Disinfection and antibiotics, with drainage if needed"],
      ],
    },
    list: {
      title: "Come in right away if",
      items: [
        "Bleeding from a wound does not stop, or the tissue underneath can be seen",
        "The injured area looks deformed or is hard to move",
        "A wound is red and swollen, oozes pus, and you have a fever or chills",
      ],
    },
  },
  faq: [
    {
      q: "How long does ingrown toenail treatment take, and can I return to normal activity right away?",
      a: "We treat ingrown toenails with a simple resection procedure. It takes only about 10 to 15 minutes, and you can return to normal activity immediately afterwards. There is little or no pain, and the recurrence rate is very low.",
    },
    {
      q: "How can I tell whether an injury is a simple bruise or a fracture?",
      a: "A bruise and a fracture can look alike at first, so it is hard to tell them apart from the outside. If pressing on the injured spot causes a stabbing pain, the shape looks deformed or it is hard to put force on it, a fracture is suspected, and we check the bone with imaging such as X-ray.",
    },
    {
      q: "Does a sebaceous (epidermoid) cyst always have to be removed?",
      a: "If it is small and causes no symptoms it can be watched, but if it grows or becomes red, swollen and painful from inflammation, it needs treatment. The cyst comes back if any of its wall is left, so removing it completely matters.",
    },
    {
      q: "What should I do if a wound oozes pus and I have a fever?",
      a: "If a wound turns red, swelling and pain get worse, pus or fluid comes out, or you have a fever or chills, it may be a wound infection. If disinfection, antibiotic treatment and, when needed, drainage are delayed, it can progress to cellulitis or sepsis, so come in right away.",
    },
  ],
  cta: {
    heading: "Sudden pain and wounds",
    text: "Don't panic. Come to Danaul Neurosurgery Clinic. We will treat you with care, as we would treat our own family.",
    button: "Book an appointment",
  },
};
