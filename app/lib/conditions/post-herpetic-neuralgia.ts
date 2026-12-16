import type { Condition } from "../conditions";

// Clinic-specific text: `symptoms` are copied from app/pain/page.tsx (draft
// clinic copy); `clinicTreatments` are the treatments the physician stated the
// clinic provides (chat, 2026-12-16). `answer` is empty because the clinic page
// has no matching self-contained answer. General medical sections come from
// sources that were opened and checked (see `references`).
export const postHerpeticNeuralgia: Condition = {
  slug: "post-herpetic-neuralgia",
  name: "대상포진 후 신경통",
  nameEn: "Postherpetic Neuralgia",
  clinic: { path: "/pain", name: "통증 클리닉", anchor: "phn" },
  published: true,
  modified: "2026-12-16",
  description:
    "대상포진 후 신경통의 원인, 진단, 경과, 치료와 전문 치료를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: ["옷깃이 스치기만 해도 칼로 베는 듯한 통증이 있다 (이질통).", "전기가 통하는 것처럼 찌릿찌릿하다.", "감각이 남의 살처럼 둔하면서도 통증은 심하다.", "통증으로 인해 잠을 이루기 힘들고 우울감이 생긴다."],
  clinicTreatments: [
    { name: "약물치료", method: "신경병증성 통증을 줄이는 약물을 처방" },
    { name: "신경차단술", method: "통증과 관련된 신경 주변에 약물을 주입" },
    { name: "대상포진 예방접종", method: "대상포진과 그 합병증인 신경통을 예방하기 위한 백신 접종" },
  ],
  headings: {"treatments": "치료의 종류와 근거", "surgery": "전문 치료를 고려하는 경우"},
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "대상포진 후 신경통은 대상포진 발진이 나은 뒤에도 같은 부위에 남는 만성 신경병성 통증(신경 손상으로 생기는 통증)입니다. 통상 발진 시작 후 3개월 이상 같은 피부분절(신경 한 가닥이 담당하는 피부 영역)에 통증이 이어질 때를 가리킵니다.",
      "refs": [
        "d2",
        "d5"
      ]
    },
    {
      "text": "대상포진으로 인한 신경 손상이 원인이며, 일부 사람에서 왜 통증이 오래 남는지는 분명하지 않습니다.",
      "refs": [
        "d1"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "대상포진 발진이 있던 부위에 쑤시거나 화끈거리는 통증이 지속적으로 또는 간헐적으로 나타날 수 있습니다.",
      "refs": [
        "d1",
        "d4"
      ]
    },
    {
      "text": "가벼운 접촉이나 온도 변화에도 아픈 이질통, 가벼운 자극에도 통증을 더 심하게 느끼는 통각과민이 나타날 수 있습니다.",
      "refs": [
        "d1",
        "d5"
      ]
    },
    {
      "text": "가려움이나 해당 부위 피부 감각 저하가 함께 생길 수 있습니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "통증이 심하면 수면과 일상생활이 어려워지고 우울감으로 이어지기도 합니다.",
      "refs": [
        "d5",
        "d4"
      ]
    }
  ],
  causes: [
    {
      "text": "대상포진 때 생긴 신경 손상이 원인으로, 수두-대상포진 바이러스가 신경에서 다시 활성화되어 발진과 염증을 일으킨 뒤 통증이 남는 것입니다.",
      "refs": [
        "d1",
        "d5"
      ]
    },
    {
      "text": "나이가 많을수록 위험이 높습니다. 60세 이상에서 발생 비율이 크게 높아집니다.",
      "refs": [
        "d2",
        "d5"
      ]
    },
    {
      "text": "급성기 통증이 심하거나 발진 범위가 넓은 경우, 발진 전에 먼저 생기는 통증(전구 통증)이 있었던 경우에 위험이 높다고 알려져 있습니다.",
      "refs": [
        "d1",
        "d2"
      ]
    },
    {
      "text": "당뇨병이나 면역 저하가 있으면 위험이 커질 수 있고, 눈 주변(안신경)을 침범한 대상포진은 위험이 더 높습니다.",
      "refs": [
        "d1",
        "d2",
        "d3"
      ]
    },
    {
      "text": "대상포진 백신은 대상포진과 신경통의 위험을 낮추는 것으로 알려져 있습니다.",
      "refs": [
        "d1",
        "d3"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "주로 임상 증상으로 진단하며, 증상과 신체 검진을 바탕으로 합니다.",
      "refs": [
        "d5",
        "d4"
      ]
    },
    {
      "text": "대상포진을 앓았던 부위에 통증이 계속되는지, 통증의 양상(타는 듯함, 찌르는 듯함, 이질통 등)을 확인합니다.",
      "refs": [
        "d4",
        "d5"
      ]
    },
    {
      "text": "전통적으로는 발진 후 6개월 이상 통증이 지속될 때 진단했으나, 최근에는 1~4개월 무렵 심한 통증이 지속되면 조기에 치료를 시작해야 한다는 견해가 늘고 있습니다.",
      "refs": [
        "d5"
      ]
    },
    {
      "text": "통증 부위의 감각 변화를 확인하는 감각 검사 등이 보조적으로 쓰일 수 있으며, 혈청 검사는 확진 수단으로는 한계가 있습니다.",
      "refs": [
        "d3",
        "d5"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "대부분 시간이 지나며 점차 좋아지지만 회복에 몇 달에서 1년 넘게 걸릴 수 있습니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "대한통증학회지(Korean Journal of Pain)의 종설은 대부분 통증이 호전되며 수년간 이어지는 경우는 1~2%라고 하나, 2024년 종설은 1년 이내 해소가 최대 78%, 2~10년 지속이 22~46%로 보고해 자료마다 차이가 있습니다.",
      "refs": [
        "d2",
        "d3"
      ]
    },
    {
      "text": "통증의 정도는 사람마다 크게 달라 가벼운 경우도 있지만 일부는 심한 통증이 지속됩니다.",
      "refs": [
        "d1",
        "d4"
      ]
    },
    {
      "text": "대상포진 초기에 이른 치료를 받으면 신경통 위험을 줄이는 데 도움이 될 수 있습니다.",
      "refs": [
        "d1"
      ]
    }
  ],
  redFlags: [
    {
      "text": "눈이나 코 주변에 대상포진 발진이 있거나 시력 변화가 있으면 즉시 의료기관 진료를 받아야 합니다. 눈 합병증은 시력 손실로 이어질 수 있습니다.",
      "refs": [
        "d7"
      ]
    },
    {
      "text": "얼굴 한쪽 마비나 청력 문제가 생기면 얼굴 신경을 침범하는 합병증일 수 있어 즉시 의료기관 진료가 필요합니다.",
      "refs": [
        "d7"
      ]
    },
    {
      "text": "항암치료 등으로 면역이 심하게 약해진 상태에서 대상포진이 생기면 지체 없이 진료받아야 합니다.",
      "refs": [
        "d7"
      ]
    },
    {
      "text": "발진 후 통증이 계속되거나 심해지면 의료진 진찰을 받아야 합니다. 얼굴이나 삼차신경 부위는 통증이 매우 심할 수 있어 적극적인 치료가 필요합니다.",
      "refs": [
        "d1",
        "d5"
      ]
    }
  ],
  treatments: [
    {
      "name": "가바펜티노이드(가바펜틴·프레가발린)",
      "purpose": "손상된 신경에서 비롯된 통증 신호를 줄이기 위해 사용하는 먹는 약입니다.",
      "evidence": "두 약은 대상포진 후 신경통에 허가된 1차 약물이며 어지러움과 졸림이 흔한 부작용입니다. 가장 효과적인 약을 써도 통증이 절반 이상 줄어드는 환자가 절반에 못 미쳐 병용 치료가 필요한 경우가 많습니다.",
      "refs": [
        "d2",
        "d3"
      ]
    },
    {
      "name": "삼환계 항우울제",
      "purpose": "신경병성 통증을 줄이기 위해 소량부터 시작해 서서히 늘려 쓰는 먹는 약입니다.",
      "evidence": "아미트립틸린 등을 허가된 용도 밖(오프라벨)으로 쓰며 효과 발현이 느리고 졸림, 입마름, 변비, 기립성 저혈압(일어설 때 혈압이 떨어짐), 심전도 이상 등 부작용에 주의해야 합니다. 고령 환자에서는 부작용이 더 많을 수 있습니다.",
      "refs": [
        "d2",
        "d3",
        "d4"
      ]
    },
    {
      "name": "리도카인 패치",
      "purpose": "통증 부위 피부에 붙여 국소 마취 성분으로 통증을 줄이는 외용 치료입니다.",
      "evidence": "통증이 가볍거나 다른 약이 맞지 않을 때 고려할 수 있습니다. 전신으로 흡수되는 양이 적고 부작용은 주로 피부 국소 반응에 그칩니다.",
      "refs": [
        "d1",
        "d2",
        "d5"
      ]
    },
    {
      "name": "캡사이신 패치",
      "purpose": "고농도 캡사이신 패치를 의료진이 통증 부위에 붙여 통증 전달을 줄이는 치료입니다.",
      "evidence": "8% 패치는 의료기관에서 1회 60분간 적용하며 효과가 최대 약 3개월 지속될 수 있고 화끈거림, 발적 등이 생길 수 있습니다. 저농도 캡사이신 크림은 근거가 부족해 결론을 내리기 어렵습니다.",
      "refs": [
        "d2",
        "d3",
        "d5"
      ]
    },
    {
      "name": "신경차단술 및 경막외 주사",
      "purpose": "통증 신경 주변에 국소마취제 등을 주사해 통증을 줄이거나 신경통으로 이어지는 것을 줄이려는 시술입니다.",
      "evidence": "한국의 체계적 문헌고찰에서 급성기 대상포진의 이른 신경차단은 통증 완화와 신경통 예방에 도움이 될 수 있었고, 반복 또는 지속 경막외·후관절(척추옆) 차단은 신경통 발생을 줄였습니다. 반면 성상신경절 차단은 신경통 발생에 미치는 효과가 작았고 장기 통증 완화의 근거는 제한적이며, 2024년 종설에서도 만성 안면 신경통의 근거는 증례 보고 수준입니다.",
      "refs": [
        "d2",
        "d3"
      ]
    },
    {
      "name": "대상포진 백신(예방)",
      "purpose": "대상포진과 그 합병증인 신경통을 예방하기 위한 접종입니다.",
      "evidence": "백신은 대상포진과 신경통의 위험을 낮춥니다. 2024년 종설에서 재조합 백신의 신경통 발생을 줄이는 효과는 전체 76%, 70세 이상 88%로 보고되었으며, 백신은 이미 생긴 신경통의 치료법은 아닙니다.",
      "refs": [
        "d1",
        "d3",
        "d2"
      ]
    }
  ],
  surgery: [
    {
      "text": "약물과 패치로 통증이 충분히 조절되지 않거나 일상생활에 큰 지장이 있으면 통증클리닉이나 전문의 진료를 고려합니다.",
      "refs": [
        "d1",
        "d5"
      ]
    },
    {
      "text": "신경차단술, 고주파 치료, 교감신경 차단술, 척수신경 자극술, 척수강내 약물 펌프 삽입술 등을 중증이거나 약물로 조절되지 않는 환자에게 고려합니다.",
      "refs": [
        "d5"
      ]
    },
    {
      "text": "척수 자극술은 비용이 높고 자극 위치를 맞추기 어려운 한계가 있으며, 근거는 소규모 연구 위주여서 더 많은 무작위 임상시험이 필요합니다.",
      "refs": [
        "d2",
        "d3"
      ]
    },
    {
      "text": "펄스 고주파는 연속 고주파보다 열 손상 위험이 낮아 선호되지만, 시술 근거는 대체로 증례와 소규모 연구 수준입니다.",
      "refs": [
        "d2",
        "d3"
      ]
    }
  ],
  selfCare: [
    {
      "text": "통증 부위에는 헐렁한 면 또는 실크 소재의 옷을 입고, 예민한 피부는 붕대나 랩 등으로 한 겹 덮어 보호합니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "얼음주머니를 천으로 싸서 2~3시간마다 최대 20분씩 대거나 시원한 물로 샤워하는 것이 도움이 될 수 있습니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "통증 일기를 써서 증상과 치료 반응을 기록하면 진료 때 도움이 됩니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "대상포진이 의심되면 발진 후 3일 이내에 항바이러스제를 시작하는 것이 좋으므로 가능한 한 빨리 진료받습니다. 예방접종은 의료진과 상담합니다.",
      "refs": [
        "d7",
        "d6"
      ]
    }
  ],
  references: [
    {
      "key": "d1",
      "title": "Post-herpetic neuralgia",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/post-herpetic-neuralgia/",
      "year": 2025,
      "language": "en"
    },
    {
      "key": "d2",
      "title": "Modalities in managing postherpetic neuralgia",
      "publisher": "Korean Journal of Pain (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6177534",
      "year": 2018,
      "language": "en"
    },
    {
      "key": "d3",
      "title": "Trigeminal Postherpetic Neuralgia: From Pathophysiology to Treatment",
      "publisher": "Current Pain and Headache Reports (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10940365/",
      "year": 2024,
      "language": "en"
    },
    {
      "key": "d4",
      "title": "포진후 신경통",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/home/감염/포진-바이러스-감염/포진후-신경통",
      "language": "ko"
    },
    {
      "key": "d5",
      "title": "대상포진 후 신경통",
      "publisher": "서울대학교병원 의학정보",
      "url": "https://www.snuh.org/health/nMedInfo/nView.do?medid=AC000187",
      "language": "ko"
    },
    {
      "key": "d6",
      "title": "Clinical Overview of Shingles (Herpes Zoster)",
      "publisher": "CDC",
      "url": "https://www.cdc.gov/shingles/hcp/clinical-overview/index.html",
      "language": "en"
    },
    {
      "key": "d7",
      "title": "Shingles",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/shingles/",
      "language": "en"
    }
  ],
};
