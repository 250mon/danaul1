import { PAGES } from "../pages";
import type { EnClinicPage } from "./clinic-types";

// English translation of app/(ko)/pain/page.tsx.
export const PAIN_EN: EnClinicPage = {
  page: PAGES.pain,
  title: "Pain Clinic · Headache and Nerve Pain",
  description:
    "Pain care in Gwangjin-gu, Seoul. Headache and migraine, chronic neck pain, postherpetic neuralgia and neuropathic pain: we find the cause with a differential diagnosis, then treat it.",
  heroImage: "/danaul/pain_bg.jpg",
  badge: "Danaul Pain Clinic",
  heading: "Pain Clinic",
  tagline: "Pain you cannot see. We treat it down to its root cause.",
  intro: {
    before: "Chronic pain is ",
    highlight: "more than a symptom",
    text: "When pain lasts for three months or more, the nervous system changes and even a small stimulus can cause severe pain. A careful diagnosis by a neurosurgery specialist is needed.",
  },
  sections: [
    {
      id: "headache",
      title: "Headache and Migraine",
      subtitle: "Headache & Migraine",
      description:
        "More than 90% of people in Korea experience headaches. A chronic headache that simple painkillers do not resolve is quite likely a cervicogenic headache or a migraine. The cause has to be identified accurately before treatment.",
      points: [
        "Your head feels as if it will split, and you feel nauseated (migraine).",
        "Your neck is stiff and your whole head feels squeezed (tension-type or cervicogenic headache).",
        "Painkillers do not work, or only for a short time.",
        "It comes with a pain as if your eyes will be pushed out.",
      ],
      image: "/danaul/pain/pain-headache.webp",
      align: "left",
    },
    {
      id: "cervicalgia",
      title: "Chronic Neck Pain (Cervicalgia)",
      subtitle: "Chronic Cervicalgia",
      description:
        "If neck and shoulder pain continues even though you do not have a cervical disc herniation, myofascial pain syndrome or cervical facet joint syndrome should be suspected. The causes are chronic muscle tension from poor posture and inflammation of the joints.",
      points: [
        "It hurts a lot when you tilt your head back or turn it.",
        "Your neck is stiff in the morning and hard to move.",
        "The pain runs down to your shoulder and the inside of your shoulder blade.",
        "The pain gets worse when you use a computer or smartphone.",
      ],
      image: "/danaul/pain/pain-cervicalgia.webp",
      align: "right",
    },
    {
      id: "phn",
      title: "Postherpetic Neuralgia (Pain After Shingles)",
      subtitle: "Post Herpetic Neuralgia (PHN)",
      description:
        "A complication in which severe pain continues even after the shingles skin lesions have healed. Because the pain comes from nerve damage, ordinary painkillers can hardly control it and active nerve treatment is needed.",
      points: [
        "Even the brush of a collar feels like a knife cut (allodynia).",
        "It tingles as if electricity is running through.",
        "The skin feels numb, as if it belonged to someone else, yet the pain is severe.",
        "The pain makes it hard to sleep and brings low mood.",
      ],
      image: "/danaul/pain/pain-phn.webp",
      align: "left",
    },
    {
      id: "neuro",
      title: "Neuropathic Pain",
      subtitle: "Neuropathic Pain",
      description:
        "Pain caused by damage to, or dysfunction of, the nervous system. It includes diabetic neuropathy and post-spinal-surgery pain syndrome, and is a typical cause of intractable chronic pain.",
      points: [
        "A burning sensation, as if on fire.",
        "A chilly, cold feeling.",
        "Sharp, needle-like pain that keeps coming back.",
        "The pain does not clearly change with Valsalva maneuvers such as coughing or straining.",
      ],
      image: "/danaul/pain/pain-neuropathic.webp",
      align: "right",
    },
  ],
  answer: {
    id: "pain",
    question: "How are headache, neck pain and nerve pain diagnosed and treated?",
    answer:
      "Headache and migraine, chronic neck pain, postherpetic neuralgia and neuropathic pain can look similar, but their causes may differ. Danaul Neurosurgery Clinic in Gwangjin-gu identifies the cause of your symptoms through a differential diagnosis, then explains the treatment that fits.",
    table: {
      title: "Typical symptoms by type of pain",
      caption: "Typical symptoms by type of pain at the Danaul Neurosurgery Clinic pain clinic",
      head: ["Pain", "Typical symptoms"],
      rows: [
        ["Headache / migraine", "Head pain as if it will split, nausea, and painkillers help only briefly"],
        ["Chronic neck pain", "Pain when tilting or turning the neck, and a stiff neck in the morning"],
        ["Postherpetic neuralgia", "Even a collar's touch feels like a knife cut, and it tingles like electricity"],
        ["Neuropathic pain", "Burning or needle-like pain that keeps coming back"],
      ],
    },
    list: {
      title: "Get medical care soon if",
      items: [
        "You suddenly get an extremely severe headache unlike your usual ones, or your arms or legs become weak (go to the emergency room right away)",
        "Painkillers do not control the pain",
        "The pain makes it hard to sleep",
      ],
    },
  },
  faq: [
    {
      q: "What should I do if painkillers do not cure my headache?",
      a: "A chronic headache that simple painkillers do not resolve may be a cervicogenic headache or a migraine, so the cause has to be identified accurately. However, if you suddenly get an extremely severe headache unlike your usual ones, or your arms or legs become weak, go to the emergency room right away.",
    },
    {
      q: "Why does my neck keep hurting when I don't have a cervical disc herniation?",
      a: "If neck and shoulder pain continues without a cervical disc herniation, myofascial pain syndrome or cervical facet joint syndrome can be suspected. The causes are chronic muscle tension from poor posture and inflammation of the joints, and we treat after confirming the cause with an examination.",
    },
    {
      q: "What should I do if pain continues after shingles has healed?",
      a: "Severe pain that remains after the skin lesions have healed may be postherpetic neuralgia. Because it is pain caused by nerve damage, ordinary painkillers can hardly control it and active nerve treatment is needed, so do not put up with it. See a doctor.",
    },
  ],
  cta: {
    heading: "A comfortable day-to-day life without pain",
    text: "Finding the cause of pain and cutting it off is what Danaul Neurosurgery Clinic does best.",
    button: "Book an appointment",
  },
};
