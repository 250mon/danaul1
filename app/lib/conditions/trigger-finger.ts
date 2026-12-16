import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: -.
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const triggerFinger: Condition = {
  slug: "trigger-finger",
  name: "방아쇠수지",
  nameEn: "Trigger Finger",
  clinic: { path: "/joint", name: "관절 클리닉", anchor: "wrist" },
  published: true,
  modified: "2026-12-16",
  description:
    "방아쇠수지의 원인, 진단, 경과, 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: [],
  clinicTreatments: [],
  headings: {
    "treatments": "치료의 종류와 근거",
    "surgery": "수술을 고려하는 경우"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "방아쇠수지(협착성 힘줄윤활막염)는 손가락을 굽히는 힘줄이 지나는 통로(활차)가 좁아지거나 힘줄이 두꺼워져 손가락이 걸리거나 굽혀진 채 펴지지 않는 상태입니다. 엄지에 생기면 방아쇠 엄지라고 합니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "일반 인구의 약 2%에서 나타나며 약지와 엄지에 가장 흔합니다.",
      "refs": [
        "g1"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "손가락이나 엄지를 굽히거나 펼 때 걸리거나 딸깍하는 느낌이 들고, 때로 굽혀진 채 고정됩니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "손바닥 쪽 손가락이 시작되는 부위에 눌렀을 때 아픈 덩어리(결절)가 만져질 수 있습니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "손가락, 엄지, 손바닥에 통증이나 뻣뻣함이 생길 수 있습니다.",
      "refs": [
        "g2"
      ]
    },
    {
      "text": "뻣뻣함과 걸림은 아침에 심하고 낮에 움직이면 나아지는 경우가 많으며, 증상은 서서히 시작해 악화될 수 있습니다.",
      "refs": [
        "g1",
        "g2"
      ]
    }
  ],
  causes: [
    {
      "text": "대부분은 뚜렷한 원인이 없으며, 가끔 손의 손상이 계기가 되기도 합니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "40~60대 여성에서 더 흔하고, 40세 이상에서 위험이 높습니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "당뇨병이 있는 경우 위험이 높아집니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "류마티스 관절염이나 아밀로이드증이 있는 경우에도 위험이 높습니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "일이나 여가 활동에서 쥐기나 집기를 반복하는 경우도 위험 요인으로 알려져 있습니다.",
      "refs": [
        "g1"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "보통 증상 설명과 신체 진찰로 진단하며, X선 등 추가 검사는 대개 필요하지 않습니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "진찰에서는 손가락 아래쪽의 압통(눌렀을 때의 통증), 두꺼워진 부위, 걸리거나 딸깍거리는 느낌을 확인합니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "연구에서 쓰이는 Green 분류는 통증·압통(1단계), 능동적으로 펼 때 걸림(2단계), 다른 손으로 도와야 펴지는 잠김(3단계), 굴곡 구축(굽혀진 채 펴지지 않는 상태)을 동반한 고정(4단계)으로 나눕니다.",
      "refs": [
        "g4"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "치료 없이 좋아질 수도 있지만 치료가 필요한 경우도 있습니다.",
      "refs": [
        "g2"
      ]
    },
    {
      "text": "증상이 서서히 시작해 점점 심해질 수 있습니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "한 후향적 연구에서 반복 주사 후 증상이 재발해 결국 수술을 받은 환자가 약 60%였습니다. 이는 한 병원의 특정 집단 결과입니다.",
      "refs": [
        "g4"
      ]
    },
    {
      "text": "수술 후 상처는 보통 몇 주 안에 아물지만 붓기와 뻣뻣함은 4~6개월 걸릴 수 있고, 평균적으로 약 6개월 후 완전히 회복했다고 느낍니다.",
      "refs": [
        "g1"
      ]
    }
  ],
  redFlags: [
    {
      "text": "손가락이 굽혀진 채로 펴지지 않는 경우에는 진료가 필요합니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "증상이 심하거나 다른 치료로 나아지지 않을 때 진료를 받는 것이 좋습니다.",
      "refs": [
        "g1",
        "g2"
      ]
    }
  ],
  treatments: [
    {
      "name": "활동 조절과 부목",
      "purpose": "손가락을 반복해서 쥐거나 집는 동작을 줄이고, 야간 부목으로 손가락을 펴 두어 힘줄의 자극을 줄이는 방법입니다.",
      "evidence": "활동 조절과 부목이 초기 치료 선택지로 쓰입니다.",
      "refs": [
        "g1",
        "g2",
        "g4"
      ]
    },
    {
      "name": "약물치료(소염진통제)",
      "purpose": "이부프로펜, 나프록센 같은 소염진통제로 통증을 줄이려는 치료입니다.",
      "evidence": "통증 조절 목적의 선택지로 쓰입니다. 소염진통제를 쓸 수 없을 때는 아세트아미노펜이 대안입니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "name": "스테로이드 주사",
      "purpose": "힘줄이 지나는 부위 주변에 스테로이드를 주입해 붓기와 통증을 줄이려는 치료입니다.",
      "evidence": "주사는 비수술 치료로 최대 3회까지 시행할 수 있습니다. 한 후향적 연구(근거 수준 IV)에서는 두 번째 주사의 39%, 세 번째 주사의 39%에서 장기적으로 호전이 유지되었고, 반복 주사 후 실패한 경우 약 60%는 결국 수술을 받았습니다. 당뇨병, 오래된 증상, 엄지 방아쇠수지에서는 효과가 떨어질 수 있다고 알려져 있으나, 이 연구에서는 당뇨병이 두 번째 주사 성공과 유의한 관련이 없었고 엄지에서는 오히려 성공률이 높아, 자료마다 결과가 다릅니다. 위험으로는 인슐린을 쓰는 당뇨 환자에서 약 10~14일간 혈당이 오를 수 있으며, 연구 저자들은 힘줄 손상의 이론적 위험 때문에 4회 이상 주사를 피했다고 밝혔습니다.",
      "refs": [
        "g1",
        "g4"
      ]
    }
  ],
  surgery: [
    {
      "text": "증상이 심하거나 다른 치료로 호전되지 않을 때, 또는 손가락이 굽혀진 채 펴지지 않을 때 수술을 권합니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "다른 치료가 실패한 경우에 수술을 시행합니다.",
      "refs": [
        "g2"
      ]
    },
    {
      "text": "방아쇠수지 유리술은 외래에서 대개 국소마취로 시행하며, A1 활차를 작은 손바닥 절개 또는 바늘로 절개합니다. 오래된 경우 힘줄 일부를 제거하기도 합니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "위험은 드물지만 감염, 뻣뻣함, 증상 재발이 있을 수 있습니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "연구에서는 첫 주사가 실패한 후 수술을 제안하되, 수술을 원하지 않으면 주사를 이어가기도 했습니다.",
      "refs": [
        "g4"
      ]
    }
  ],
  selfCare: [
    {
      "text": "증상을 악화시키는 활동과 반복적인 쥐기, 집기를 줄이거나 피합니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "야간 부목으로 손가락을 편 상태로 두는 방법을 쓸 수 있습니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "통증에는 이부프로펜 같은 진통제를 사용할 수 있습니다.",
      "refs": [
        "g2",
        "g1"
      ]
    },
    {
      "text": "부드러운 스트레칭 운동도 자가 관리 방법으로 알려져 있습니다. 당뇨병이 있다면 주사 후 혈당을 주의해 살펴야 합니다.",
      "refs": [
        "g1"
      ]
    }
  ],
  references: [
    {
      "key": "g1",
      "title": "Trigger Finger",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/trigger-finger/",
      "language": "en"
    },
    {
      "key": "g2",
      "title": "Trigger finger",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/trigger-finger/",
      "year": 2025,
      "language": "en"
    },
    {
      "key": "g4",
      "title": "Long-term Effectiveness of Repeat Corticosteroid Injections for Trigger Finger",
      "publisher": "J Hand Surg Am / PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5382803",
      "year": 2017,
      "language": "en"
    }
  ],
};
