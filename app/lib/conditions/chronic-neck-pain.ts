import type { Condition } from "../conditions";

// Clinic-specific text: `symptoms` are copied from app/pain/page.tsx (draft
// clinic copy); `clinicTreatments` are the treatments the physician stated the
// clinic provides (chat, 2026-12-16). `answer` is empty because the clinic page
// has no matching self-contained answer. General medical sections come from
// sources that were opened and checked (see `references`).
export const chronicNeckPain: Condition = {
  slug: "chronic-neck-pain",
  name: "만성 목 통증",
  nameEn: "Chronic Neck Pain",
  clinic: { path: "/pain", name: "통증 클리닉", anchor: "cervicalgia" },
  published: true,
  modified: "2026-12-16",
  description:
    "만성 목 통증의 원인, 진단, 경과, 치료와 전문 치료를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: ["목을 뒤로 젖히거나 돌릴 때 통증이 심하다.", "아침에 자고 일어나면 목이 뻣뻣하고 잘 움직여지지 않는다.", "어깨와 등 날개뼈 안쪽까지 통증이 내려온다.", "컴퓨터나 스마트폰을 할 때 통증이 악화된다."],
  clinicTreatments: [
    { name: "약물치료", method: "통증과 근육 긴장을 줄이는 약물을 처방" },
    { name: "트리거포인트 주사", method: "근육의 뭉친 통증 유발점에 주사" },
    { name: "체외충격파", method: "충격파로 통증 부위를 자극" },
  ],
  headings: {"treatments": "치료의 종류와 근거", "surgery": "전문 치료를 고려하는 경우"},
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "만성 목 통증은 디스크 탈출이나 신경 압박 같은 뚜렷한 구조적 원인 없이 목 뒤쪽에 통증이 오래 이어지는 상태를 말하며, 근육·근막이나 후관절(목뼈 뒤쪽의 작은 관절) 등이 원인일 수 있습니다.",
      "refs": [
        "c9",
        "c3"
      ]
    },
    {
      "text": "근막통증증후군은 근육 속 단단한 띠에 있는 예민한 부위(트리거포인트)에서 시작되어, 그 부위나 주변으로 퍼지는 통증을 말합니다.",
      "refs": [
        "c6"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "목 뒤쪽이 아프거나 뻣뻣하며, 통증이 머리, 어깨, 위팔로 퍼지기도 합니다.",
      "refs": [
        "c9",
        "c1"
      ]
    },
    {
      "text": "근막통증에서는 근육의 압통(눌렀을 때의 통증), 관절 가동범위 감소, 수면 장애 등이 함께 나타난다고 보고되었습니다.",
      "refs": [
        "c6"
      ]
    },
    {
      "text": "후관절 통증은 주로 한쪽에 나타나고 어깨를 넘어 퍼지는 경우가 드물며, 목을 돌리거나 옆으로 기울이거나 뒤로 젖힐 때 아픈 경우가 많습니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "손가락 저림이나 팔의 차가운 느낌 같은 증상이 함께 있으면 다른 문제의 가능성이 있어 진료를 받아야 합니다.",
      "refs": [
        "c1"
      ]
    }
  ],
  causes: [
    {
      "text": "목이 불편한 자세로 잠든 경우나 책상에 오래 앉아 있는 것 같은 잘못된 자세는 목 통증의 흔한 원인입니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "신경 압박과, 교통사고나 낙상으로 생기는 편타손상(목이 갑자기 앞뒤로 꺾이는 손상) 같은 외상도 목 통증의 원인입니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "근막통증을 일으키거나 오래 가게 하는 요인으로 외상, 척추 질환, 반복적인 부담, 자세 이상, 체력 저하가 꼽히며, 이런 요인을 해결하지 않으면 증상이 이어질 수 있습니다.",
      "refs": [
        "c6"
      ]
    },
    {
      "text": "후관절에서 오는 통증은 목 디스크 등 다른 질환과 구분해야 하며, 영상 검사 결과와 증상의 연관성이 낮아 원인을 판단하기 어려울 수 있습니다. 퇴행성 변화가 생기는 정확한 원리는 아직 완전히 밝혀지지 않았습니다.",
      "refs": [
        "c9"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "의료진은 목과 어깨를 진찰하고 반사와 걸음걸이 등을 확인하며, 증상에 따라 X선이나 다른 영상 검사를 합니다.",
      "refs": [
        "c2"
      ]
    },
    {
      "text": "후관절 통증에서는 근육 압통, 후관절 부위 압통, 목을 젖히거나 돌릴 때의 통증이 흔한 진찰 소견이며, 신경학적 이상이 없는지도 확인합니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "후관절 통증은 영상 검사 결과와 증상의 연관성이 낮아 영상만으로는 진단하기 어렵습니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "후관절이 통증의 원인인지 확인하는 주된 방법은 국소마취제를 이용한 내측지 진단 차단(후관절에 분포하는 가는 신경가지를 마취하는 검사)이며, 통증이 50% 이상 줄면 양성으로 봅니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "근막통증증후군은 확립된 진단 기준이 없으며, 전기생리 검사 등은 비용과 시간 때문에 일상 진료에서 쓰기 어렵다고 알려져 있습니다.",
      "refs": [
        "c6"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "대부분의 목 통증은 몇 주 안에 좋아지며, 몇 주가 지나도 낫지 않으면 진료를 받아야 합니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "활동을 이어가며 일상생활로 차차 돌아가는 것이 회복에 도움이 됩니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "운동의 단기 효과는 비교적 일관되게 보고되지만, 중장기 효과는 연구마다 다르거나 차이가 없다고 보고되었습니다.",
      "refs": [
        "c3"
      ]
    },
    {
      "text": "근막통증은 원인이 되는 요인을 바로잡지 않으면 트리거포인트가 다시 활성화되어 증상이 이어질 수 있습니다.",
      "refs": [
        "c6"
      ]
    }
  ],
  redFlags: [
    {
      "text": "열이 나거나, 밤에 식은땀(야간 발한)이 나거나, 이유 없이 체중이 줄거나, 암을 앓은 적이 있는 경우에는 감염이나 악성 질환 등을 확인하기 위한 평가가 필요합니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "팔이나 다리의 근력 약화, 반사 변화, 감각 소실 같은 신경학적 증상이 있으면 척수병증(척수가 눌려 생기는 병) 등을 확인하는 평가가 필요하므로 즉시 의료기관을 방문하시기 바랍니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "연하곤란(삼킴 곤란), 계속되는 기침, 잦은 감염, 구역·구토가 함께 있을 때도 추가 평가가 필요한 경고 증상으로 분류됩니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "손가락 저림이나 팔의 차가운 느낌이 함께 있거나 진통제로 나아지지 않을 때는 진료를 받아야 합니다.",
      "refs": [
        "c1"
      ]
    }
  ],
  treatments: [
    {
      "name": "운동·스트레칭·물리치료",
      "purpose": "목과 어깨 주변 근육의 힘과 관절 가동범위를 회복해 통증과 일상 기능 저하를 줄이는 것을 목표로 합니다.",
      "evidence": "2023년 체계적 문헌고찰 및 메타분석에서는 근력·운동조절 운동, 필라테스, 요가, 중국 전통 운동(태극권 등) 등이 운동하지 않은 경우보다 단기적으로 통증을 줄이는 것으로 보고되었습니다. 다만 어떤 운동이 가장 낫다고 할 만한 차이는 없었고 중장기 효과는 일정하지 않았습니다. 코크란 체계적 문헌고찰에서는 만성 목 통증에서 목·어깨·견갑대(어깨뼈 주위) 근력 및 지구력 운동이 통증과 기능을 개선할 수 있지만 스트레칭만 한 경우에는 뚜렷한 이점이 없었고, 근거의 질이 높지는 않다고 평가했습니다.",
      "refs": [
        "c3",
        "c4",
        "c1"
      ]
    },
    {
      "name": "자세·작업환경 교정",
      "purpose": "오래 같은 자세를 유지하거나 목에 부담을 주는 작업 습관을 줄여 증상이 다시 생길 요인을 낮추는 것입니다.",
      "evidence": "한 자세를 오래 유지하지 않고 바르게 앉는 것이 좋습니다. 다만 사무직 근로자를 대상으로 한 코크란 체계적 문헌고찰(2018)에서 팔 받침대와 대체 마우스를 함께 쓰면 목·어깨 질환을 줄일 수 있다는 중간 정도 수준의 근거가 있었으나 결과가 일관되지 않았습니다. 교육 프로그램은 뚜렷한 효과가 없었고, 포함된 연구 대부분은 편향 위험이 높았습니다.",
      "refs": [
        "c1",
        "c11"
      ]
    },
    {
      "name": "약물(소염진통제·근이완제)",
      "purpose": "통증을 줄여 일상 활동과 운동을 이어가기 쉽게 하는 보조적인 방법입니다.",
      "evidence": "약물의 근거는 대체로 제한적입니다. 2013년 종설(ICON)은 소염진통제와 근이완제 대부분이 낮거나 매우 낮은 수준의 근거라고 보았고, 2025년 종설은 소염진통제가 작은 단기 이점을 보일 수 있으나 마약성 진통제·벤조디아제핀(신경안정제의 한 종류) 등은 신중하게 처방해야 한다고 했습니다. 가벼운 통증에는 아세트아미노펜이나 이부프로펜을 사용할 수 있습니다. 근막통증에서도 먹는 소염진통제의 무작위 임상시험은 부족하다고 정리되어 있습니다.",
      "refs": [
        "c5",
        "c9",
        "c1",
        "c6"
      ]
    },
    {
      "name": "트리거포인트 주사",
      "purpose": "근육 속 압통점(트리거포인트)에 국소 주사를 놓아 근막통증을 줄이는 시술입니다.",
      "evidence": "2023년 메타분석(급성 근막통증, 무작위 임상시험 4건)에서는 약물치료보다 통증 점수를 더 낮추었으나, 연구 수가 적고 연구마다 결과 차이가 커서(이질성) 편향 위험이 있다고 저자들이 밝혔습니다. 2013년 치료 종설에서는 주사와 건침(dry needling, 바늘만 찌르는 치료)의 효과가 비슷하고 주입하는 물질의 종류가 결과에 영향을 주지 않는 것으로 보고되었으며, ICON 종설은 근육 내 리도카인 등의 이점에 대한 근거를 낮거나 매우 낮은 수준으로 평가했습니다. 보툴리눔 독소는 만성 목 통증에서 식염수보다 나은 효과가 없다고 보고되었습니다. 2025년 종설에서는 관절 내 스테로이드·국소마취제 주사와 보툴리눔 독소 주사를 근거 부족으로 권하지 않았습니다.",
      "refs": [
        "c7",
        "c6",
        "c5"
      ]
    },
    {
      "name": "경추 후관절 신경차단·고주파 열응고술",
      "purpose": "후관절에서 오는 통증이 의심될 때 진단 목적의 내측지 차단으로 통증 원인을 확인하고, 반응이 있으면 해당 신경에 고주파 열응고술을 시행하는 방법입니다.",
      "evidence": "2022년 체계적 문헌고찰은 만성 목 통증에서 고주파 열응고술의 장기 근거를 'level II'로 평가했으나, 무작위 임상시험이 소수이고 연구마다 결과 차이가 커서(이질성) 음성 결과를 보인 연구도 있다고 밝혔습니다. 2013년 ICON 종설은 스테로이드를 쓴 내측지 차단이 만성 후관절 통증에서 위약보다 장기적 이점이 없다고 보고했습니다. 2025년 종설에서는 진단 차단에서 통증이 50% 이상 줄고 보존치료에 반응하지 않은 경우 고주파 열응고술을 권했고 6개월 이상 통증이 완화되는 경우가 많다고 했습니다. 다만 내측지 차단 자체는 주로 진단 목적이고, 관절 내 스테로이드 주사는 근거 부족으로 권하지 않았습니다.",
      "refs": [
        "c8",
        "c9",
        "c5"
      ]
    },
    {
      "name": "체외충격파",
      "purpose": "통증 부위에 충격파를 가해 근막통증을 줄이는 것을 목표로 하는, 몸에 칼을 대지 않는(비침습적) 치료입니다.",
      "evidence": "2022년 메타분석(8개 연구, 571명, 대부분 목과 등 위쪽의 근막통증 환자)에서는 충격파가 트리거포인트 주사, 건침 등 다른 치료보다 통증을 더 줄였다고 보고했습니다. 하지만 포함된 연구가 적고 연구마다 결과 차이가 매우 커서(이질성) 추적 기간이 대개 4~6주로 짧아 장기 효과는 알려져 있지 않습니다.",
      "refs": [
        "c10"
      ]
    }
  ],
  surgery: [
    {
      "text": "후관절 통증이 의심되고 진단 차단에서 통증이 50% 이상 줄었으며 보존치료에 반응하지 않는 경우 고주파 열응고술을 고려할 수 있습니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "고주파 열응고술의 장기 근거는 무작위 임상시험이 적고 연구마다 결과 차이가 커서(이질성) 제한적이며, 음성 결과를 보인 연구도 있습니다.",
      "refs": [
        "c8"
      ]
    },
    {
      "text": "신경 증상이 없는 일차성 목 통증에는 수술을 권하지 않습니다.",
      "refs": [
        "c9"
      ]
    },
    {
      "text": "근막통증이 약물과 운동으로 좋아지지 않을 때는 트리거포인트 주사가 선택지가 될 수 있으나, 근거는 연구 수가 적고 한계가 있습니다.",
      "refs": [
        "c7",
        "c6"
      ]
    }
  ],
  selfCare: [
    {
      "text": "목을 계속 움직이고, 목 유연성 운동을 하며, 의사가 권하지 않는 한 목 보조기를 착용하지 않는 것이 좋습니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "한 자세를 오래 유지하지 않고 바르게 앉아 어깨를 뒤로 펴는 것이 도움이 될 수 있습니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "낮고 단단한 베개를 사용하고 엎드려 자지 않는 것이 좋습니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "냉찜질(5분)이나 온찜질(20분)을 수건에 싸서 사용할 수 있습니다.",
      "refs": [
        "c1"
      ]
    },
    {
      "text": "목을 움직이기 어려울 때는 운전이나 자전거처럼 위험할 수 있는 활동을 피해야 합니다.",
      "refs": [
        "c1"
      ]
    }
  ],
  references: [
    {
      "key": "c1",
      "title": "Neck pain",
      "publisher": "NHS (nhs.uk)",
      "url": "https://www.nhs.uk/conditions/neck-pain/",
      "language": "en"
    },
    {
      "key": "c2",
      "title": "Cervical spondylosis: diagnosis",
      "publisher": "NHS (nhs.uk)",
      "url": "https://www.nhs.uk/conditions/cervical-spondylosis/diagnosis/",
      "language": "en"
    },
    {
      "key": "c3",
      "title": "Summarizing the effects of different exercise types in chronic neck pain: a systematic review and meta-analysis of systematic reviews",
      "publisher": "BMC Musculoskeletal Disorders (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10568903",
      "year": 2023,
      "language": "en"
    },
    {
      "key": "c4",
      "title": "Exercises for mechanical neck disorders",
      "publisher": "Cochrane Database of Systematic Reviews (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9508492",
      "year": 2015,
      "language": "en"
    },
    {
      "key": "c5",
      "title": "Pharmacological Interventions Including Medical Injections for Neck Pain: An Overview as Part of the ICON Project",
      "publisher": "Open Orthopaedics Journal (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3802125",
      "year": 2013,
      "language": "en"
    },
    {
      "key": "c6",
      "title": "Myofascial Pain Syndrome: A Treatment Review",
      "publisher": "Pain and Therapy (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4107879",
      "year": 2013,
      "language": "en"
    },
    {
      "key": "c7",
      "title": "Trigger Point Injections Versus Medical Management for Acute Myofascial Pain: A Systematic Review and Meta-Analysis",
      "publisher": "Cureus (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10497070/",
      "year": 2023,
      "language": "en"
    },
    {
      "key": "c8",
      "title": "A Systematic Review and Meta-analysis of the Effectiveness of Radiofrequency Neurotomy in Managing Chronic Neck Pain",
      "publisher": "Pain and Therapy (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9686245",
      "year": 2022,
      "language": "en"
    },
    {
      "key": "c9",
      "title": "Cervical facet pain: Degenerative alterations and whiplash-associated disorder",
      "publisher": "Pain Practice (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11756046",
      "year": 2025,
      "language": "en"
    },
    {
      "key": "c10",
      "title": "Efficacy of extracorporeal shock waves in the treatment of myofascial pain syndrome: a systematic review and meta-analysis of controlled clinical studies",
      "publisher": "Annals of Translational Medicine (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8908187",
      "year": 2022,
      "language": "en"
    },
    {
      "key": "c11",
      "title": "Ergonomic interventions for preventing work-related musculoskeletal disorders of the upper limb and neck among office workers",
      "publisher": "Cochrane Database of Systematic Reviews",
      "url": "https://www.cochrane.org/CD008570/OCCHEALTH_ergonomic-interventions-preventing-work-related-musculoskeletal-disorders-upper-limb-and-neck-among",
      "year": 2018,
      "language": "en"
    }
  ],
};
