import { PAGES } from "../pages";
import type { EnClinicPage } from "./clinic-types";

// English translation of app/(ko)/obesity/page.tsx. The Korean page shows three
// feature blocks instead of symptom sections; they map onto `sections` with
// `points` as bullet lists.
export const OBESITY_EN: EnClinicPage = {
  page: PAGES.obesity,
  title: "Obesity Clinic · Weight Management Program",
  description:
    "Medical weight management in Gwangjin-gu, Seoul. A personal weight-loss goal set around your body type and lifestyle, with medically supervised care that aims to avoid the yo-yo effect.",
  heroImage: "/danaul/jogging_bg.jpg",
  badge: "Danaul Obesity Clinic",
  heading: "Obesity Clinic",
  tagline: "A healthy diet, together with your medical team rather than alone.",
  intro: {
    before: "Obesity is not a matter of willpower. It is a ",
    highlight: "disease that needs treatment",
    text: "Crash dieting by starving brings the yo-yo effect and harms your health. With systematic testing and medical management, we help you lose weight in a healthy, sustainable way.",
  },
  sections: [
    {
      id: "program",
      title: "A Systematic Weight Management Program",
      subtitle: "Total Care System",
      description:
        "We analyze your body type, constitution and lifestyle in detail, set a weight-loss goal tailored to you, and check your progress regularly.",
      pointsTitle: "What the program includes",
      points: [
        "Identifying the cause of your obesity",
        "A one-on-one personalized goal and regular monitoring",
        "Safe and effective step-by-step weight loss",
      ],
      image: "/danaul/obesity/obesity-inbody.webp",
      imageAlt: "Weight management program consultation",
      align: "left",
    },
    {
      id: "glp1",
      title: "Wegovy / Mounjaro Prescriptions",
      subtitle: "GLP-1 Agonist",
      description:
        "We prescribe the latest obesity medications (GLP-1 analogs), whose effect has been proven worldwide. They act on the appetite center of the brain to reduce appetite naturally and keep you feeling full longer.",
      pointsTitle: "Expected effects and features",
      points: [
        "A strong weight-loss effect",
        "Lower risk of cardiovascular disease",
        "Blood sugar control and improved metabolism",
        "Prescription by a specialist, with management of side effects",
      ],
      image: "/danaul/obesity/obesity-wegovy-mounjaro.webp",
      imageAlt: "Consultation about prescription obesity injections",
      align: "right",
    },
    {
      id: "diary",
      title: "Food Diary and Lifestyle Correction",
      subtitle: "Food Diary & Counseling",
      description:
        "“Just writing down what you eat can help you lose weight.” Together with your medical team we review your food diary, find hidden calories and correct nutritional imbalances. The aim is not simply to eat less, but to build healthy eating habits you can keep for life.",
      pointsTitle: "How we do it",
      points: [
        "Food diary analysis: you record the type, amount and time of what you eat, and we analyze your eating patterns.",
        "Nutrition counseling: we correct nutrition problems such as too many carbohydrates or too little protein, and suggest alternative meals.",
      ],
      image: "/danaul/obesity/obesity-daily-food-journal.webp",
      imageAlt: "Correcting lifestyle habits by keeping a food record",
      align: "left",
    },
  ],
  answer: {
    id: "obesity",
    question: "How does obesity treatment work?",
    answer:
      "Obesity treatment at Danaul Neurosurgery Clinic in Gwangjin-gu starts by analyzing your body type, constitution and lifestyle and setting an individual weight-loss goal. When needed, a specialist prescribes Wegovy or Mounjaro (GLP-1 analogs), and we combine this with food diary analysis and nutrition counseling.",
    table: {
      title: "How the obesity clinic proceeds",
      caption: "How the Danaul Neurosurgery Clinic obesity clinic proceeds",
      head: ["Step", "What happens"],
      rows: [
        ["Finding the cause", "We analyze body type, constitution and lifestyle to identify the cause of obesity"],
        ["Setting a goal", "A one-on-one weight-loss goal matched to your body type, constitution and lifestyle"],
        ["Medication", "When needed, a specialist's prescription and management of side effects"],
        ["Eating habits", "Food diary analysis and nutrition counseling"],
      ],
    },
  },
  faq: [
    {
      q: "Can anyone get a Wegovy or Mounjaro prescription?",
      a: "Wegovy and Mounjaro (GLP-1 analogs) are prescribed by a specialist when needed, and side effects are managed as well. Whether you qualify for a prescription is decided by the specialist after an examination, so please start with a consultation.",
    },
    {
      q: "How is the weight-loss goal set?",
      a: "We analyze your body type, constitution and lifestyle to set a one-on-one weight-loss goal, and then check it regularly. We explain the goal and how it will proceed at your visit.",
    },
    {
      q: "Why keep a food diary?",
      a: "Recording the type, amount and time of what you eat lets you and your medical team find your eating patterns and hidden calories. Based on this we correct nutrition problems such as too many carbohydrates or too little protein, and suggest alternative meals.",
    },
  ],
  cta: {
    heading: "The start of a new life",
    text: "Danaul Obesity Clinic supports your healthy, beautiful change. Start your consultation today.",
    button: "Book a consultation",
  },
};
