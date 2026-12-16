import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: the physician (chat, 2026-12-16).
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const fingerSprain: Condition = {
  slug: "finger-sprain",
  name: "손가락 염좌",
  nameEn: "Finger Sprain",
  clinic: { path: "/joint", name: "관절 클리닉" },
  published: true,
  modified: "2026-12-16",
  description:
    "손가락 염좌의 원인, 진단, 경과, 치료와 병원 진료가 필요한 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: [],
  clinicTreatments: [
    { name: "초음파 인대 검사", method: "초음파로 인대 손상 정도를 확인" },
    { name: "부목 고정", method: "손상된 부위를 부목으로 고정" },
  ],
  headings: {
    "treatments": "치료의 종류와 근거",
    "surgery": "수술·전문 치료를 고려하는 경우"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "손가락 염좌는 손가락 관절을 지지하는 인대가 늘어나거나, 일부 섬유가 찢어지거나, 드물게 완전히 끊어진 상태입니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "가장 흔히 다치는 부위는 중간 관절(PIP 관절)입니다.",
      "refs": [
        "f1"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "관절 주위에 통증, 압통(눌렀을 때의 통증), 붓기, 멍이 나타납니다. 다친 순간에는 통증이 없을 수도 있습니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "관절이 뻣뻣해져 주먹을 쥐거나 손가락을 완전히 펴기 어려울 수 있습니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "인대가 완전히 끊어지면 관절이 느슨하거나 흔들리고 불안정하게 느껴질 수 있습니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "다친 손가락이 한동안 붓는 경우가 드물지 않습니다.",
      "refs": [
        "f2"
      ]
    }
  ],
  causes: [
    {
      "text": "손가락이 뒤나 옆으로 강하게 꺾이거나, 손가락 끝에서 길이 방향으로 가해지는 힘(공에 맞는 경우 등)이 원인이 됩니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "손을 짚고 넘어질 때 가장 흔히 생깁니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "미식축구, 야구, 소프트볼, 농구 같은 운동선수와 일상의 낙상·사고에서 흔합니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "같은 외력이 골절, 탈구(관절이 어긋남), 힘줄 손상(망치손가락 등)을 일으킬 수도 있어 염좌와 구별해야 합니다.",
      "refs": [
        "f1",
        "f2",
        "f3"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "의사가 손가락을 움직여 관절이 안정적인지 확인합니다. 관절이 느슨하거나 흔들리면 인대 완전 파열을 의심합니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "X선 검사는 골절이나, 인대가 뼈에서 떨어지며 생기는 견열 골절을 확인하기 위해 합니다. 정면·사면·정측면 촬영이 좋습니다.",
      "refs": [
        "f1",
        "f2"
      ]
    },
    {
      "text": "관절이 안정적인지 평가하기 위해 힘을 가한 상태에서 찍는 스트레스 X선을 쓰기도 하고, 정보가 더 필요하면 MRI나 초음파를 사용합니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "인대 손상은 1도(늘어남, 파열 없음), 2도(부분 파열, 기능 일부 저하), 3도(완전 파열 또는 뼈에서 떨어짐)로 나눕니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "탈구가 의심되면 어긋난 관절을 맞춘 뒤(정복)에도 X선으로 아탈구(관절이 부분적으로 어긋남), 불안정성, 수장판 골절 여부를 확인합니다.",
      "refs": [
        "f3"
      ]
    },
    {
      "text": "수장판 손상은 관절 손바닥 쪽의 압통이 특징이고, 망치손가락은 손가락 끝 관절의 신전(펴는) 힘줄 손상이라는 점에서 염좌와 구별됩니다.",
      "refs": [
        "f2"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "대부분의 손가락 염좌는 수주에서 수개월에 걸쳐 호전됩니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "PIP 관절 염좌는 완전히 회복되는 데 최대 12개월까지 걸릴 수 있고 붓기가 오래 이어질 수 있습니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "치료받지 않은 염좌는 만성 불안정성, 근력 약화, 뻣뻣함, 관절염으로 이어질 수 있습니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "빨리 좋아지지 않는 염좌는 놓치기 쉬운 골절이나 탈구가 있을 수 있으므로 진료를 받는 것이 좋습니다.",
      "refs": [
        "f1"
      ]
    }
  ],
  redFlags: [
    {
      "text": "손가락 모양이 변형되었거나 어긋나 보이는 경우, 또는 뚝 소리가 난 경우에는 응급 진료가 필요할 수 있습니다.",
      "refs": [
        "f4",
        "f3"
      ]
    },
    {
      "text": "손가락이 저리거나 감각이 없거나 피부색이 푸르거나 회색이거나 차가우면 즉시 진료가 필요합니다.",
      "refs": [
        "f4"
      ]
    },
    {
      "text": "관절이 느슨하거나 흔들리고 불안정하게 느껴지거나 손가락을 완전히 펴지 못하면 진료가 필요합니다.",
      "refs": [
        "f1",
        "f2",
        "f3"
      ]
    },
    {
      "text": "통증이 심하거나 점점 심해지는 경우, 붓기·멍이 크거나 늘어나는 경우, 또는 48시간 넘게 통증과 붓기가 계속되는 경우에는 진료를 받는 것이 좋습니다.",
      "refs": [
        "f4",
        "f1"
      ]
    }
  ],
  treatments: [
    {
      "name": "초기 관리(휴식, 냉찜질, 압박, 거상)",
      "purpose": "다친 직후 통증과 붓기를 줄이기 위한 기본적인 자가 관리입니다.",
      "evidence": "최소 48시간 손 사용을 줄이고, 냉찜질(한 번에 20분, 피부에 직접 대지 않음)과 탄력붕대, 손을 심장보다 높게 두는 방법을 씁니다. 염좌 전반에서는 처음 2~3일간 같은 방식(PRICE)을 적용합니다.",
      "refs": [
        "f1",
        "f4"
      ]
    },
    {
      "name": "버디 테이핑·부목 고정",
      "purpose": "다친 손가락을 이웃 손가락에 묶거나 부목으로 고정해 관절을 보호합니다.",
      "evidence": "중등도 염좌에서는 짧게 고정한 뒤 버디 테이핑을 합니다. 미국가정의학회지(AFP) 2006년 글에서는 안정적인 측부인대 염좌에 2~4주 버디 테이핑을, 큰 골편이 없는 안정적인 수장판 손상에는 30도 굴곡에서 시작하는 신전 제한 부목(손가락이 펴지는 정도를 제한하는 부목)을 쓴 뒤 버디 테이핑을 적용한다고 했습니다. 이는 임상 종설 수준의 권고입니다.",
      "refs": [
        "f1",
        "f2"
      ]
    },
    {
      "name": "약물치료(소염진통제)",
      "purpose": "통증과 붓기를 줄이기 위해 사용합니다.",
      "evidence": "아스피린이나 이부프로펜이 통증과 붓기를 줄일 수 있고, 통증과 붓기가 48시간 넘게 계속되면 진료를 받는 것이 좋습니다. 아세트아미노펜과 이부프로펜(바르는 제형 포함)도 쓰입니다. 복용해도 되는지는 개인 상태에 따라 다르므로 의료진·약사에게 확인해야 합니다.",
      "refs": [
        "f1",
        "f4"
      ]
    },
    {
      "name": "재활 운동·관절 가동범위 운동",
      "purpose": "고정 후 관절이 굳는 것을 줄이고 관절 가동범위를 회복하기 위한 운동입니다.",
      "evidence": "의사가 안전하다고 판단한 뒤 관절 가동범위를 회복하기 위한 스트레칭 운동을 합니다. AFP(2012)에서는 합병증이 없는 PIP 탈구에서 오래 고정하기보다 짧게 부목을 대고 일찍 스스로 움직이는 운동(능동 운동)을 하는 편이 바람직하다고 했으며, 통증을 참을 수 있는 범위에서 움직여 뻣뻣해지지 않게 합니다.",
      "refs": [
        "f1",
        "f3",
        "f4"
      ]
    }
  ],
  surgery: [
    {
      "text": "심한 염좌나 파열로 관절 안정성과 기능을 회복해야 할 때 수술을 고려할 수 있습니다. 3도 손상은 의료적 또는 수술적 치료가 필요합니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "수술은 인대를 뼈에 다시 붙이거나, 견열 골절을 핀, 나사, 뼈 앵커로 고정하는 방식입니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "스스로 움직일 때 관절이 불안정하면 정형외과 또는 수부외과 의사에게 의뢰하는 것이 좋습니다. 큰 견열 골편이 있는 수장판 손상도 의뢰 대상입니다.",
      "refs": [
        "f2"
      ]
    },
    {
      "text": "탈구를 맞추지 못하거나 어려운 경우, 맞춘 뒤에도 불안정하거나 다시 탈구되는 경우, 관절면의 30% 넘게 침범된 경우에는 의뢰하는 것이 좋습니다.",
      "refs": [
        "f3"
      ]
    },
    {
      "text": "굴곡건 견열 골절(jersey finger)은 힘줄이 말려 올라갈 위험이 있어 수부 전문의에게 의뢰하는 것이 좋습니다.",
      "refs": [
        "f3",
        "f2"
      ]
    }
  ],
  selfCare: [
    {
      "text": "다친 뒤 최소 48시간은 무리한 손 사용을 피하고, 20분씩 하루 여러 번 냉찜질(피부에 직접 대지 않기)을 합니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "탄력붕대는 혈액순환을 막을 정도로 조이지 말고, 손을 심장보다 높게 둡니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "의사가 괜찮다고 하기 전에는 다친 손가락에 압력이나 저항을 주지 않습니다.",
      "refs": [
        "f1"
      ]
    },
    {
      "text": "격렬한 운동은 다시 다치는 것을 막기 위해 한동안 피합니다(일반 염좌에서는 최대 8주).",
      "refs": [
        "f4"
      ]
    },
    {
      "text": "좋아지지 않거나 나빠지면 진료를 받는 것이 좋습니다.",
      "refs": [
        "f1",
        "f4"
      ]
    }
  ],
  references: [
    {
      "key": "f1",
      "title": "Sprained Finger",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/sprained-finger",
      "language": "en"
    },
    {
      "key": "f2",
      "title": "Acute Finger Injuries: Part I. Tendons and Ligaments",
      "publisher": "American Family Physician",
      "url": "https://www.aafp.org/pubs/afp/issues/2006/0301/p810.html",
      "year": 2006,
      "language": "en"
    },
    {
      "key": "f3",
      "title": "Common Finger Fractures and Dislocations",
      "publisher": "American Family Physician",
      "url": "https://www.aafp.org/pubs/afp/issues/2012/0415/p805.html",
      "year": 2012,
      "language": "en"
    },
    {
      "key": "f4",
      "title": "Sprains and strains",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/sprains-and-strains/",
      "language": "en"
    }
  ],
};
