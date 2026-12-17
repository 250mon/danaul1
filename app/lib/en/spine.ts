import { PAGES } from "../pages";
import type { EnClinicPage } from "./clinic-types";

// English translation of app/(ko)/spine/page.tsx and spine/LumbarAnswer.tsx.
export const SPINE_EN: EnClinicPage = {
  page: PAGES.spine,
  title: "Spine Clinic · Neck and Lower-Back Disc",
  description:
    "Spine care in Gwangjin-gu, Seoul. Cervical and lumbar disc herniation, spinal stenosis and chronic low back pain, treated with non-surgical options first, such as nerve blocks and shock wave therapy.",
  heroImage: "/danaul/spine_bg.jpg",
  badge: "Danaul Spine Center",
  heading: "Spine Clinic",
  tagline: "We treat the cause, and help you get back to a life without pain.",
  intro: {
    before: "Danaul Spine Clinic puts ",
    highlight: "non-surgical treatment",
    after: " first",
    text: "Our physicians, with more than 10 years of clinical experience, start from an accurate diagnosis and provide one-on-one, tailored non-surgical care, without unnecessary surgery.",
  },
  sections: [
    {
      id: "cervical",
      title: "Neck Disc (Cervical Disc Herniation)",
      subtitle: "Cervical Disc Herniation",
      description:
        "A condition in which a disc between the cervical vertebrae herniates or ruptures and irritates or compresses a cervical nerve, causing pain and neurological symptoms in the neck, shoulder, back and arm.",
      points: [
        "Your neck is stiff and the pain does not go away.",
        "Numbness and pain spread to the shoulder, back, arm and hand.",
        "Your hand feels weak or less sensitive.",
        "Headache or dizziness may come with it.",
      ],
      image: "/danaul/spine/doctor-consultation-painful-neck.jpg",
      align: "left",
    },
    {
      id: "lumbar",
      title: "Lower-Back Disc (Lumbar Disc Herniation)",
      subtitle: "Lumbar Disc Herniation",
      description:
        "A condition in which a disc between the vertebrae is damaged and its inner nucleus herniates, pressing on the spinal nerves. The main symptoms are low back pain and numbness in the legs.",
      points: [
        "Your lower back aches or hurts.",
        "Pulling pain and numbness run through the buttock, leg and foot.",
        "Pain gets worse when you cough or sneeze.",
        "The pain may ease when you lie down or find a comfortable position.",
      ],
      image: "/danaul/spine/spine-dead-lifting.webp",
      align: "right",
    },
    {
      id: "stenosis",
      title: "Spinal Stenosis",
      subtitle: "Spinal Stenosis",
      description:
        "A condition in which the spinal canal, the passage the spinal nerves run through, narrows and compresses the nerves. It mainly results from age-related degeneration and is characterized by intense leg pain when walking.",
      points: [
        "Your legs become numb and painful when you walk, and you have to rest (intermittent claudication).",
        "Straightening your back hurts, and bending forward feels better.",
        "Your calves hurt a lot at night.",
        "Unlike with a lumbar disc herniation, lifting your leg while lying down is easy.",
      ],
      image: "/danaul/spine/spine-stenosis.webp",
      align: "left",
    },
    {
      id: "lbp",
      title: "Low Back Pain / Chronic Low Back Pain",
      subtitle: "Chronic Lower Back Pain",
      description:
        "A condition of persistent back pain caused by poor posture, overuse, stress and similar factors. If it is not managed early, it can develop into a disc problem or spinal stenosis.",
      points: [
        "Your back is stiff and sore when you get up in the morning.",
        "Pain gets worse after sitting or standing for a long time.",
        "Certain movements of your back are painful.",
        "The pain does not go away completely even when you rest.",
      ],
      image: "/danaul/spine/back-pain-during-sitting.jpg",
      align: "right",
    },
  ],
  answer: {
    id: "lumbar",
    question: "What is a lumbar disc herniation, and how is it treated?",
    answer:
      "A lumbar disc herniation occurs when a disc between the vertebrae is damaged and its inner nucleus herniates and presses on a nerve, causing low back pain and numbness in the legs. Danaul Neurosurgery Clinic in Gwangjin-gu first finds the cause with an examination, then gives priority to non-surgical treatment such as nerve blocks, physical therapy and extracorporeal shock wave therapy.",
    table: {
      title: "Non-surgical treatments for lumbar disc herniation",
      caption: "Non-surgical treatments for lumbar disc herniation at Danaul Neurosurgery Clinic",
      head: ["Treatment", "Method", "Suitable when"],
      rows: [
        ["Nerve block", "Medication is injected around the inflamed area near the nerve", "Pain shoots down the leg"],
        ["Extracorporeal shock wave therapy", "Shock waves stimulate the painful area", "You have chronic muscle or ligament pain"],
      ],
    },
    list: {
      title: "Come in soon if",
      ordered: true,
      items: [
        "Your leg feels weak or your foot does not move well",
        "You have trouble controlling your bladder or bowels (go to the emergency room right away)",
        "The pain continues even when you rest",
      ],
    },
  },
  faq: [
    {
      q: "Does a herniated lumbar disc always need surgery?",
      a: "Not every herniated disc needs surgery. Danaul Neurosurgery Clinic gives priority to non-surgical treatment, and whether surgery is needed is decided after an examination and tests. If your legs become weak or you have trouble controlling your bladder or bowels, get medical care without delay.",
    },
    {
      q: "How is a lumbar disc herniation different from spinal stenosis?",
      a: "A lumbar disc herniation is a condition in which a disc bulges out and presses on a nerve. Spinal stenosis is a condition in which the spinal canal, the passage the nerves run through, narrows from degenerative change. Stenosis is characterized by leg numbness when walking that forces you to rest, and relief when you bend forward.",
    },
    {
      q: "What non-surgical treatments are there for a herniated lumbar disc?",
      a: "Danaul Neurosurgery Clinic gives priority to non-surgical treatment such as nerve blocks, physical therapy and extracorporeal shock wave therapy. Which treatment suits you, and how much you need, depends on your symptoms and their cause, so there is no fixed number. After your visit we explain a treatment plan that fits your condition.",
    },
  ],
  cta: {
    heading: "Don't put up with the pain. Talk to us.",
    text: "An accurate diagnosis is where treatment begins. Danaul Neurosurgery Clinic will be by your side.",
    button: "Book an appointment",
    extra: {
      lead: "Rehab exercises you can do at home:",
      links: [{ label: "Lumbar disc and spinal stenosis exercise videos", href: "/exercise#lumbar" }],
    },
  },
};
