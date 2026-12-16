import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: the physician (chat, 2026-12-16).
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const golfersElbow: Condition = {
  slug: "golfers-elbow",
  name: "골프 엘보 (내측상과염)",
  nameEn: "Medial Epicondylitis (Golfer's Elbow)",
  clinic: { path: "/joint", name: "관절 클리닉" },
  published: true,
  modified: "2026-12-16",
  description:
    "골프 엘보(내측상과염)의 원인, 진단, 경과, 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: [],
  clinicTreatments: [
    { name: "물리치료", method: "스트레칭과 근력 강화 운동 등으로 팔꿈치 힘줄의 부담을 줄이고 기능을 회복" },
    { name: "스테로이드 주사", method: "통증 부위의 염증과 통증을 줄이기 위해 스테로이드를 주사" },
  ],
  headings: {
    "treatments": "치료의 종류와 근거",
    "surgery": "수술을 고려하는 경우"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "골프 엘보(내측 상과염)는 팔꿈치 안쪽 뼈 돌출부(내측 상과)에 붙는 아래팔 힘줄이 반복해서 쓰이다가 상하면서 팔꿈치 안쪽에 통증이 생기는 상태입니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "팔꿈치 바깥쪽에 통증이 생기는 테니스 엘보(외측 상과염)와는 아픈 위치가 다릅니다. 한 종설에서는 상과염 진단 중 내측이 약 10%이고 외측이 훨씬 흔했습니다. 또한 내측 상과염은 염증성 질환이라기보다 퇴행성 힘줄병증(힘줄이 닳으면서 생기는 병)으로 설명합니다.",
      "refs": [
        "m2",
        "m5"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "팔꿈치 안쪽의 통증이나 화끈거림이 대표적이며, 손 쪽으로 뻗치는 통증이 있을 수 있습니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "증상은 대개 서서히 시작되어 몇 주에서 몇 달에 걸쳐 심해지며, 무언가를 쥐거나 손목을 굽힐 때, 악수할 때 더 아플 수 있습니다.",
      "refs": [
        "m1",
        "m2",
        "m3"
      ]
    },
    {
      "text": "쥐는 힘이 약해지고, 통증 때문에 손목이나 팔꿈치의 관절 가동범위가 줄어들 수 있습니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "척골신경(팔꿈치 안쪽을 지나는 신경)이 자극되면 넷째·다섯째 손가락이 저리거나 감각이 이상할 수 있습니다. 한 종설에서는 환자의 최대 20%에서 척골신경 침범이 함께 나타났습니다.",
      "refs": [
        "m1",
        "m2",
        "m3"
      ]
    }
  ],
  causes: [
    {
      "text": "손목과 팔을 반복해서 쓰는 동작이 팔꿈치 안쪽 힘줄 부착부에 부담을 주어 힘줄이 닳거나 부분적으로 찢어지면서 생깁니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "골프뿐 아니라 던지기, 라켓 운동, 웨이트 운동, 페인트칠·배관·요리·컴퓨터 사용 같은 반복 작업도 원인이 될 수 있고, 뚜렷하게 다친 적 없이 생기기도 합니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "잘못된 스윙 자세나 장비, 40~60세 연령대가 위험 요인으로 알려져 있습니다.",
      "refs": [
        "m1"
      ]
    },
    {
      "text": "흡연, 비만, 당뇨, 하루 2시간 이상의 반복 동작이 위험 요인으로 알려져 있고, 오래 쥐고 있기·진동에 노출되기 같은 직업적 요인도 보고되었습니다.",
      "refs": [
        "m2",
        "m4"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "의료진은 증상, 다친 적이 있는지, 통증을 일으키는 활동이 무엇인지를 묻고 팔꿈치를 눌러 보거나 힘 검사를 합니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "저항을 주면서 손목을 굽힐 때 통증이 있는지, 안쪽 상과 바로 아래쪽을 눌렀을 때 아픈지(압통)를 확인합니다.",
      "refs": [
        "m2",
        "m3"
      ]
    },
    {
      "text": "X선은 골절이나 관절염 등 다른 원인을 가려내는 데 쓰이고, 증상이 계속되면 초음파나 MRI(자기공명영상)를 할 수 있습니다.",
      "refs": [
        "m1",
        "m2",
        "m3"
      ]
    },
    {
      "text": "척골신경 증상이 의심되면 티넬 검사(신경 부위를 두드려 저림을 확인하는 검사), 근전도·신경전도검사로 신경 압박을 확인할 수 있습니다.",
      "refs": [
        "m1",
        "m2"
      ]
    },
    {
      "text": "목 신경 문제(경추 신경근병증)나 인대 문제와 구분하기 위한 검사를 하기도 합니다.",
      "refs": [
        "m2"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "대부분 수술 없이 호전됩니다.",
      "refs": [
        "m1",
        "m3",
        "m4"
      ]
    },
    {
      "text": "클리블랜드 클리닉은 힘든 활동을 다시 하기 전에 최소 4~6주 쉬도록 안내하고, 메드라인플러스는 통증이 사라질 때까지 또는 최소 2~3주 쉬도록 안내합니다.",
      "refs": [
        "m3",
        "m4"
      ]
    },
    {
      "text": "통증이 줄어든 뒤에는 활동을 점차 다시 시작하고, 기술·장비·작업 환경을 조정하는 것이 좋습니다.",
      "refs": [
        "m3"
      ]
    }
  ],
  redFlags: [
    {
      "text": "팔꿈치 모양이 변형되었거나, 뜨겁고 부어 있으면서 열이 나거나, 골절이 의심되면 즉시 진료를 받아야 합니다.",
      "refs": [
        "m4"
      ]
    },
    {
      "text": "팔꿈치가 걸리거나 불안정한 느낌이 있을 때, 또는 아래팔로 내려가는 저림·감각 저하가 심해질 때 진료를 받아야 합니다.",
      "refs": [
        "m3"
      ]
    },
    {
      "text": "집에서 쉬고 관리해도 나아지지 않거나 증상이 점점 나빠지면 진료가 필요합니다.",
      "refs": [
        "m3",
        "m4"
      ]
    }
  ],
  treatments: [
    {
      "name": "활동 조절·휴식과 보조기",
      "purpose": "팔꿈치 안쪽 힘줄에 반복해서 가해지는 부담을 줄여 통증을 가라앉히는 것을 목적으로 합니다.",
      "evidence": "통증을 일으키는 활동을 쉬고 보조기(팔꿈치 압박 보조기, 손목 보조기 등)를 쓰는 방법이 수술하지 않는 치료로 쓰입니다. 휴식 기간은 출처마다 다릅니다(메드라인플러스 최소 2~3주, 클리블랜드 클리닉 최소 4~6주).",
      "refs": [
        "m1",
        "m2",
        "m3",
        "m4"
      ]
    },
    {
      "name": "운동·물리치료(스트레칭, 근력 강화)",
      "purpose": "손목 움직임을 회복하고 힘줄이 부담을 견디는 힘을 높이는 것을 목적으로 합니다.",
      "evidence": "통증 없이 손목을 움직일 수 있도록 스트레칭을 한 뒤 근력 강화를 진행하며, 편심성 운동(근육이 늘어나면서 힘을 쓰는 운동)이 특히 도움이 되는 것으로 여겨집니다. 2차 종설에서도 편심성 운동을 재활 단계로 다룹니다.",
      "refs": [
        "m1",
        "m2",
        "m3"
      ]
    },
    {
      "name": "약물치료(소염진통제)",
      "purpose": "통증을 줄여 일상 활동과 재활 운동을 할 수 있게 돕는 것을 목적으로 합니다.",
      "evidence": "안전한 경우 이부프로펜 같은 소염진통제를 짧게 사용합니다. 종설에서는 바르는 소염진통제를 1차 선택으로 봅니다.",
      "refs": [
        "m1",
        "m2",
        "m3"
      ]
    },
    {
      "name": "스테로이드 주사",
      "purpose": "힘줄 부착부의 붓기와 통증을 단기간 줄이는 것을 목적으로 합니다.",
      "evidence": "출처들의 평가가 엇갈립니다. 메드라인플러스와 클리블랜드 클리닉은 단기 증상 완화를 위한 선택지로 보고, 종설에서는 다른 진통제에 반응하지 않는 심한 경우에 고려할 수 있으나 효과가 짧은 경우가 많다고 합니다. 미국정형외과학회(AAOS)는 초기 통증 완화는 있을 수 있으나 일부 연구에서 재활 기간이 길어지고 힘줄 손상이 악화될 수 있다고 하여 주의하도록 합니다.",
      "refs": [
        "m1",
        "m2",
        "m3",
        "m4"
      ]
    },
    {
      "name": "자가혈 혈소판풍부혈장(PRP) 주사",
      "purpose": "본인의 혈액에서 혈소판을 농축해 힘줄 부위에 주입하는 치료입니다.",
      "evidence": "내측 상과염(골프 엘보)에서는 연구가 적습니다. 2022년 체계적 문헌고찰에서 PRP 주사와 수술을 비교한 연구는 2편뿐이었고, 두 연구 모두 두 치료의 결과가 통계적으로 차이가 없었습니다. 연구 수가 적어 효과를 확정하기는 어렵고, 테니스 엘보(외측 상과염)에서의 PRP 근거도 엇갈립니다.",
      "refs": [
        "m6"
      ]
    }
  ],
  surgery: [
    {
      "text": "수술은 수개월(출처에 따라 6~12개월)의 비수술 치료로도 나아지지 않거나 만성인 경우에 고려하며, 실제로 수술하는 경우는 드뭅니다.",
      "refs": [
        "m1",
        "m2",
        "m3",
        "m4"
      ]
    },
    {
      "text": "MRI에서 힘줄 파열이 확인된 운동선수 등 예외적인 경우도 있습니다.",
      "refs": [
        "m2"
      ]
    },
    {
      "text": "수술에서는 손상된 힘줄 부위(주로 원회내근 힘줄)를 제거(변연절제)하고, 작은 손상은 봉합하며 큰 손상은 앵커로 뼈에 다시 고정할 수 있습니다.",
      "refs": [
        "m1",
        "m2"
      ]
    },
    {
      "text": "척골신경 증상이 있으면 같은 수술에서 신경 감압(눌린 신경을 풀어 주는 것)이나 전위술(신경을 다른 위치로 옮기는 것)을 함께 할 수 있습니다.",
      "refs": [
        "m1"
      ]
    },
    {
      "text": "수술 후 1~2주는 부목이나 슬링을 쓰고, 6~8주 후 근력 운동을 시작하며, 3~6개월 후 일상과 운동으로 돌아가는 것이 보통입니다.",
      "refs": [
        "m1"
      ]
    }
  ],
  selfCare: [
    {
      "text": "통증을 일으키는 활동을 쉬고, 냉찜질(15~20분, 하루 여러 번, 천으로 감싸서)을 할 수 있습니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "증상이 가라앉으면 손목 스트레칭 후 근력 운동을 하되, 통증이 없는 범위에서 점차 활동을 다시 시작합니다.",
      "refs": [
        "m1",
        "m3"
      ]
    },
    {
      "text": "운동 기술, 장비(가벼운 클럽, 그립 변경), 운동 빈도, 작업 환경을 조정하는 것이 도움이 될 수 있습니다.",
      "refs": [
        "m3"
      ]
    },
    {
      "text": "시판 아래팔 보조기를 사용할 수 있으며, 흡연과 비만 같은 위험 요인을 관리하는 것도 고려할 수 있습니다.",
      "refs": [
        "m1",
        "m3",
        "m2"
      ]
    }
  ],
  references: [
    {
      "key": "m1",
      "title": "Medial Epicondylitis (Golfer's Elbow) - OrthoInfo",
      "publisher": "American Academy of Orthopaedic Surgeons (AAOS)",
      "url": "https://www.orthoinfo.org/bodypart/elbow/medial-epicondylitis-golfers-elbow/",
      "language": "en"
    },
    {
      "key": "m2",
      "title": "Medial Epicondylitis: A Review of Clinical Presentation, Diagnosis, and Management in the United Kingdom",
      "publisher": "PubMed Central (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12931734/",
      "language": "en"
    },
    {
      "key": "m3",
      "title": "Medial epicondylitis - golfer's elbow",
      "publisher": "MedlinePlus Medical Encyclopedia",
      "url": "https://medlineplus.gov/ency/article/007638.htm",
      "language": "en"
    },
    {
      "key": "m4",
      "title": "Golfer's Elbow (Medial Epicondylitis): Symptoms & Treatment",
      "publisher": "Cleveland Clinic",
      "url": "https://my.clevelandclinic.org/health/diseases/21711-golfers-elbow-medial-epicondylitis",
      "language": "en"
    },
    {
      "key": "m5",
      "title": "Tennis elbow",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/tennis-elbow/",
      "language": "en"
    },
    {
      "key": "m6",
      "title": "Platelet-Rich Plasma Injections as an Alternative to Surgery in Treating Patients With Medial Epicondylitis: A Systematic Review",
      "publisher": "Cureus",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36171858/",
      "year": 2022,
      "language": "en"
    }
  ],
};
