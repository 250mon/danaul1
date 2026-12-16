import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) is copied from
// app/joint/page.tsx (shoulder section) - keep them in step. General medical sections come from
// sources that were opened and checked (see `references`); wording is draft
// until the physician reviews it.
export const shoulder: Condition = {
  slug: "shoulder",
  name: "어깨 질환 (오십견·회전근개 질환)",
  nameEn: "Frozen Shoulder & Rotator Cuff Disease",
  clinic: { path: "/joint", name: "관절 클리닉", anchor: "shoulder" },
  published: true,
  modified: "2026-12-15",
  description:
    "오십견과 회전근개 질환의 원인, 진단, 경과, 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "회전근질환은 어깨를 움직이는 힘줄이 붓고 손상된 상태이며, 오십견(유착성 관절낭염)은 관절막이 굳어 움직임이 제한되는 질환입니다. 두 질환은 증상이 유사하여 정확한 감별 진단이 필수적입니다. 광진구 다나을신경외과의원은 수술에 앞서 보존적 치료를 먼저 시행합니다.",
  symptoms: [
    "팔을 위로 들어올리거나 뒤로 젖히기가 힘들다 (오십견).",
    "특정 각도에서 심한 통증이 있고 팔에 힘이 빠진다 (회전근질환).",
    "밤에 어깨 통증이 심해 잠을 설치는 경우가 많다 (야간통).",
    "어깨가 굳어 옷을 입고 벗기가 불편하다."
  ],
  clinicTreatments: [
    {
      "name": "초음파 유도 주사"
    },
    {
      "name": "인대 강화 주사"
    },
    {
      "name": "체외충격파"
    }
  ],
  headings: {
    "clinic": "다나을신경외과의 치료",
    "treatments": "치료의 종류와 근거"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "오십견(유착성 관절낭염)의 정확한 원인은 완전히 밝혀지지 않았으며, 주로 40-60세에 생기고 여성에서 더 흔합니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "오십견은 당뇨병, 갑상선 질환, 파킨슨병, 심장 질환과 관련이 있고, 수술이나 골절 후 어깨를 오래 움직이지 못한 경우에도 생길 수 있습니다. 당뇨병이 있으면 관절이 뻣뻣해지는 강직이 더 심하고 오래갈 수 있습니다.",
      "refs": [
        "h1",
        "h3"
      ]
    },
    {
      "text": "회전근개 파열은 갑작스러운 외상(넘어지며 팔을 짚거나 무거운 물건을 급히 드는 경우)과 점진적인 퇴행성 변화로 생기며, 대부분은 퇴행성입니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "회전근개 질환의 위험은 40세 이후 나이가 들수록 높아지고, 팔을 머리 위로 반복해 쓰는 운동이나 직업(페인트공, 목수, 투수 등)도 위험 요인입니다.",
      "refs": [
        "h2",
        "h10"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "오십견과 회전근개 질환 모두 증상과 병력을 묻고 어깨 움직임을 검사하는 것에서 시작합니다. 오십견에서는 스스로 움직일 때(능동)와 의료진이 움직일 때(수동) 모두 관절 가동범위(관절을 움직일 수 있는 범위)가 줄어든다는 점이 특징입니다.",
      "refs": [
        "h1",
        "h2"
      ]
    },
    {
      "text": "회전근개 질환에서는 압통(눌렀을 때의 통증), 가동범위, 근력을 확인하고, 목 신경 문제 등 다른 원인을 구별하기 위해 목 검사를 함께 하기도 합니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "X선은 뼈를 보여 주므로 힘줄 문제가 있어도 정상으로 보일 수 있으며, 관절염 같은 다른 원인을 가려내는 데 사용합니다.",
      "refs": [
        "h1",
        "h2"
      ]
    },
    {
      "text": "MRI나 초음파로 회전근개 힘줄의 파열 위치와 크기를 확인합니다. 오십견 진단에는 필수가 아니며 회전근개 파열 같은 연부조직 문제를 확인할 때 사용합니다.",
      "refs": [
        "h1",
        "h2"
      ]
    },
    {
      "text": "회전근개 질환에서는 팔을 들거나 손을 등 뒤로 할 때 통증이 심해지고 밤 통증이 있을 수 있으며, 팔을 완전히 올리면 통증이 줄기도 합니다.",
      "refs": [
        "h10"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "오십견은 대개 수술 없이 시간이 지나며 좋아지지만 완전 회복에 최대 3년까지 걸릴 수 있고 재발할 수 있습니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "오십견은 통증과 가동범위 감소가 진행되는 '동결기'(약 6주-9개월), 통증은 줄지만 강직이 남는 '강직기'(약 4-6개월), 움직임이 서서히 회복되는 '해빙기'(약 6개월-2년)로 나뉩니다. 이 단계 구분은 오십견에 해당하며 회전근개 질환에는 적용되지 않습니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "오십견은 수개월에서 수년 지속될 수 있지만 통증과 강직은 대개 결국 사라집니다.",
      "refs": [
        "h3"
      ]
    },
    {
      "text": "회전근개 파열은 대부분 저절로 아물지 않지만, 다른 근육과 힘줄이 보완해 수술 없이 좋은 기능을 회복하는 사람도 많습니다. 반면 계속 사용하거나 재손상이 있으면 파열이 커질 수 있습니다.",
      "refs": [
        "h2"
      ]
    }
  ],
  redFlags: [
    {
      "text": "회전근개 질환에서 넘어지거나 다친 직후 '뚝' 소리와 함께 팔에 갑자기 힘이 빠지거나 심한 통증이 생기면 급성 파열일 수 있어 진료가 필요합니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "통증이 점점 심해지고 팔 힘이 떨어지는 경우 파열이 커졌을 수 있으므로 진료가 필요합니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "어깨 통증과 강직이 계속되거나, 통증이 심해 팔과 어깨를 움직이기 어려우면 진료를 받아야 합니다.",
      "refs": [
        "h3"
      ]
    }
  ],
  treatments: [
    {
      "name": "약물치료(소염진통제 등)",
      "purpose": "어깨 통증과 부기를 줄여 일상 활동과 운동을 이어가기 쉽게 하는 것이 목적입니다.",
      "evidence": "오십견과 회전근개 파열 모두에서 이부프로펜 같은 소염진통제가 통증과 부기를 줄일 수 있습니다. 오십견에서는 먼저 아세트아미노펜을 쓰고, 효과가 없으면 먹는 소염진통제를 시도해 볼 수 있으며 더 강한 진통제는 부작용 때문에 대개 짧게 씁니다.",
      "refs": [
        "h1",
        "h2",
        "h3"
      ]
    },
    {
      "name": "운동·스트레칭·물리치료",
      "purpose": "오십견에서는 굳은 관절의 움직임 범위를 되찾고, 회전근개 질환에서는 어깨를 지지하는 근육을 강화하는 것이 목적입니다.",
      "evidence": "오십견의 물리치료로는 스트레칭과 관절 가동 운동을, 회전근개 파열에서는 근력 강화와 스트레칭을 시행하며 시작 전 의료진과 상의합니다. 오십견에서 물리치료는 보통 최소 6주 이상 이어지며, 무리한 운동은 통증을 키울 수 있습니다. 2025년 체계적 문헌고찰(무작위 임상시험 13편)에서는 회전근개 관련 어깨 통증에 어깨에 맞춘 운동의 효과가 작거나 중간 정도였고, 일반 운동이나 일반적인 물리치료보다 분명히 낫다고 결론짓지는 못했습니다.",
      "refs": [
        "h1",
        "h2",
        "h3",
        "h9"
      ]
    },
    {
      "name": "스테로이드 관절(어깨) 주사",
      "purpose": "염증을 가라앉혀 통증을 줄이고 운동치료를 받기 쉽게 하는 것이 목적입니다.",
      "evidence": "오십견에서 2020년 메타분석에서는 12주 이내 단기에는 통증, 기능, 가동범위 면에서 이점이 가장 뚜렷했지만 4-6개월에는 대부분 차이가 줄었고 1년 이후 자료는 분석하기에 충분하지 않았습니다. 2014년 종설에서도 첫 6주의 빠른 통증 완화는 있으나 장기 결과는 다른 치료나 위약(가짜 약)과 비슷했습니다. 회전근개 파열에서는 평균 약 67%의 환자에서 3개월 이상 통증이 완화되었지만 지속 기간은 예측하기 어렵고 반복 주사는 위험이 있습니다. 초음파 유도에 대해서는 2011년 소규모 연구 2편(101명)에서 6주 시점의 호전이 더 컸다는 보고가 있으나 근거가 제한적이어서 추가 연구가 필요하며, 2014년 종설에서도 영상 유도의 추가 이점은 더 평가가 필요합니다.",
      "refs": [
        "h4",
        "h5",
        "h2",
        "h6"
      ]
    },
    {
      "name": "체외충격파(ESWT)",
      "purpose": "충격파 에너지를 어깨 힘줄 부위에 전달해 통증을 줄이고 기능을 개선하려는 비수술적 치료입니다.",
      "evidence": "연구는 주로 석회성 건염(힘줄에 칼슘이 침착된 경우)에 집중되어 있습니다. 2014년 메타분석(무작위 임상시험 5편, 359명)에서는 고에너지 충격파가 저에너지보다 3개월 시점의 기능 점수와 석회 흡수 측면에서 유리했지만, 연구 수가 적고 일부는 질이 낮았습니다. 석회가 없는 회전근개 건병증(힘줄 질환)에서는 2024년 종설에서 통증 완화에 대한 근거는 제한적이었고 연구 간 결과 차이가 컸습니다.",
      "refs": [
        "h7",
        "h8"
      ]
    }
  ],
  surgery: [
    {
      "text": "오십견: 물리치료 등 보존적 치료로 호전되지 않을 때 고려하며, 보통 강직기에 시행합니다. 마취 상태에서 어깨를 움직여 굳은 관절낭을 늘리거나, 관절내시경으로 조여 있는 관절낭을 절개하며, 두 방법을 함께 쓰기도 합니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "오십견 수술 후에도 움직임 유지를 위한 물리치료가 필요하고 회복에 약 6주-3개월이 걸립니다. 대체로 결과가 좋지만 일부는 강직이 남을 수 있고 당뇨병 환자에서 더 흔합니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "회전근개 파열: 비수술 치료 후에도 통증이 지속될 때 고려하며, 증상이 6-12개월 지속되거나 3cm가 넘는 큰 파열이면서 주변 조직 상태가 좋은 경우, 뚜렷한 근력 약화, 최근의 급성 손상, 활동량이 많은 경우 등이 수술을 논의하는 요소입니다. 보통 힘줄을 위팔뼈에 다시 붙입니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "회전근개가 완전히 파열되어 기능 장애가 있거나 약물·운동치료로 호전되지 않을 때 수술이 필요할 수 있고, 관절내시경으로 시행할 수 있습니다.",
      "refs": [
        "h10"
      ]
    }
  ],
  selfCare: [
    {
      "text": "회전근개 질환에서는 통증을 일으키는 동작과 팔을 머리 위로 올리는 활동을 줄이고, 아픈 쪽으로 눕는 자세가 불편하면 피합니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "오십견에서는 어깨를 계속 움직이되 무리한 운동은 피하고, 처방받은 운동 계획을 따르며, 수건으로 감싼 온열 팩을 한 번에 20분까지 사용할 수 있습니다.",
      "refs": [
        "h3"
      ]
    },
    {
      "text": "운동은 시작 전에 의사나 물리치료사와 횟수와 방법을 확인하는 것이 안전합니다.",
      "refs": [
        "h1",
        "h2"
      ]
    },
    {
      "text": "당뇨병이 있다면 혈당 관리가 오십견 회복에 도움이 될 수 있고, 정기 검진을 받는 것이 좋습니다.",
      "refs": [
        "h1",
        "h3"
      ]
    }
  ],
  references: [
    {
      "key": "h1",
      "title": "Frozen Shoulder (Adhesive Capsulitis)",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/frozen-shoulder/",
      "language": "en"
    },
    {
      "key": "h2",
      "title": "Rotator Cuff Tears",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/rotator-cuff-tears/",
      "language": "en"
    },
    {
      "key": "h3",
      "title": "Frozen shoulder",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/frozen-shoulder/",
      "language": "en"
    },
    {
      "key": "h4",
      "title": "Comparison of Treatments for Frozen Shoulder: A Systematic Review and Meta-analysis",
      "publisher": "JAMA Network Open",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7745103",
      "year": 2020,
      "language": "en"
    },
    {
      "key": "h5",
      "title": "Glenohumeral corticosteroid injections in adhesive capsulitis: a systematic search and review",
      "publisher": "PM&R",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4268082",
      "year": 2014,
      "language": "en"
    },
    {
      "key": "h6",
      "title": "Image-guided versus blind corticosteroid injections in adults with shoulder pain: A systematic review",
      "publisher": "BMC Musculoskeletal Disorders",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3135580",
      "year": 2011,
      "language": "en"
    },
    {
      "key": "h7",
      "title": "High-energy Versus Low-energy Extracorporeal Shock Wave Therapy for Calcifying Tendinitis of the Shoulder: Which is Superior? A Meta-analysis",
      "publisher": "Clinical Orthopaedics and Related Research",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4117900",
      "year": 2014,
      "language": "en"
    },
    {
      "key": "h8",
      "title": "Effect of extracorporeal shockwave therapy for rotator cuff tendinopathy: a systematic review and meta-analysis",
      "publisher": "BMC Musculoskeletal Disorders",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11069249/",
      "year": 2024,
      "language": "en"
    },
    {
      "key": "h9",
      "title": "Specific modes of exercise to improve rotator cuff-related shoulder pain: systematic review and meta-analysis",
      "publisher": "Frontiers in Bioengineering and Biotechnology",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12011739/",
      "year": 2025,
      "language": "en"
    },
    {
      "key": "h10",
      "title": "회전근개 증후군",
      "publisher": "서울아산병원 질환백과",
      "url": "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseDetail.do?contentId=31569",
      "language": "ko"
    }
  ],
};
