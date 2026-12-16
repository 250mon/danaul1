import type { Condition } from "../conditions";

// Clinic-specific text: `symptoms` are copied from app/pain/page.tsx (draft
// clinic copy); `clinicTreatments` are the treatments the physician stated the
// clinic provides (chat, 2026-12-16). `answer` is empty because the clinic page
// has no matching self-contained answer. General medical sections come from
// sources that were opened and checked (see `references`).
export const migraine: Condition = {
  slug: "migraine",
  name: "편두통",
  nameEn: "Migraine",
  clinic: { path: "/pain", name: "통증 클리닉", anchor: "headache" },
  published: true,
  modified: "2026-12-16",
  description:
    "편두통의 원인, 진단, 경과, 치료와 전문 치료를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: ["머리가 깨질 듯이 아프고 속이 메스껍다 (편두통).", "진통제를 먹어도 효과가 없거나 잠시뿐이다.", "눈이 빠질 것 같은 통증이 동반된다."],
  clinicTreatments: [
    { name: "약물치료", method: "편두통 발작 시 증상을 줄이는 약물과 필요 시 예방 약물을 처방" },
    { name: "후두신경 차단술", method: "뒤통수의 큰후두신경 주변에 약물을 주입" },
  ],
  headings: {"treatments": "치료의 종류와 근거", "surgery": "전문 치료를 고려하는 경우"},
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "편두통은 한쪽 머리가 욱신거리는 두통이 반복되며 메스꺼움, 빛과 소리에 대한 민감성이 동반될 수 있는 질환입니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "text": "편두통은 완치되지는 않지만 치료로 증상을 관리하고 발작을 예방하는 데 도움이 될 수 있습니다.",
      "refs": [
        "a1"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "주된 증상은 욱신거리는 두통으로, 흔히 한쪽에 나타나고 움직이면 심해질 수 있습니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "text": "메스꺼움이나 구토, 빛과 소리에 대한 민감성이 흔히 동반됩니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "text": "일부는 두통 전에 지그재그 선이나 번쩍이는 빛, 저림, 어지러움, 말하기 어려움 같은 전조 증상(두통 직전에 나타나는 신호)을 겪습니다. 전조는 1시간을 넘지 않는 것이 일반적입니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "두통 몇 시간에서 이틀 전부터 피로, 하품, 음식 갈망, 기분 변화 같은 초기 증상이 나타날 수 있고, 발작 후에는 지치거나 멍한 느낌이 하루 가까이 이어질 수 있습니다.",
      "refs": [
        "a1",
        "a3"
      ]
    }
  ],
  causes: [
    {
      "text": "정확한 원인은 밝혀지지 않았으며 뇌의 신경과 혈관의 변화와 관련됩니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "가까운 가족에게 편두통이 있으면 위험이 높고, 남성보다 여성에서 더 흔합니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "text": "유발 요인으로 월경, 스트레스, 피로, 불안과 우울, 식사 거르기, 카페인 과다, 운동 부족 등이 알려져 있습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "수면 변화, 날씨 변화, 강한 빛·소리·냄새, 일부 약물과 음식(알코올, 초콜릿, 숙성 치즈 등), 두통약의 과다 사용도 유발 요인이 될 수 있습니다.",
      "refs": [
        "a3"
      ]
    },
    {
      "text": "우울, 불안, 수면 장애, 뇌전증이 있는 경우 편두통 위험이 더 높습니다.",
      "refs": [
        "a3"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "의료진은 병력과 증상을 확인하고 신체 및 신경학적 검진을 시행합니다.",
      "refs": [
        "a3"
      ]
    },
    {
      "text": "다른 질환이 아닌지 확인하기 위해 혈액검사, MRI, CT 등이 필요할 수 있습니다.",
      "refs": [
        "a3"
      ]
    },
    {
      "text": "발작 시기, 지속 시간, 동반 증상, 복용한 약을 기록한 두통 일지는 유발 요인을 찾는 데 도움이 됩니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "치료가 듣지 않거나 증상이 악화되면 전문의에게 의뢰되어 추가 검사와 치료를 받을 수 있습니다.",
      "refs": [
        "a1",
        "a2"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "한 번의 발작은 보통 4시간에서 3일 정도 지속되며, 발작 빈도는 일주일에 여러 번부터 훨씬 드물게까지 사람마다 다릅니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "편두통 발작은 나이가 들면서 호전되는 경우가 많고, 여성에서는 폐경 이후 좋아지는 경우가 많습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "월경 전후에 생기는 편두통은 더 오래가고 심한 경향이 있습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "여러 치료를 조합해 자신에게 맞는 방법을 찾아야 할 수 있습니다.",
      "refs": [
        "a2"
      ]
    }
  ],
  redFlags: [
    {
      "text": "갑작스럽게 극심한 두통이 생기면 즉시 응급 도움을 받아야 합니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "말하기나 기억의 문제, 시야 소실, 시야가 흐리거나 물체가 둘로 보임(복시), 졸림이나 혼동, 경련이 있으면 즉시 응급실이나 의료기관에 가야 합니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "몸이나 얼굴 한쪽의 마비 또는 힘 빠짐이 있는 경우도 즉시 진료가 필요합니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "매우 높은 열과 함께 수막염(뇌를 감싸는 막의 감염)을 의심할 증상이 있거나, 최근 머리를 다친 뒤 두통이 생기면 즉시 응급실이나 의료기관에 가야 합니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "발작이 72시간 넘게 이어지거나, 전조 증상이 한 번에 1시간을 넘거나, 임신 중이거나 출산 직후라면 가까운 시일 안에 진료를 받아야 합니다.",
      "refs": [
        "a1"
      ]
    }
  ],
  treatments: [
    {
      "name": "급성기 약물치료(소염진통제·트립탄 등)",
      "purpose": "편두통 발작이 시작되었을 때 두통과 동반 증상을 줄이기 위해 사용하는 약물입니다.",
      "evidence": "이부프로펜이나 아세트아미노펜 같은 진통제는 두통이 시작되는 즉시 복용하고, 필요하면 트립탄 계열 약물(편두통 발작에 쓰는 전용 약)이나 메스꺼움 완화제를 사용할 수 있습니다. 트립탄, 에르고타민, 진통제는 일찍 복용할수록 효과적입니다. 진통제를 일주일에 2일을 넘겨 자주 복용하면 오히려 두통이 늘 수 있습니다.",
      "refs": [
        "a1",
        "a2",
        "a3"
      ]
    },
    {
      "name": "예방 약물치료",
      "purpose": "발작의 빈도와 정도를 줄이기 위해 꾸준히 복용하는 약물입니다.",
      "evidence": "베타차단제, 항우울제, 항경련제 등을 예방 목적으로 쓸 수 있고 비타민 B2도 선택지로 알려져 있습니다. 잦거나 심한 발작에는 예방 약물을 사용할 수 있습니다. 사람마다 반응이 달라 여러 치료를 조합하거나 바꿔 가며 맞추어야 할 수 있습니다.",
      "refs": [
        "a1",
        "a2",
        "a3"
      ]
    },
    {
      "name": "생활습관·유발요인 관리",
      "purpose": "개인별 유발 요인을 파악하고 규칙적인 생활로 발작 가능성을 낮추려는 방법입니다.",
      "evidence": "두통 일지로 유발 요인을 찾고, 규칙적인 식사와 수면, 운동, 스트레스 관리, 카페인·알코올을 조절하는 것이 좋습니다. 이러한 관리는 약물치료를 보완하는 방법입니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "name": "후두신경 차단술",
      "purpose": "뒤통수의 큰후두신경 부위에 국소마취제 등을 주사해 만성 편두통의 통증을 줄이려는 시술입니다.",
      "evidence": "2023년 종설(Health Psychology Research)에서 큰후두신경 차단술이 가장 많이 연구된 신경차단술로서 치료와 예방에 효과를 보였으나, 이는 근거 수준을 따로 평가하지 않은 종설이고 일부 연구는 규모가 작습니다. 2025년 체계적 문헌고찰에서는 위약(가짜 약) 대비 개선이 보고되었으나 포함 연구가 6편(344명)에 불과하고 편향 위험이 중간에서 높은 연구가 있어 더 큰 무작위 임상시험이 필요합니다. 출혈, 신경 손상, 어지럼증 등이 이상반응으로 알려져 있습니다.",
      "refs": [
        "a4",
        "a6"
      ]
    },
    {
      "name": "보툴리눔 독소(만성 편두통)",
      "purpose": "만성 편두통의 예방을 위해 머리와 목 주변 근육에 정해진 방식으로 주사하는 치료입니다.",
      "evidence": "2018년 종설(Drugs)에서 보툴리눔 독소 A는 성인 만성 편두통 예방으로 유럽과 북미에서 승인된 유일한 치료입니다. 주요 임상시험에서 위약보다 월 두통일수가 더 감소했으나 그 차이는 크지 않았고, 한 임상시험은 1차 평가변수(연구의 주된 평가 항목)를 충족하지 못했으며 위약을 쓴 사람에게서도 반응이 컸습니다. 목 통증, 근력 약화, 눈꺼풀 처짐 등이 흔한 이상반응이며, 영국 기관은 다른 예방 약물을 여러 가지 써도 효과가 없었던 경우로 사용을 제한합니다.",
      "refs": [
        "a5"
      ]
    }
  ],
  surgery: [
    {
      "text": "발작이 심하거나 점점 나빠지거나 평소보다 길어질 때, 일주일에 한 번보다 자주 생길 때, 조절이 어려울 때 진료를 받아야 합니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "치료가 도움이 되지 않거나 증상이 악화되면 전문의에게 진료를 의뢰하는 것이 좋으며, 전문의는 추가 검사와 치료를 시행할 수 있습니다.",
      "refs": [
        "a2"
      ]
    },
    {
      "text": "발작이 잦거나 심할 때는 예방 약물치료를 고려할 수 있습니다.",
      "refs": [
        "a3"
      ]
    },
    {
      "text": "만성 편두통(월 15일 이상 두통, 그중 8일 이상이 편두통 양상)에서는 다른 예방 약물이 맞지 않거나 효과가 부족한 경우 보툴리눔 독소 주사를 검토할 수 있습니다.",
      "refs": [
        "a5"
      ]
    },
    {
      "text": "후두신경 차단술은 약물이 효과가 없는 경우의 선택지로 제안되지만, 근거는 아직 제한적이어서 더 큰 연구가 필요하다는 평가가 있습니다.",
      "refs": [
        "a6",
        "a4"
      ]
    }
  ],
  selfCare: [
    {
      "text": "발작이 시작되면 어둡고 조용한 방에서 쉬고, 진통제는 두통이 시작되는 즉시 복용하는 것이 좋습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "진통제를 일주일에 2일을 넘겨 복용하지 않도록 하며, 그보다 자주 필요하면 진료를 받으세요.",
      "refs": [
        "a1",
        "a2"
      ]
    },
    {
      "text": "규칙적인 식사 시간, 충분한 수면, 규칙적인 운동, 카페인과 알코올 조절, 스트레스 관리가 도움이 될 수 있습니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "text": "두통 일지를 적어 자신의 유발 요인을 파악합니다.",
      "refs": [
        "a1",
        "a3"
      ]
    },
    {
      "text": "보충제를 복용하려면 먼저 의료진과 상의하는 것이 좋습니다.",
      "refs": [
        "a3"
      ]
    }
  ],
  references: [
    {
      "key": "a1",
      "title": "Migraine",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/migraine/",
      "language": "en"
    },
    {
      "key": "a2",
      "title": "Migraine - Treatment",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/migraine/treatment/",
      "language": "en"
    },
    {
      "key": "a3",
      "title": "Migraine",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/migraine.html",
      "language": "en"
    },
    {
      "key": "a4",
      "title": "Literature Review: Pericranial Nerve Blocks for Chronic Migraines",
      "publisher": "Health Psychology Research (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10151122/",
      "year": 2023,
      "language": "en"
    },
    {
      "key": "a5",
      "title": "OnabotulinumtoxinA: A Review in the Prevention of Chronic Migraine",
      "publisher": "Drugs (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5915521",
      "year": 2018,
      "language": "en"
    },
    {
      "key": "a6",
      "title": "Ultrasound-guided greater occipital nerve block for chronic migraine: a systematic review and meta-analysis",
      "publisher": "Head & Face Medicine (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12702149",
      "year": 2025,
      "language": "en"
    }
  ],
};
