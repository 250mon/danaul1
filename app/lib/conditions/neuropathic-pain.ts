import type { Condition } from "../conditions";

// Clinic-specific text: `symptoms` are copied from app/pain/page.tsx (draft
// clinic copy); `clinicTreatments` are the treatments the physician stated the
// clinic provides (chat, 2026-12-16). `answer` is empty because the clinic page
// has no matching self-contained answer. General medical sections come from
// sources that were opened and checked (see `references`).
export const neuropathicPain: Condition = {
  slug: "neuropathic-pain",
  name: "신경병증성 통증",
  nameEn: "Neuropathic Pain",
  clinic: { path: "/pain", name: "통증 클리닉", anchor: "neuro" },
  published: true,
  modified: "2026-12-16",
  description:
    "신경병증성 통증의 원인, 진단, 경과, 치료와 전문 치료를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: ["화끈거리거나 불에 타는 듯한 작열감이 있다.", "시리고 차가운 느낌이 든다.", "바늘로 찌르는 듯한 예리한 통증이 반복된다."],
  clinicTreatments: [
    { name: "약물치료", method: "신경병증성 통증을 줄이는 약물을 처방" },
    { name: "신경차단술", method: "통증과 관련된 신경 주변에 약물을 주입" },
    { name: "물리치료", method: "통증 부위의 기능 유지와 회복을 돕는 물리치료" },
  ],
  headings: {"treatments": "치료의 종류와 근거", "surgery": "전문 치료를 고려하는 경우"},
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "신경병증성 통증은 국제통증연구학회(IASP)의 정의에 따라 체성감각신경계(몸의 감각을 전달하는 신경계)의 손상이나 질환으로 생기는 통증을 말합니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "일반적인 조직 손상 통증과 달리 원래 원인이 회복된 뒤에도 신경계가 예민해져 통증이 지속될 수 있습니다.",
      "refs": [
        "e2"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "타는 듯하거나 찌르는 듯한, 전기가 오는 듯한, 저린 느낌의 통증이 흔히 나타납니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "가벼운 접촉이나 찬 자극에도 통증을 느끼는 이질통(알로디니아)이 생길 수 있습니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "손발의 감각이 둔해지거나 저린 느낌, 근력 약화, 균형 감각 저하가 함께 나타날 수 있습니다.",
      "refs": [
        "e3",
        "e4"
      ]
    },
    {
      "text": "통증 때문에 해당 부위를 움직이지 않게 되면 근육이 줄어들고 움직임이 제한될 수 있으며, 불안이나 우울이 동반되기도 합니다.",
      "refs": [
        "e2"
      ]
    }
  ],
  causes: [
    {
      "text": "당뇨병으로 인한 높은 혈당은 신경을 감싸는 수초(절연막)나 신경에 산소를 공급하는 혈관을 손상시킬 수 있으며, 말초신경병증(손발 등 말초 신경의 손상)의 가장 흔한 원인으로 알려져 있습니다.",
      "refs": [
        "e4",
        "e3"
      ]
    },
    {
      "text": "디스크 탈출이나 종양, 손목터널증후군처럼 신경이 눌리는 경우에도 신경병증성 통증이 생길 수 있습니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "대상포진 후 신경통, 환상지통(절단 후 없는 팔다리가 아픈 느낌), 복합부위통증증후군도 대표적인 원인으로 알려져 있습니다.",
      "refs": [
        "e2",
        "e1"
      ]
    },
    {
      "text": "수술 후에도 통증이 생길 수 있으며, 척추 수술 후 통증 증후군이 신경병증성 통증 질환으로 분류됩니다.",
      "refs": [
        "e2",
        "e1"
      ]
    },
    {
      "text": "비타민 B12 결핍, 오래 지속된 과음, 일부 감염과 약물, 신장 질환 등도 원인이 될 수 있으며, 뚜렷한 원인이 없는 경우도 많습니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "진단은 주로 증상, 신경 손상 가능성, 신체 진찰을 바탕으로 이루어집니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "필요에 따라 MRI, 혈액검사, 신경전도검사와 근전도검사로 신경 또는 근육의 문제 여부와 위치를 확인합니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "DN4, LANSS 같은 선별 설문지가 신경병증성 통증을 가려내는 데 활용됩니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "정량감각검사, 피부 생검, 신경영상검사 등이 확진을 위해 쓰일 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "원인을 찾기 위해 신경과 전문의에게 의뢰하는 경우도 있습니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "원인이 치유된 뒤에도 신경계가 예민해진 상태로 통증이 남을 수 있습니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "신경병증성 통증은 만성화되는 경우가 많고, 약물로 만족스러운 완화를 얻는 사람은 절반에 못 미친다고 보고됩니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "당뇨병이 원인인 경우 혈당을 잘 조절하면 신경 손상의 진행을 늦추는 데 도움이 될 수 있습니다.",
      "refs": [
        "e2",
        "e4"
      ]
    },
    {
      "text": "조기에 진단하면 치료가 쉬워질 수 있고, 합병증 위험이 있는 사람은 정기 검진을 받아야 합니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  redFlags: [
    {
      "text": "신경병증 증상이 갑자기 나타나면 즉시 의료기관 진료를 받아야 합니다.",
      "refs": [
        "e3"
      ]
    },
    {
      "text": "발 등의 상처가 낫지 않거나, 고름이 나오거나, 주변 피부가 붉고 붓고 열감이 있으면 지체하지 말고 진료를 받아야 합니다.",
      "refs": [
        "e3"
      ]
    },
    {
      "text": "근력 약화, 균형 이상, 배뇨·배변 변화가 새로 생기거나 악화되면 의료기관에서 평가를 받는 것이 좋습니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  treatments: [
    {
      "name": "원인 질환 관리(혈당 조절 등)",
      "purpose": "신경 손상을 일으킨 원인을 찾아 관리하여 손상이 더 진행되는 것을 늦추는 것을 목표로 합니다.",
      "evidence": "당뇨병과 관련된 신경병증성 통증에서 혈당 조절이 신경 손상의 진행을 늦추는 데 도움이 될 수 있습니다. 원인 질환을 치료하면 추가적인 신경 손상을 막는 데 도움이 될 수 있지만, 이미 생긴 통증이 곧바로 사라지는 것은 아닙니다.",
      "refs": [
        "e2",
        "e3",
        "e4"
      ]
    },
    {
      "name": "1차 약물(가바펜티노이드, 항우울제 SNRI/TCA)",
      "purpose": "신경의 과민한 신호 전달을 조절하여 통증을 줄이기 위해 사용하는 먹는 약입니다.",
      "evidence": "가바펜티노이드(가바펜틴, 프레가발린), 삼환계 항우울제, SNRI 계열 항우울제(둘록세틴, 벤라팍신)는 1차 약제로 분류됩니다. 만족스러운 통증 완화를 얻는 사람이 절반에 못 미치고, 졸림·어지럼 등 부작용이 있어 개인별 조절이 필요합니다. 일반 진통제(아세트아미노펜, 이부프로펜)는 신경통에 대체로 효과가 없습니다.",
      "refs": [
        "e1",
        "e3",
        "e2"
      ]
    },
    {
      "name": "국소 치료(리도카인·캡사이신)",
      "purpose": "통증 부위의 피부에 직접 적용하여 전신 부작용을 줄이면서 통증 신호를 줄이는 방법입니다.",
      "evidence": "리도카인 5% 패치와 캡사이신 8% 패치는 2차 약제로 분류되며, 캡사이신 크림이나 리도카인 패치도 치료 선택지로 알려져 있습니다. 다만 효과의 크기는 사람마다 다를 수 있습니다.",
      "refs": [
        "e1",
        "e2",
        "e3"
      ]
    },
    {
      "name": "신경차단술",
      "purpose": "통증 신호가 전달되는 신경 부위에 주사 등으로 신호를 차단하는 시술입니다.",
      "evidence": "다른 치료로 충분하지 않을 때 신경차단술을 고려할 수 있으며, 난치성인 경우의 시술 선택지로도 알려져 있습니다.",
      "refs": [
        "e2",
        "e1"
      ]
    },
    {
      "name": "신경조절술/척수자극술",
      "purpose": "전기 자극으로 통증 신호의 전달 방식을 바꾸어 통증을 줄이려는 치료입니다.",
      "evidence": "2025년 종설에서 척수자극술은 복합부위통증증후군, 척추 수술 후 통증 증후군 및 일부 말초신경병증에서 통증을 줄인 것으로 보고되었습니다. 영구 삽입 전 시험적 사용 기간을 거치며, 전극 이동, 감염, 신경 손상, 시간이 지나면서 효과가 줄어드는 위험이 있습니다. 경피 신경전기자극(TENS), 말초신경자극, 척수자극술은 전기 자극 치료입니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "name": "운동·인지행동 등 비약물 치료",
      "purpose": "움직임과 기능을 유지하고 통증에 대한 대처 능력과 정서 상태를 개선하려는 치료입니다.",
      "evidence": "물리치료와 작업치료는 관절 가동범위와 기능 유지에 도움이 되고 통증 민감도를 줄일 수 있으며, 불안과 우울도 함께 치료합니다. 인지행동치료, 수용전념치료, 물리치료, 수면·활동 관리를 포함한 심리·생활 치료도 알려져 있습니다.",
      "refs": [
        "e2",
        "e1"
      ]
    }
  ],
  surgery: [
    {
      "text": "약물 치료로 충분히 조절되지 않을 때 신경차단술 같은 시술을 고려할 수 있습니다.",
      "refs": [
        "e2",
        "e1"
      ]
    },
    {
      "text": "척수자극술이나 말초신경자극술은 난치성 통증에서 고려하며, 영구 삽입 전에 시험 기간을 거칩니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "척수자극술은 전극 이동, 감염, 신경 손상, 시간이 지나며 효과가 줄어드는 위험이 있어 이점과 위험을 충분히 상의해야 합니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "디스크 탈출 등으로 신경이 직접 눌려 통증이 생긴 경우에는 압박을 해소하는 수술이 선택지가 될 수 있습니다.",
      "refs": [
        "e2"
      ]
    }
  ],
  selfCare: [
    {
      "text": "당뇨병이 있다면 혈당 조절을 꾸준히 하는 것이 신경 손상 진행을 늦추는 데 도움이 될 수 있습니다.",
      "refs": [
        "e4",
        "e2"
      ]
    },
    {
      "text": "통증 부위를 지나치게 움직이지 않으면 근육 위축과 관절 움직임 제한이 생길 수 있어, 치료자와 상의하여 가능한 범위에서 움직임을 유지하는 것이 도움이 됩니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "불안과 우울이 통증과 서로 영향을 주므로 함께 관리하는 것이 좋으며, 수면·활동 관리도 치료의 일부로 알려져 있습니다.",
      "refs": [
        "e2",
        "e1"
      ]
    },
    {
      "text": "발에 감각이 둔하면 상처를 놓치기 쉬우므로 발을 살피고, 상처가 있으면 빨리 진료를 받는 것이 좋습니다.",
      "refs": [
        "e3"
      ]
    },
    {
      "text": "병에 대해 알고 이해하는 것이 통증 관리에 대한 통제감을 높이는 데 도움이 될 수 있습니다.",
      "refs": [
        "e2"
      ]
    }
  ],
  references: [
    {
      "key": "e1",
      "title": "Evolving Treatment Strategies for Neuropathic Pain: A Narrative Review",
      "publisher": "Medicina (MDPI)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12195047/",
      "year": 2025,
      "language": "en"
    },
    {
      "key": "e2",
      "title": "Neuropathic Pain (신경병증성 통증, 일반인용)",
      "publisher": "MSD Manuals Consumer Version",
      "url": "https://www.msdmanuals.com/home/brain,-spinal-cord,-and-nerve-disorders/pain/neuropathic-pain",
      "year": 2025,
      "language": "en"
    },
    {
      "key": "e3",
      "title": "Peripheral neuropathy",
      "publisher": "NHS (nhs.uk)",
      "url": "https://www.nhs.uk/conditions/peripheral-neuropathy/",
      "language": "en"
    },
    {
      "key": "e4",
      "title": "Diabetic Nerve Problems",
      "publisher": "MedlinePlus (NIH)",
      "url": "https://medlineplus.gov/diabeticnerveproblems.html",
      "language": "en"
    }
  ],
};
