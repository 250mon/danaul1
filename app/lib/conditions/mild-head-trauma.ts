import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: the physician (chat, 2026-12-16).
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const mildHeadTrauma: Condition = {
  slug: "mild-head-trauma",
  name: "경증 두부 외상 (가벼운 머리 부상)",
  nameEn: "Mild Head Injury",
  clinic: { path: "/surgery", name: "외과 클리닉" },
  published: true,
  modified: "2026-12-16",
  description:
    "가벼운 머리 외상의 진단, 경과 관찰, 응급실을 가야 하는 위험 신호를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: [],
  clinicTreatments: [
    { name: "신경학적 검사", method: "의사가 신경학적 이상 여부를 확인" },
    { name: "CT 촬영 의뢰", method: "필요한 경우 CT 검사가 가능한 의료기관으로 연계" },
  ],
  headings: {
    "treatments": "관리와 검사",
    "surgery": "수술을 고려하는 경우"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "뇌진탕은 머리를 부딪히거나 흔들리는 충격 때문에 뇌 기능이 일시적으로 바뀌는 가벼운 형태의 뇌 손상입니다.",
      "refs": [
        "d4",
        "d7",
        "d8"
      ]
    },
    {
      "text": "가벼운 외상성 뇌손상(경증 두부 외상)은 대개 생명을 위협하지는 않는 편이지만, 영향이 심각할 수 있습니다.",
      "refs": [
        "d6"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "두통, 어지러움, 균형 문제, 피로, 빛이나 소리에 대한 민감성, 시야 문제가 나타날 수 있습니다.",
      "refs": [
        "d2",
        "d4"
      ]
    },
    {
      "text": "집중하기 어렵거나 멍한 느낌, 기억 문제, 생각이 느려지는 증상이 있을 수 있습니다.",
      "refs": [
        "d2",
        "d7"
      ]
    },
    {
      "text": "불안, 짜증, 슬픔 등 감정 변화와 수면 변화(더 많이 또는 적게 잠)가 생길 수 있습니다.",
      "refs": [
        "d2"
      ]
    },
    {
      "text": "증상은 부상 후 몇 시간 또는 며칠이 지나서 나타나거나 뒤늦게 알아차리게 될 수 있고, 일부는 며칠~몇 주 뒤 시작할 수도 있습니다.",
      "refs": [
        "d2",
        "d8"
      ]
    }
  ],
  causes: [
    {
      "text": "낙상은 흔한 원인이며, 특히 고령자와 어린이에서 많다고 합니다.",
      "refs": [
        "d5",
        "d3",
        "d7"
      ]
    },
    {
      "text": "자동차·오토바이 사고 등 교통사고가 원인이 될 수 있습니다.",
      "refs": [
        "d3",
        "d7",
        "d8"
      ]
    },
    {
      "text": "스포츠나 여가 활동 중 머리를 부딪히는 경우가 원인이 됩니다.",
      "refs": [
        "d3",
        "d4",
        "d8"
      ]
    },
    {
      "text": "머리를 직접 맞는 경우뿐 아니라 몸에 가해진 충격으로 머리와 뇌가 앞뒤로 흔들릴 때도 생길 수 있습니다.",
      "refs": [
        "d6",
        "d8"
      ]
    },
    {
      "text": "폭행이나 심하게 흔들리는 경우도 원인으로 알려져 있습니다.",
      "refs": [
        "d3",
        "d8"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "의료진은 부상 경위를 묻고 신경학적 검사(시력, 균형, 협응(몸을 조화롭게 움직이는 능력), 반사 등)와 기억·사고 평가를 합니다.",
      "refs": [
        "d8",
        "d4"
      ]
    },
    {
      "text": "뇌진탕 진단에 CT나 MRI가 반드시 필요한 것은 아닙니다.",
      "refs": [
        "d4",
        "d6"
      ]
    },
    {
      "text": "출혈, 타박상, 두개골 골절이 의심될 때 CT를 시행하며, CT는 빠르게 시행할 수 있고 혈종(피가 고인 것)을 발견할 수 있습니다.",
      "refs": [
        "d5",
        "d8"
      ]
    },
    {
      "text": "CT를 찍을지는 의식 수준(GCS, 글래스고 혼수 척도), 구토 횟수, 두개골 골절 징후, 65세 이상 여부 등을 기준으로 판단합니다.",
      "refs": [
        "d9"
      ]
    },
    {
      "text": "인지·기억·집중력 검사가 도움이 될 수 있지만, 정상 결과가 나와도 뇌진탕이 아니라고 단정할 수는 없습니다.",
      "refs": [
        "d6"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "대부분은 완전히 회복하지만 시간이 걸릴 수 있습니다.",
      "refs": [
        "d8"
      ]
    },
    {
      "text": "경증 두부 외상 후 증상이 최대 2주까지 있을 수 있고 2주 넘게 지속되면 진료를 받아야 합니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "뇌진탕 후 증상은 보통 1~2주 내에 사라지지만 가끔 몇 개월 지속되고 드물게는 수년 지속될 수 있습니다.",
      "refs": [
        "d7",
        "d4"
      ]
    },
    {
      "text": "회복되기 전에 다시 머리를 다치면 더 취약할 수 있고, 반복된 뇌진탕은 회복이 길어지고 증상이 심해질 수 있습니다.",
      "refs": [
        "d4",
        "d6"
      ]
    }
  ],
  redFlags: [
    {
      "text": "머리를 부딪힌 뒤 의식을 잃고 깨어나지 않거나, 깨어 있기 어렵거나, 점점 졸리거나 깨우기 어려우면 즉시 응급 대응이 필요합니다(119에 연락하거나 응급실을 방문).",
      "refs": [
        "d1",
        "d2",
        "d8"
      ]
    },
    {
      "text": "1m 넘는 높이(계단 5칸 이상)에서 떨어졌거나, 교통사고처럼 강한 충격으로 머리를 다쳤거나, 머리 상처 안에 이물질이 있거나 머리뼈가 함몰된 것 같으면 119에 연락하거나 응급실을 방문해야 합니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "경련(발작)이 있으면 즉시 응급 진료가 필요합니다.",
      "refs": [
        "d1",
        "d2",
        "d3",
        "d8"
      ]
    },
    {
      "text": "반복적인 구토가 있으면 응급 진료가 필요합니다. 구토가 있으면 즉시 응급실이나 의료기관의 상담을 받아야 하고, 6시간 넘게 계속되는 구토, 보채거나 짜증을 냄, 졸림은 즉시 진료가 필요한 징후입니다.",
      "refs": [
        "d1",
        "d2",
        "d3",
        "d5"
      ]
    },
    {
      "text": "점점 심해지거나 가라앉지 않는 두통, 점점 심해지는 혼동(정신이 흐릿하고 헷갈림), 불안정하거나 초조해 보임, 또는 사람이나 장소를 알아보지 못하는 증상이 있으면 응급 진료가 필요합니다.",
      "refs": [
        "d2",
        "d3",
        "d8",
        "d5"
      ]
    },
    {
      "text": "말이 어눌해지거나, 팔다리의 새로운 힘 빠짐·저림, 걷기·균형·협응 문제, 시야·청력 문제가 나타나면 응급 진료가 필요합니다.",
      "refs": [
        "d1",
        "d2",
        "d3",
        "d8"
      ]
    },
    {
      "text": "한쪽 눈동자가 다른 쪽보다 크거나 이중으로 보이면 응급실 방문이 필요하며, MedlinePlus도 눈동자 확대를 심한 손상 징후로 듭니다.",
      "refs": [
        "d2",
        "d3"
      ]
    },
    {
      "text": "코나 귀에서 맑은 액체가 나오거나 귀에서 피가 나는 경우, 귀 뒤쪽에 멍이 있거나 눈을 부딪치지 않았는데 눈 주위에 멍이 드는 경우 영국 국민보건서비스(NHS) 기준으로 999에 연락해야 하며, 코·귀의 맑은 액체도 즉시 진료가 필요한 징후입니다.",
      "refs": [
        "d1",
        "d5"
      ]
    },
    {
      "text": "혈액을 묽게 하는 약을 복용 중이거나 술·약물을 한 상태에서 머리를 다쳤다면 증상이 가벼워 보여도 긴급 조언을 받아야 합니다. 65세 이상이 CT에서 이상이 발견되는 가장 강한 위험 요인이었다고 보고한 연구가 있습니다.",
      "refs": [
        "d1",
        "d9"
      ]
    }
  ],
  treatments: [
    {
      "name": "휴식과 점진적 일상 복귀",
      "purpose": "머리 부상 후 뇌가 회복할 시간을 주고, 증상을 지켜보며 활동을 단계적으로 늘립니다.",
      "evidence": "몸과 뇌의 휴식이 가장 좋은 치료입니다. 초기에는 집중력이 필요한 활동을 제한하고 일상 복귀는 의료진이 허락한 뒤 점진적으로 합니다. 몸이 나아질 때까지 직장·학교 복귀와 운전을 피하고, 접촉 스포츠는 최소 3주 피합니다. 개인별 복귀 시점은 진료 의사와 상의해야 합니다.",
      "refs": [
        "d1",
        "d4",
        "d8"
      ]
    },
    {
      "name": "통증 조절 약물",
      "purpose": "머리 부상 후 두통을 완화하기 위해 사용합니다.",
      "evidence": "두통에는 아세트아미노펜을, 경증 두부 외상 후 통증에는 아세트아미노펜을 씁니다. 복용 전 의료진과 상의하라고 안내하는 출처도 있습니다.",
      "refs": [
        "d1",
        "d4",
        "d5",
        "d7",
        "d8"
      ]
    },
    {
      "name": "경과 관찰(보호자가 곁에서 지켜보기)",
      "purpose": "귀가 후 증상 악화나 위험 징후를 조기에 알아차리기 위해 시행합니다.",
      "evidence": "NHS는 최소 처음 24시간 동안 성인이 곁에 머물도록 권합니다. MSD 매뉴얼은 의식 소실이 없거나 짧고 검사 결과가 정상이면 처음 24시간 동안 몇 시간마다 확인해 줄 사람이 있을 때 귀가할 수 있다고 설명합니다. 두 출처의 표현에 차이가 있으며, 관찰 중 위험 징후가 나타나면 응급 진료를 받아야 합니다.",
      "refs": [
        "d1",
        "d5"
      ]
    },
    {
      "name": "영상검사(CT) 시행 기준",
      "purpose": "뇌출혈이나 두개골 골절 등 더 심각한 손상이 의심될 때 이를 확인합니다.",
      "evidence": "뇌진탕·경증 뇌손상 진단 자체에 CT가 필요하지 않고, 출혈이 의심되는 경우에 시행합니다. 증상이 몇 분 내에 사라진 경우 CT가 필요하지 않을 수 있습니다. 일본 병원 연구가 소개한 캐나다 두부 CT 규칙(Canadian CT Head Rule)에서는 2시간 후 GCS 15 미만, 두개골 골절 의심, 구토 2회 이상, 65세 이상 등이 고위험 항목이며, 이 연구에서 연령이 CT에서 중요한 이상이 발견되는 가장 강한 위험 요인이었습니다. 판단 기준은 진료 의사가 개별적으로 적용합니다.",
      "refs": [
        "d4",
        "d5",
        "d6",
        "d7",
        "d9"
      ]
    }
  ],
  surgery: [
    {
      "text": "수술 여부는 CT 등으로 출혈(혈종)이나 뇌 압박이 확인되었는지에 따라 달라집니다.",
      "refs": [
        "d4",
        "d5"
      ]
    },
    {
      "text": "일본 3차 병원 연구에서는 GCS 13~15의 경증 외상성 뇌손상 142명 중 4명(2.8%)이 출혈성 뇌타박상 또는 경막외혈종 때문에 혈종 제거를 위한 개두술(머리뼈를 열고 하는 수술)을 받았습니다.",
      "refs": [
        "d9"
      ]
    },
    {
      "text": "중증 손상에서는 뇌압을 낮추기 위해 두개골 일부를 제거하는 수술이 필요할 수 있습니다.",
      "refs": [
        "d5"
      ]
    }
  ],
  selfCare: [
    {
      "text": "쉬면서 스트레스를 피하고, 졸리면 자도 되며, 처음 24시간 이상 곁에 성인이 있는 것이 좋습니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "의사가 권하지 않는 한 수면제, 그리고 회복될 때까지 술과 약물을 피하고, 완전히 회복되기 전에는 운전을 피합니다.",
      "refs": [
        "d1"
      ]
    },
    {
      "text": "두통에는 아세트아미노펜을 복용할 수 있습니다.",
      "refs": [
        "d1",
        "d4",
        "d7"
      ]
    },
    {
      "text": "모든 증상이 해소되고 의료진 평가가 끝날 때까지 접촉 스포츠를 피하며, 일상 복귀는 의료진이 허락한 뒤 점진적으로 합니다.",
      "refs": [
        "d4",
        "d7",
        "d8"
      ]
    },
    {
      "text": "증상이 나빠지거나 위험 징후가 나타나면 즉시 의료기관에서 진료를 받습니다.",
      "refs": [
        "d2",
        "d4"
      ]
    }
  ],
  references: [
    {
      "key": "d1",
      "title": "Head injury and concussion",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/head-injury-and-concussion/",
      "language": "en"
    },
    {
      "key": "d2",
      "title": "Signs and Symptoms of Concussion (HEADS UP)",
      "publisher": "CDC",
      "url": "https://www.cdc.gov/heads-up/signs-symptoms/index.html",
      "language": "en"
    },
    {
      "key": "d3",
      "title": "Head Injuries",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/headinjuries.html",
      "language": "en"
    },
    {
      "key": "d4",
      "title": "Concussion",
      "publisher": "MSD Manual Professional/Consumer (English)",
      "url": "https://www.msdmanuals.com/home/injuries-and-poisoning/head-injuries/concussion",
      "language": "en"
    },
    {
      "key": "d5",
      "title": "Overview of Head Injuries",
      "publisher": "MSD Manual Consumer Version",
      "url": "https://www.msdmanuals.com/home/injuries-and-poisoning/head-injuries/overview-of-head-injuries",
      "language": "en"
    },
    {
      "key": "d6",
      "title": "About Mild TBI and Concussion",
      "publisher": "CDC",
      "url": "https://www.cdc.gov/traumatic-brain-injury/about/index.html",
      "language": "en"
    },
    {
      "key": "d7",
      "title": "뇌진탕",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/home/기본-정보-부상-및-중독/두부-손상/뇌진탕",
      "language": "ko"
    },
    {
      "key": "d8",
      "title": "Concussion",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/concussion.html",
      "language": "en"
    },
    {
      "key": "d9",
      "title": "Canadian CT head rule and New Orleans Criteria in mild traumatic brain injury: comparison at a tertiary referral hospital in Japan",
      "publisher": "SpringerPlus (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4766169/",
      "year": 2016,
      "language": "en"
    }
  ],
};
