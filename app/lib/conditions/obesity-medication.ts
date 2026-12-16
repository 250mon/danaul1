import type { Condition } from "../conditions";

// Clinic-specific text (symptoms, clinicTreatments) is copied only from app/obesity/page.tsx
// (draft clinic copy); `answer` is empty because the clinic page has no matching
// self-contained answer. General medical sections come from sources that were
// opened and checked (see `references`); wording is draft until the physician reviews it.
export const obesityMedication: Condition = {
  slug: "obesity-medication",
  name: "비만 치료 약물",
  nameEn: "Anti-obesity Medication",
  clinic: { path: "/obesity", name: "비만 클리닉" },
  published: true,
  modified: "2026-12-16",
  description:
    "비만 치료 약물의 원인, 진단, 경과, 치료와 전문 치료를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: [],
  clinicTreatments: [{"name": "약물 처방", "method": "필요한 경우 전문의 처방과 부작용 관리"}],
  headings: {"treatments": "약물의 종류와 근거", "surgery": "약물 외 치료를 고려하는 경우"},
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "비만 치료 약물은 식사·운동 같은 생활습관 치료만으로 충분하지 않을 때 의사가 평가한 뒤 보조적으로 처방하는 치료입니다.",
      "refs": [
        "g1",
        "g5"
      ]
    },
    {
      "text": "약의 종류에 따라 식욕을 줄이거나(GLP-1 수용체 작용제 등), 장에서 지방 흡수를 줄이는(오를리스타트) 방식으로 작용합니다.",
      "refs": [
        "g1",
        "g2"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "GLP-1 계열 약물은 초기에 메스꺼움, 구토, 설사, 변비가 흔하며, 보통 낮은 용량에서 시작해 서서히 늘립니다.",
      "refs": [
        "g5",
        "g7"
      ]
    },
    {
      "text": "오를리스타트는 기름진 변, 잦은 배변 욕구, 가스, 복통, 설사가 나타날 수 있습니다.",
      "refs": [
        "g4"
      ]
    },
    {
      "text": "식욕억제제는 혈압 상승, 불면, 두근거림, 구강 건조, 변비 등이 나타날 수 있습니다.",
      "refs": [
        "g2",
        "g5"
      ]
    },
    {
      "text": "세마글루타이드 사용자 중 피로감, 탈모, 주사 부위의 가려움이나 붉어짐이 나타날 수 있습니다.",
      "refs": [
        "g3"
      ]
    }
  ],
  causes: [
    {
      "text": "BMI(체질량지수) 30 이상이거나, BMI 27 이상이면서 고혈압·당뇨병 같은 합병증이 있는 경우가 약물치료 대상입니다.",
      "refs": [
        "g5"
      ]
    },
    {
      "text": "오를리스타트는 BMI 28 이상이면서 2형 당뇨병·고혈압 같은 체중 관련 질환이 있거나 BMI 30 이상인 경우에 처방하며, 나라마다 기준이 다를 수 있습니다.",
      "refs": [
        "g4"
      ]
    },
    {
      "text": "약물은 보통 식사·운동 등 생활습관 관리와 함께 처방되며, 비약물 치료를 먼저 시도하는 것이 일반적입니다.",
      "refs": [
        "g1",
        "g2"
      ]
    },
    {
      "text": "약물 사용 여부와 종류는 체질량지수, 동반 질환, 복용 중인 약에 따라 의사가 결정합니다.",
      "refs": [
        "g1",
        "g2"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "처방 전에 체중과 키로 체질량지수(BMI)를 계산하고, 고혈압·당뇨병·이상지질혈증 등 체중 관련 질환이 있는지 확인합니다.",
      "refs": [
        "g5",
        "g1"
      ]
    },
    {
      "text": "약을 시작하기 전에 앓고 있는 질환을 의사나 약사에게 알려야 합니다.",
      "refs": [
        "g3"
      ]
    },
    {
      "text": "세마글루타이드는 같은 계열 약에 대한 알레르기 반응이나 급성 췌장염 병력이 있으면 적합하지 않을 수 있습니다.",
      "refs": [
        "g3"
      ]
    },
    {
      "text": "갑상선 수질암 또는 다발성 내분비 종양증 2형(MEN 2)의 개인·가족력이 있으면 약물 설명서(허가사항)상 사용하지 않아야 합니다.",
      "refs": [
        "g7"
      ]
    },
    {
      "text": "오를리스타트는 담즙정체(담즙이 잘 흐르지 못하는 상태), 만성 신장병, 영양소 흡수장애가 있으면 적합하지 않을 수 있습니다.",
      "refs": [
        "g4"
      ]
    },
    {
      "text": "조절되지 않는 고혈압이나 발작 질환이 있는 경우 날트렉손/부프로피온은 사용하지 않습니다.",
      "refs": [
        "g5"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "약물 효과는 사람마다 크게 달라, 일부는 약 2~5 kg, 일부는 체중의 20% 이상 감소하지만 감량이 거의 없는 사람도 있습니다.",
      "refs": [
        "g2"
      ]
    },
    {
      "text": "12주 치료 후에도 체중이 줄지 않으면 약물을 중단하거나 바꿔야 합니다.",
      "refs": [
        "g5"
      ]
    },
    {
      "text": "세마글루타이드 임상시험의 연장 연구에서는 약을 끊은 뒤 약 1년 사이에 감량 체중의 약 3분의 2가 다시 늘었고, 혈압·혈당 등 대사 지표의 호전도 치료 전 수준으로 되돌아갔습니다. 이 분석은 탐색적 분석이라는 한계가 있습니다.",
      "refs": [
        "g6"
      ]
    },
    {
      "text": "약을 중단하면 지속적인 생활습관 변화가 없는 한 체중이 다시 늘기 쉽습니다.",
      "refs": [
        "g2",
        "g5"
      ]
    },
    {
      "text": "약을 끊은 뒤에도 체중 유지를 위한 지원과 식사·운동 관리를 이어가야 하며, 세마글루타이드는 의사와 상의 없이 갑자기 중단하지 않아야 합니다.",
      "refs": [
        "g1",
        "g3",
        "g4"
      ]
    }
  ],
  redFlags: [
    {
      "text": "가라앉지 않는 심한 복통이나 등으로 퍼지는 복통은 급성 췌장염의 신호일 수 있어, 즉시 의료기관 진료를 받아야 합니다.",
      "refs": [
        "g3",
        "g7",
        "g4"
      ]
    },
    {
      "text": "입술·혀·목의 붓기, 두드러기, 호흡곤란 같은 심한 알레르기 반응이 나타나면 즉시 응급실이나 의료기관을 찾아야 합니다.",
      "refs": [
        "g4",
        "g3"
      ]
    },
    {
      "text": "한쪽 눈의 갑작스러운 시력 저하 등 시력 이상이 생기면 즉시 진료가 필요합니다.",
      "refs": [
        "g3"
      ]
    },
    {
      "text": "담석이 의심되면 담낭 검사와 경과 관찰이 필요하며, 목의 덩어리, 삼킴 곤란, 호흡곤란, 지속되는 쉰 목소리가 있으면 의료진에게 알려야 합니다.",
      "refs": [
        "g7"
      ]
    },
    {
      "text": "오를리스타트 사용 중 직장 출혈이 있으면 의료진에게 알려야 합니다.",
      "refs": [
        "g4"
      ]
    }
  ],
  treatments: [
    {
      "name": "GLP-1 수용체 작용제(리라글루티드, 세마글루타이드 등)",
      "purpose": "식욕을 줄이고 위 배출(위에서 음식이 장으로 내려가는 속도)을 늦춰 체중 감량을 돕는 주사제 계열(일부는 먹는 약 제형)입니다.",
      "evidence": "세마글루타이드 2.4mg 임상시험(STEP 1) 연장 연구에 포함된 참가자 327명에서 68주 동안 평균 17.3%의 체중 감소가 있었고 위약군은 2.0%였습니다. 임상시험 참가자의 결과이므로 개인의 결과를 예측하는 수치는 아닙니다. 약을 중단하자 1년 가까이 지나 감량 체중의 약 3분의 2가 다시 늘었다고 보고되었으며, 이 연장 분석은 탐색적 분석입니다. 약물 설명서에는 메스꺼움(오심) 44%, 설사 30%, 구토 24%, 변비 24%(위약 각각 16%, 16%, 6%, 11%)가 보고되어 있고, 췌장염과 담석 위험, 갑상선 수질암과 관련해 사용하면 안 되는 경우(금기)가 명시되어 있습니다.",
      "refs": [
        "g6",
        "g7",
        "g5"
      ]
    },
    {
      "name": "GLP-1/GIP 이중 작용제(티르제파티드)",
      "purpose": "GLP-1과 GIP 수용체에 함께 작용해 식욕 조절과 체중 감량을 돕는 주 1회 주사제 계열입니다.",
      "evidence": "SURMOUNT-1 임상시험(당뇨병이 없는 성인, 72주, 생활습관 개선을 함께 한 경우)에서 평균 체중 변화는 5mg −15%, 10mg −19.5%, 15mg −20.9%, 위약 −3.1%였습니다. 이상반응 때문에 투여를 중단한 비율은 용량에 따라 4.3~7.1%(위약 2.6%)였고, 위장관 증상은 주로 용량을 올리는 시기에 나타났습니다. 췌장염, 저혈당, 갑상선 종양 위험이 있으며 갑상선 수질암·MEN 2 환자에는 금기입니다.",
      "refs": [
        "g8",
        "g5"
      ]
    },
    {
      "name": "오를리스타트",
      "purpose": "장에서 지방 흡수를 줄여 체중 감량을 돕는 먹는 약입니다.",
      "evidence": "장기 사용이 허가된 약으로, 평균 체중 감소는 약 3 kg 또는 체중의 최대 6% 정도입니다. 기름진 설사와 가스 등 위장관 증상이 흔하며 지용성 비타민(기름에 녹는 비타민) 흡수가 줄 수 있어 식사를 조절하고 비타민은 약과 시간 간격을 두고 복용해야 합니다. 3개월 사용 후 체중의 5%를 줄이지 못하면 중단을 논의합니다.",
      "refs": [
        "g2",
        "g4",
        "g5"
      ]
    },
    {
      "name": "식욕억제제(펜터민 등) 단기 사용",
      "purpose": "뇌에 작용해 배고픔을 줄이는 먹는 처방약입니다.",
      "evidence": "펜터민은 단기간만 사용하는 처방약으로, 혈압·심박수 상승, 두근거림, 불면, 불안, 신경과민, 구강 건조, 변비, 우울 등이 부작용으로 알려져 있습니다.",
      "refs": [
        "g5",
        "g2"
      ]
    },
    {
      "name": "날트렉손/부프로피온 복합제",
      "purpose": "식욕을 줄이는 두 성분을 함께 쓰는 먹는 약입니다.",
      "evidence": "혈압 상승, 메스꺼움, 구토, 두통이 나타날 수 있고 조절되지 않는 고혈압이나 발작 질환이 있으면 사용하지 않습니다.",
      "refs": [
        "g5"
      ]
    }
  ],
  surgery: [
    {
      "text": "의료진은 보통 비약물 치료를 먼저 권하며, 약으로 얻는 감량 폭은 대부분의 사람에게 제한적입니다.",
      "refs": [
        "g2"
      ]
    },
    {
      "text": "약을 쓰고도 12주 후 체중이 줄지 않으면 약물 변경이나 중단을 고려합니다.",
      "refs": [
        "g5"
      ]
    },
    {
      "text": "비만 치료에는 약물 외에도 식사·운동·행동 지원 등 여러 방법이 있으며 체질량지수와 동반 질환에 따라 고릅니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "부작용이나 금기 때문에 약을 쓸 수 없는 경우에도 다른 치료 방법을 의사와 상의할 수 있습니다.",
      "refs": [
        "g3",
        "g5"
      ]
    }
  ],
  selfCare: [
    {
      "text": "약물은 보통 칼로리를 줄인 균형 잡힌 식사와 규칙적인 신체활동과 함께 사용합니다.",
      "refs": [
        "g1"
      ]
    },
    {
      "text": "오를리스타트 사용 시 기름진 식사를 줄이면 위장관 증상이 덜할 수 있고, 지용성 비타민 흡수가 줄 수 있어 의료진 안내에 따라 비타민을 보충합니다.",
      "refs": [
        "g4",
        "g2",
        "g5"
      ]
    },
    {
      "text": "임신 중이거나 수유 중인 경우 체중 감량 약을 사용해서는 안 되며, 세마글루타이드는 임신 계획 최소 2개월 전에 중단해야 합니다.",
      "refs": [
        "g2",
        "g3"
      ]
    },
    {
      "text": "효과가 입증되지 않았고 유해 성분이 들어 있을 수 있는 허브(생약) 성분 체중 감량 보조제는 피하는 것이 좋습니다.",
      "refs": [
        "g5"
      ]
    },
    {
      "text": "어지럼증이나 시력 이상이 있으면 운전이나 기계 조작을 피하고, 복용 방법과 중단은 반드시 처방한 의료진과 상의합니다.",
      "refs": [
        "g3"
      ]
    }
  ],
  references: [
    {
      "key": "g1",
      "title": "Obesity - Treatment",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/obesity/treatment/",
      "language": "en"
    },
    {
      "key": "g2",
      "title": "Weight-loss medicines (Medicines for weight loss)",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/ency/patientinstructions/000346.htm",
      "language": "en"
    },
    {
      "key": "g3",
      "title": "Semaglutide",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/medicines/semaglutide/",
      "language": "en"
    },
    {
      "key": "g4",
      "title": "Orlistat",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/medicines/orlistat/",
      "language": "en"
    },
    {
      "key": "g5",
      "title": "비만",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/홈/영양-장애/비만과-대사-증후군/비만",
      "language": "ko"
    },
    {
      "key": "g6",
      "title": "Weight regain and cardiometabolic effects after withdrawal of semaglutide: The STEP 1 trial extension",
      "publisher": "Diabetes, Obesity and Metabolism (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9542252/",
      "year": 2022,
      "language": "en"
    },
    {
      "key": "g7",
      "title": "Semaglutide 2.4 mg injection prescribing information (DailyMed)",
      "publisher": "U.S. National Library of Medicine DailyMed",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b",
      "language": "en"
    },
    {
      "key": "g8",
      "title": "Tirzepatide Once Weekly for the Treatment of Obesity - SURMOUNT-1",
      "publisher": "American College of Cardiology",
      "url": "https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2022/08/04/15/32/SURMOUNT-1",
      "language": "en"
    }
  ],
};
