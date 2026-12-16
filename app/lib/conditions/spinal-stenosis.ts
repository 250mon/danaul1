import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) is copied from
// app/spine/page.tsx (stenosis section) - keep them in step. General medical sections come from
// sources that were opened and checked (see `references`); wording is draft
// until the physician reviews it.
export const spinalStenosis: Condition = {
  slug: "spinal-stenosis",
  name: "척추관협착증",
  nameEn: "Lumbar Spinal Stenosis",
  clinic: { path: "/spine", name: "척추 클리닉", anchor: "stenosis" },
  published: true,
  modified: "2026-12-15",
  description:
    "척추관협착증의 원인, 진단, 경과, 비수술 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "척추관협착증은 척추 신경이 지나가는 통로인 척추관이 좁아져 신경을 압박하는 질환입니다. 주로 노화로 인한 퇴행성 변화로 발생하며, 걸을 때 다리가 터질 듯 아픈 것이 특징입니다. 광진구 다나을신경외과의원은 신경차단술·물리치료·체외충격파 등 비수술 치료를 우선합니다.",
  symptoms: [
    "걸을 때 다리가 저리고 아파서 쉬어야 한다 (간헐적 파행).",
    "허리를 펴면 아프고 굽히면 편하다.",
    "밤에 종아리가 많이 아프다.",
    "허리 디스크와 달리 누워서 다리를 들어올리기는 쉽다."
  ],
  clinicTreatments: [
    {
      "name": "신경차단술"
    },
    {
      "name": "물리치료"
    },
    {
      "name": "체외충격파"
    }
  ],
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "가장 흔한 원인은 퇴행성 변화입니다. 디스크가 마르고 높이가 줄면서 후관절에 부담이 늘고 관절염과 골극(뼈 돌기)이 생기며, 인대가 두꺼워져 척추관이 좁아집니다.",
      "refs": [
        "s1",
        "s3"
      ]
    },
    {
      "text": "주로 50세 이상, 특히 60세 이상 성인에서 흔합니다.",
      "refs": [
        "s1",
        "s2",
        "s3"
      ]
    },
    {
      "text": "태어날 때부터 척추관이 좁은 경우에는 퇴행성 변화가 더 이른 시기에 증상으로 나타날 수 있습니다.",
      "refs": [
        "s1",
        "s2"
      ]
    },
    {
      "text": "척추 손상이나 관절염, 척추측만증 같은 질환도 협착의 원인이 될 수 있습니다.",
      "refs": [
        "s2"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "증상의 양상과 병력을 묻고 진찰합니다. 서 있거나 걸을 때 엉덩이·다리가 아프고 앉거나 앞으로 숙이면 나아지는 것이 특징적인 단서입니다.",
      "refs": [
        "s1",
        "s3"
      ]
    },
    {
      "text": "X선 검사로 디스크 높이 감소와 골극을 확인하고, 앞으로 굽힌 상태와 뒤로 젖힌 상태에서 찍으면 척추 불안정(전방전위증) 여부도 볼 수 있습니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "MRI는 신경과 디스크 등 연부조직을 보여주며, 척추관의 크기를 평가하는 데 권장하는 검사입니다.",
      "refs": [
        "s1",
        "s3"
      ]
    },
    {
      "text": "CT는 뼈 구조를 더 자세히 보여주며, 필요하면 조영제를 사용하는 CT 척수조영술로 신경 압박을 확인합니다.",
      "refs": [
        "s1"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "증상은 대개 서서히 진행하며, 몇 년에 걸쳐 좋아졌다 나빠지기를 반복할 수 있고, 일부는 증상이 없을 수도 있습니다.",
      "refs": [
        "s3",
        "s2"
      ]
    },
    {
      "text": "비수술 치료는 좁아진 척추관 자체를 되돌리지는 못하지만 증상을 줄이는 데 도움이 될 수 있습니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "감압술만 시행한 경우 건강한 환자는 대개 며칠 내 퇴원하고 몇 주 안에 일상 활동으로 돌아가며, 대부분 좋은 결과를 보이고 다리 통증이 허리 통증보다 더 잘 호전되는 경향이 있습니다.",
      "refs": [
        "s1"
      ]
    }
  ],
  redFlags: [
    {
      "text": "회음부(생식기·항문 주변)의 감각이 둔해지거나 없어지면 즉시 진료를 받아야 합니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "대소변을 조절하기 어려워지면 마미증후군일 수 있는 응급 상황이므로 바로 응급 진료가 필요합니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "다리에 힘이 빠지거나 발목을 위로 젖히지 못해 발끝이 처지는 증상(족하수)이 있으면 진료를 받으세요. 다리 힘이 빠져 걷지 못할 정도라면 응급 수술이 필요할 수 있습니다.",
      "refs": [
        "s1"
      ]
    }
  ],
  treatments: [
    {
      "name": "약물치료",
      "purpose": "염증성 통증과 불편감을 줄여 일상 활동을 돕기 위해 소염진통제 등을 사용합니다.",
      "evidence": "소염진통제(NSAIDs)는 통증과 염증을 줄이는 데 사용하며 위궤양·신장 문제 같은 위험이 있어 단기간 신중히 사용합니다. 다만 약물이 협착 자체를 되돌리지는 못합니다.",
      "refs": [
        "s1",
        "s3"
      ]
    },
    {
      "name": "운동·물리치료",
      "purpose": "스트레칭과 코어·허리 근력 운동으로 증상을 완화하고 기능을 유지하는 것을 목표로 합니다.",
      "evidence": "운동 중심의 복합 물리치료가 비수술 치료의 1차 치료로 권고되며, 초음파·TENS·열치료 같은 기구 치료는 운동에 추가해도 이점이 없다고 평가됩니다. 다만 고품질 무작위 임상시험으로 효과가 입증된 비수술 치료는 많지 않다는 평가도 있습니다.",
      "refs": [
        "s1",
        "s3",
        "s4"
      ]
    },
    {
      "name": "경막외 스테로이드 주사(신경차단술)",
      "purpose": "신경 주변의 염증을 줄여 통증과 저림을 일시적으로 완화하기 위해 시행합니다.",
      "evidence": "단기 치료로 고려할 수 있으며 일부 무작위 임상시험에서 단기간 통증과 기능의 완만한 호전이 보고되었습니다. 29명을 대상으로 한 무작위 임상시험에서는 주사군이 2주 시점에 대조군보다 더 호전되었고 6개월까지 물리치료군과 비슷한 개선을 보였습니다. 10편(1,010명)을 분석한 2015년 메타분석에서 스테로이드와 국소마취제를 함께 쓴 주사는 단기와 장기 모두에서 일정한 이점이 있었으나, 국소마취제 단독보다 낫다는 근거는 미미했습니다. 주사는 통증과 저림을 줄이지만 근력 저하는 호전시키지 못하고, 연간 횟수에 제한이 있으며, 국소마취제에 스테로이드를 추가했을 때의 이점은 확인되지 않았다는 평가도 있어 근거는 제한적입니다.",
      "refs": [
        "s1",
        "s3",
        "s4",
        "p9",
        "p10"
      ]
    }
  ],
  surgery: [
    {
      "text": "통증, 근력 저하, 오래 걷기 어려움 등으로 삶의 질이 크게 떨어진 경우 수술을 고려할 수 있습니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "비수술 치료로 호전되지 않을 때 수술을 고려할 수 있으며, 시기는 증상의 정도와 상황에 따라 의료진과 상의해 정합니다. 일부 상황에서는 더 일찍 수술을 논의하기도 합니다.",
      "refs": [
        "s3",
        "s4"
      ]
    },
    {
      "text": "감압술(후궁절제술)은 신경을 누르는 뼈, 골극, 인대를 제거해 신경 압박을 풀어 통증을 줄이고 기능을 개선하는 것을 목표로 합니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "관절염으로 척추가 불안정한 경우에는 감압술에 척추 고정술을 함께 시행하기도 합니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "수술에는 경막 손상, 신경 손상, 감염, 증상 재발이나 추가 수술 같은 위험도 있어 이점과 위험을 함께 따져 결정합니다.",
      "refs": [
        "s1"
      ]
    }
  ],
  selfCare: [
    {
      "text": "앞으로 살짝 숙이거나 앉으면 증상이 가라앉는 경우가 많으며, 오래 서 있거나 걷는 것은 피하는 것이 도움이 될 수 있습니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "실내 자전거나 쇼핑카트를 짚고 걷기처럼 앞으로 약간 숙인 자세로 하는 활동은 비교적 잘 견디는 경우가 있습니다.",
      "refs": [
        "s1"
      ]
    },
    {
      "text": "안내받은 스트레칭과 코어 근력 운동을 꾸준히 따라 하는 것이 좋습니다.",
      "refs": [
        "s1",
        "s4"
      ]
    },
    {
      "text": "소염진통제는 단기간 주의해서 사용하고, 속쓰림이나 위통이 있으면 의료진에게 알리세요.",
      "refs": [
        "s1"
      ]
    }
  ],
  references: [
    {
      "key": "s1",
      "title": "Lumbar Spinal Stenosis",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/lumbar-spinal-stenosis/",
      "language": "en"
    },
    {
      "key": "s2",
      "title": "Spinal Stenosis",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/spinalstenosis.html",
      "language": "en"
    },
    {
      "key": "s3",
      "title": "Lumbar Spinal Stenosis: Diagnosis and Management",
      "publisher": "American Family Physician",
      "url": "https://www.aafp.org/pubs/afp/issues/2024/0400/lumbar-spinal-stenosis.html",
      "year": 2024,
      "language": "en"
    },
    {
      "key": "s4",
      "title": "Conservative Treatment and Percutaneous Pain Relief Techniques in Patients with Lumbar Spinal Stenosis: WFNS Spine Committee Recommendations",
      "publisher": "World Neurosurgery: X (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7322792",
      "year": 2020,
      "language": "en"
    },
    {
      "key": "p9",
      "title": "Effectiveness of physical therapy and epidural steroid injections in lumbar spinal stenosis",
      "publisher": "Spine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19404172/",
      "year": 2009,
      "language": "en"
    },
    {
      "key": "p10",
      "title": "Steroid for epidural injection in spinal stenosis: a systematic review and meta-analysis",
      "publisher": "Drug Design, Development and Therapy",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25678775/",
      "year": 2015,
      "language": "en"
    }
  ],
};
