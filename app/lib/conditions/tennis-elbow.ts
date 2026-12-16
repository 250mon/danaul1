import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: the physician (chat, 2026-12-16).
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const tennisElbow: Condition = {
  slug: "tennis-elbow",
  name: "테니스 엘보 (외측상과염)",
  nameEn: "Lateral Epicondylitis (Tennis Elbow)",
  clinic: { path: "/joint", name: "관절 클리닉" },
  published: true,
  modified: "2026-12-16",
  description:
    "테니스 엘보(외측상과염)의 원인, 진단, 경과, 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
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
      "text": "테니스 엘보(외측상과염)는 팔꿈치 바깥쪽 힘줄이 반복 사용으로 손상되어 통증이 생기는 상태입니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "테니스를 치는 사람에게만 생기는 병은 아니며, 한 종설에 따르면 테니스 엘보로 병원을 찾는 환자 중 실제 테니스를 치는 사람은 5~10%에 그칩니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "팔꿈치 바깥쪽의 통증이나 화끈거림이 가장 대표적이며, 증상은 서서히 나타납니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "물건을 쥐거나 들어 올릴 때, 손목을 움직일 때 통증이 심해질 수 있습니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "악력이 약해지거나 밤에 통증이 느껴질 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "팔꿈치 압통(눌렀을 때의 통증)이나 붓기, 팔을 완전히 펴기 어려운 증상이 동반될 수 있습니다.",
      "refs": [
        "e2"
      ]
    }
  ],
  causes: [
    {
      "text": "손목을 펴는 근육의 힘줄(단요측수근신근)이 반복 사용으로 팔꿈치 바깥쪽 뼈 부착부에서 미세하게 손상되는 것이 주된 발생 원리입니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "손목과 전완을 반복해서 쥐고 비트는 동작이 원인이 될 수 있으며, 컴퓨터 작업, 드라이버 사용, 악기 연주, 라켓 운동 등이 예로 꼽힙니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "페인트공, 배관공, 목수, 요리사 등 전완을 반복적으로 강하게 쓰는 직업에서 흔합니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "주로 30~50대(영국 국민보건서비스(NHS)는 35~54세)에서 많이 나타납니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "라켓 운동에서는 부적절한 스트로크 자세나 장비가 관련될 수 있고, 뚜렷한 반복 손상 없이 생기는 경우도 있습니다.",
      "refs": [
        "e1"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "진료실에서 팔꿈치 바깥쪽 뼈 부위를 눌러 보고, 손목과 손가락을 저항에 맞서 펴게 하는 검사를 합니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "X선은 팔꿈치 관절염 같은 다른 원인을 확인하는 데 사용됩니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "MRI는 힘줄 손상 정도를 보거나 다른 문제를 가려내기 위해 시행할 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "신경 압박이 의심되면 근전도 검사를 할 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "목 디스크나 관절염, 팔꿈치 부위 신경 압박도 비슷한 팔 통증을 일으킬 수 있어 다른 질환과 구별하는 감별이 필요합니다.",
      "refs": [
        "e1"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "통증은 보통 가볍게 시작해 수 주에서 수개월에 걸쳐 서서히 심해질 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "대개 휴식으로 좋아지지만 1년 이상 지속되기도 합니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "한 종설에서는 약 80%의 환자가 1년 시점에 증상이 호전되거나 해소되는 것으로 나타났습니다.",
      "refs": [
        "e3"
      ]
    },
    {
      "text": "비수술 치료로 약 80~95%에서 호전됩니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "육체노동, 주로 쓰는 손에 생긴 경우, 증상 기간이 긴 경우 등은 경과가 나쁜 것과 관련이 있다고 보고되었습니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  redFlags: [
    {
      "text": "휴식과 자가 관리를 2주 이상 했는데도 팔꿈치 통증이 남아 있으면 진료를 받아 보는 것이 좋습니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "팔 통증과 함께 목 통증이 있거나 손·팔의 저림 등 신경 증상이 있으면 목이나 신경 문제가 원인일 수 있어 진찰이 필요합니다.",
      "refs": [
        "e1"
      ]
    }
  ],
  treatments: [
    {
      "name": "활동 조절·휴식과 보조기",
      "purpose": "팔꿈치 바깥쪽 힘줄에 가해지는 반복 부담을 줄여 통증을 가라앉히는 것을 목표로 합니다.",
      "evidence": "증상을 일으키는 활동을 몇 주간 줄이고 보조기(스트랩)를 쓸 수 있습니다. 다만 한 종설에서는 전완 스트랩이 6주에는 일상 활동을 개선했으나 6개월과 1년 시점에는 차이가 없어져, 장기 효과는 확실하지 않습니다.",
      "refs": [
        "e1",
        "e2",
        "e3"
      ]
    },
    {
      "name": "운동·물리치료",
      "purpose": "전완 근육의 스트레칭과 근력 운동으로 힘줄의 기능을 회복하도록 돕는 치료입니다.",
      "evidence": "스트레칭·근력 운동을 포함한 물리치료가 비수술 치료로 쓰입니다. 반면 캐나다 어깨·팔꿈치 학회의 2022년 성명서(메타분석 기반)는 편심성 강화(근육이 늘어나면서 힘을 쓰는 운동)를 포함한 운동 중심 물리치료가 치료를 하지 않은 경우와 통증·기능에서 비슷했다고 하여(근거 수준 낮음~중간), 효과에 대한 의견이 일치하지 않습니다. 또 다른 종설에서도 장기적으로 물리치료의 이점을 보인 연구가 많지 않았습니다.",
      "refs": [
        "e1",
        "e2",
        "e3",
        "e4"
      ]
    },
    {
      "name": "약물치료(소염진통제)",
      "purpose": "통증과 염증 증상을 줄이기 위해 사용합니다.",
      "evidence": "아세트아미노펜이나 이부프로펜·나프록센 같은 소염진통제, 소염 겔을 쓸 수 있고 필요 시 소염진통제를 복용합니다. 한 종설에서는 바르는 소염진통제가 단기 통증에서 위약보다 나았으나 근거 수준이 낮고, 먹는 소염진통제는 결과가 엇갈리며 전반적으로 자료가 제한적이었습니다.",
      "refs": [
        "e1",
        "e2",
        "e3"
      ]
    },
    {
      "name": "스테로이드 주사",
      "purpose": "힘줄 주변에 주사해 통증을 줄이려는 치료입니다.",
      "evidence": "한 종설은 4주 시점에 통증이 호전된 환자가 92%로 소염진통제 단독(57%)보다 많았지만 8주 이후에는 위약과 차이가 없었고, 한 임상시험에서는 1년째 재발이 72%로 물리치료군(8%)보다 높았습니다. 캐나다 학회 성명서는 1년 이내 통증·기능이 위약과 비슷하다고 보았습니다(근거 수준 낮음). 과도하게 사용하면 힘줄 부착부가 약해질 수 있어 매우 신중하게, 제한적으로 사용해야 합니다.",
      "refs": [
        "e1",
        "e3",
        "e4"
      ]
    },
    {
      "name": "자가혈 혈소판풍부혈장(PRP) 주사",
      "purpose": "본인의 혈액에서 혈소판을 농축해 힘줄 부위에 주입하는 치료입니다.",
      "evidence": "연구 결과가 엇갈립니다. 만성 테니스 엘보 환자 230명을 대상으로 한 이중맹검(환자와 의료진 모두 어떤 치료인지 모르는 방식) 다기관 임상시험에서는 PRP(혈소판풍부혈장)군의 통증이 개선된 정도(통증 점수 감소율)가 12주에 55.1%로 대조군(47.4%)과 차이가 없었지만 24주에는 71.5%로 대조군(56.1%)보다 컸습니다. 스테로이드 주사와 비교한 이중맹검 임상시험에서는 PRP 쪽이 추적 기간 동안 더 나은 결과를 보였다는 보고가 있습니다. 한편 119명을 PRP, 자가혈, 식염수로 나눈 위약 대조 임상시험에서는 52주 시점의 통증과 기능에 임상적으로 의미 있는 차이가 없었습니다(PRP와 식염수의 통증 점수 차 -0.2점). 2014년 체계적 문헌고찰은 무작위 임상시험 6편을 분석해 만성 외측 상과염에서 PRP 주사가 효과가 없다고 볼 만한 강한 근거가 있다고 결론지었고, 2019년 메타분석 9편을 다시 검토한 연구는 스테로이드 주사가 단기(수 주 이내)에, 자가혈·PRP가 중기(12~26주)에 가장 효과적이었다고 정리했습니다. PRP는 제조 방식과 주사 방법이 연구마다 달라 결과를 직접 비교하기 어렵습니다.",
      "refs": [
        "p1",
        "p2",
        "p3",
        "p4",
        "p5"
      ]
    },
    {
      "name": "체외충격파치료(ESWT)",
      "purpose": "체외에서 충격파를 가해 힘줄 회복을 돕기 위해 시도되는 치료입니다.",
      "evidence": "연구 결과가 엇갈립니다. 많은 의사가 실험적 치료로 보며, 한 종설에서는 개선을 보고한 연구 2건 외에 대부분의 무작위 임상시험에서 위약과 차이가 없었습니다. 소규모 연구(64명, 12주 추적)에서는 스테로이드 주사보다 나은 결과가 보고되었으나 이것만으로 효과를 단정하기는 어렵습니다.",
      "refs": [
        "e1",
        "e3",
        "e5"
      ]
    }
  ],
  surgery: [
    {
      "text": "비수술 치료를 6~12개월 했는데도 증상이 좋아지지 않으면 수술을 권할 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "증상이 6~12개월 이상 남을 때도 수술을 고려할 수 있습니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "수술은 손상된(변성된) 힘줄을 제거하고 건강한 힘줄을 뼈에 다시 붙이는 방식이며, 개방 수술이 가장 흔하고 관절경 수술도 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "수술 성공률은 80~90%이지만, 감염, 신경·혈관 손상, 근력 저하 등의 위험이 있고 운동 복귀까지 보통 4~6개월이 걸립니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "한 종설에 따르면 치료에 반응하지 않는 증상으로 수술이 필요한 환자는 3~11%입니다.",
      "refs": [
        "e3"
      ]
    }
  ],
  selfCare: [
    {
      "text": "통증을 일으키는 활동과 무거운 작업을 몇 주간 줄이거나 쉬어 줍니다.",
      "refs": [
        "e1",
        "e2"
      ]
    },
    {
      "text": "통증이 있을 때 아세트아미노펜이나 소염 겔을 쓸 수 있고, 냉·온찜질은 1회 20분 이내로 2~3시간 간격으로 할 수 있습니다.",
      "refs": [
        "e2"
      ]
    },
    {
      "text": "라켓 운동을 한다면 라켓 크기와 줄 장력 등 장비가 맞는지 점검하는 것이 도움이 될 수 있습니다.",
      "refs": [
        "e1"
      ]
    },
    {
      "text": "가벼운 팔 운동이나 전완 보조기가 도움이 될 수 있으나 효과는 사람마다 다를 수 있습니다.",
      "refs": [
        "e2",
        "e3"
      ]
    }
  ],
  references: [
    {
      "key": "e1",
      "title": "Tennis Elbow (Lateral Epicondylitis)",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/",
      "language": "en"
    },
    {
      "key": "e2",
      "title": "Tennis elbow",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/tennis-elbow/",
      "language": "en"
    },
    {
      "key": "e3",
      "title": "Chronic lateral epicondylitis: challenges and solutions",
      "publisher": "Open Access Journal of Sports Medicine (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6214594",
      "year": 2018,
      "language": "en"
    },
    {
      "key": "e4",
      "title": "Position statement: nonoperative management of lateral epicondylitis in adults",
      "publisher": "Canadian Journal of Surgery (Canadian Shoulder and Elbow Society, PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9503571",
      "year": 2022,
      "language": "en"
    },
    {
      "key": "e5",
      "title": "Comparison of the effectiveness of local corticosteroid injection and extracorporeal shock wave therapy in patients with lateral epicondylitis",
      "publisher": "Journal of Physical Therapy Science (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4713784",
      "year": 2015,
      "language": "en"
    },
    {
      "key": "p1",
      "title": "Efficacy of platelet-rich plasma for chronic tennis elbow: a double-blind, prospective, multicenter, randomized controlled trial of 230 patients",
      "publisher": "American Journal of Sports Medicine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23825183/",
      "year": 2014,
      "language": "en"
    },
    {
      "key": "p2",
      "title": "Ongoing positive effect of platelet-rich plasma versus corticosteroid injection in lateral epicondylitis: a double-blind randomized controlled trial with 2-year follow-up",
      "publisher": "American Journal of Sports Medicine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21422467/",
      "year": 2011,
      "language": "en"
    },
    {
      "key": "p3",
      "title": "Platelet-rich Plasma or Autologous Blood Do Not Reduce Pain or Improve Function in Patients with Lateral Epicondylitis: A Randomized Controlled Trial",
      "publisher": "Clinical Orthopaedics and Related Research",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32732573/",
      "year": 2020,
      "language": "en"
    },
    {
      "key": "p4",
      "title": "Strong evidence against platelet-rich plasma injections for chronic lateral epicondylar tendinopathy: a systematic review",
      "publisher": "British Journal of Sports Medicine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24563387/",
      "year": 2014,
      "language": "en"
    },
    {
      "key": "p5",
      "title": "Treatment of Lateral Epicondylitis With Autologous Blood, Platelet-Rich Plasma, or Corticosteroid Injections: A Systematic Review of Overlapping Meta-analyses",
      "publisher": "Orthopaedic Journal of Sports Medicine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30899764/",
      "year": 2019,
      "language": "en"
    }
  ],
};
