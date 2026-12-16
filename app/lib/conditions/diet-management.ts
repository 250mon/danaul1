import type { Condition } from "../conditions";

// Clinic-specific text (symptoms, clinicTreatments) is copied only from app/obesity/page.tsx
// (draft clinic copy); `answer` is empty because the clinic page has no matching
// self-contained answer. General medical sections come from sources that were
// opened and checked (see `references`); wording is draft until the physician reviews it.
export const dietManagement: Condition = {
  slug: "diet-management",
  name: "식습관 관리",
  nameEn: "Dietary Management for Weight Loss",
  clinic: { path: "/obesity", name: "비만 클리닉" },
  published: true,
  modified: "2026-12-16",
  description:
    "식습관 관리의 원인, 진단, 경과, 치료와 전문 치료를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "",
  symptoms: [],
  clinicTreatments: [{"name": "식습관 관리", "method": "식사 기록 분석과 영양 상담"}],
  headings: {"treatments": "방법과 근거", "surgery": "전문 치료를 고려하는 경우"},
  // ---- researched sections (merge.py overwrites from here) ----
  overview: [
    {
      "text": "체중 감량을 위한 식습관 관리란 섭취하는 에너지와 소비하는 에너지의 균형을 맞추면서, 필수 영양소는 충분히 섭취하도록 식사를 조절하는 것입니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "건강한 체중 감량 프로그램에는 열량을 줄인 균형 식사, 규칙적인 신체활동, 행동 변화 계획이 함께 들어 있어야 합니다.",
      "refs": [
        "h7"
      ]
    }
  ],
  symptomsCited: [
    {
      "text": "식습관 관리가 필요한 상황은 체중과 허리둘레가 늘거나, 하루 섭취 열량이 소비 열량보다 많은 생활이 이어지는 경우 등으로 나타날 수 있습니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "불규칙한 식사, 튀김·기름진 육류·당분이 많은 음식과 술을 자주 먹는 것은 줄여야 할 식습관입니다.",
      "refs": [
        "h3"
      ]
    },
    {
      "text": "첨가당(가공 과정에서 따로 넣는 당)은 하루 총 열량의 10% 이하로 제한합니다.",
      "refs": [
        "h1"
      ]
    }
  ],
  causes: [
    {
      "text": "체중은 섭취한 에너지와 소비한 에너지의 균형에 따라 달라집니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "첨가당과 당이 든 음료를 너무 많이 먹으면 비만 등의 위험이 높아질 수 있어 첨가당은 총 열량의 10% 이하로 제한합니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "튀김, 기름진 육류, 가공식품, 당분이 많은 음료, 술은 체중 조절을 위해 줄이거나 피해야 할 식품입니다.",
      "refs": [
        "h3"
      ]
    },
    {
      "text": "식사를 거르면 심한 허기로 간식을 더 먹게 될 수 있습니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "식사를 기록하면 먹는 시간, 양, 음식 종류의 패턴을 확인할 수 있어 고쳐야 할 습관을 찾는 데 도움이 될 수 있습니다.",
      "refs": [
        "h4"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "키로 표준체중(키(m)²×21)을 계산하고 활동량에 따른 적정 에너지를 구한 뒤, 거기서 300~500 kcal를 줄여 권장 섭취량을 정하는 방법이 있습니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "단백질은 표준체중 1 kg당 약 0.8~1.2 g, 식이섬유는 남성 25 g, 여성 20 g을 기준으로 하며, 영양소별 섭취 상태도 함께 살펴봅니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "건강 상태와 활동량에 따라 식사 방법을 골라야 합니다.",
      "refs": [
        "h1"
      ]
    },
    {
      "text": "체중 감량을 시작하기 전에 의사와 상의해 목표를 정하고, 개인의 건강 문제·생활 방식·음식 선호에 맞는 조언을 받기 위해 영양사 의뢰가 가능한지 물어볼 수 있습니다.",
      "refs": [
        "h7"
      ]
    },
    {
      "text": "식사 기록은 평소 무엇을 얼마나 먹는지 객관적으로 확인하는 방법으로 쓰이며, 기록이 얼마나 정확하고 꾸준한지에 따라 활용도가 달라질 수 있습니다.",
      "refs": [
        "h4"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "일주일에 약 0.5~1 kg 감량이 합리적인 속도입니다.",
      "refs": [
        "h2",
        "h7"
      ]
    },
    {
      "text": "갑작스러운 체중 감량을 목표로 한 식사는 피해야 하며, 극단적이거나 일시적인 다이어트는 오래 유지되는 체중 감량으로 이어지는 경우가 드뭅니다.",
      "refs": [
        "h2",
        "h8"
      ]
    },
    {
      "text": "빠진 체중이 다시 느는 것은 비만 치료의 큰 어려움으로 꼽히며, 한 종설에 따르면 체중의 10%를 줄인 사람 중 1년간 유지하는 사람은 5명 중 1명 미만입니다.",
      "refs": [
        "h6"
      ]
    },
    {
      "text": "같은 종설에서는 체중을 줄이면 식욕이 높아지고 에너지 소비가 낮아지는 생리적·행동적 변화가 나타나며, 시간이 지나면서 식사·운동 계획을 실천하는 비율이 떨어지는 것이 체중이 다시 느는 원인이라고 지적합니다.",
      "refs": [
        "h6"
      ]
    }
  ],
  redFlags: [
    {
      "text": "체중과 체형에 대한 지나친 걱정, 매우 적게 먹기, 식후 구토나 하제(설사약) 사용, 과도한 운동, 음식에 대한 지나치게 엄격한 규칙은 섭식장애의 신호일 수 있으며, 이런 경우 가능한 한 빨리 의료기관에서 상담받아야 합니다.",
      "refs": [
        "h9"
      ]
    },
    {
      "text": "어지러움, 추위를 잘 타고 쉽게 피로함, 심장이 두근거림, 실신하거나 쓰러질 것 같은 느낌은 섭식장애의 신체 증상일 수 있으며, 심하게 아프다면 즉시 의료기관의 도움을 받아야 합니다.",
      "refs": [
        "h9"
      ]
    },
    {
      "text": "인슐린이나 설포닐유레아 같은 당뇨병 약을 사용하는 경우 식사를 거르면 저혈당이 생길 수 있으므로, 식사량을 바꾸기 전에 담당 의료진과 상의해야 합니다.",
      "refs": [
        "h10"
      ]
    },
    {
      "text": "월경이 없어지거나, 팔다리 통증·저림·감각 이상, 심한 소화기 증상이 나타나는 경우에도 의료진의 진료가 필요합니다.",
      "refs": [
        "h9"
      ]
    }
  ],
  treatments: [
    {
      "name": "식사 기록(자가 모니터링)",
      "purpose": "먹고 마신 것을 기록해 자신의 식습관을 파악하고 조절하는 데 활용합니다.",
      "evidence": "성인 과체중·비만 환자를 대상으로 한 59개 연구를 검토한 체계적 문헌고찰(Public Health Nutrition, 2021)에서, 대부분의 연구는 식사 자가 모니터링(스스로 기록하고 점검)을 포함한 중재군이 비교군보다 체중이 더 줄었다고 보고했습니다. 다만 연구마다 결과 차이가 매우 커서(이질성) 기록을 얼마나 자세히 해야 효과적인지는 결론 내리기 어렵습니다.",
      "refs": [
        "h4"
      ]
    },
    {
      "name": "열량 조절 식사(저열량·균형식)",
      "purpose": "섭취 에너지를 소비 에너지보다 줄이되 필수 영양소는 충분히 섭취하도록 식단을 구성합니다.",
      "evidence": "체중 조절의 기본은 에너지 섭취 제한이며, 일반적으로 여성은 1,200~1,500 kcal, 남성은 1,500~1,800 kcal를 목표로 합니다. 하루 세 끼를 정해진 시간에 규칙적으로 먹으며, 초저열량식은 이상반응이 있을 수 있어 전문가의 감독 아래에서만 합니다.",
      "refs": [
        "h1",
        "h3"
      ]
    },
    {
      "name": "식사 구성(탄수화물·단백질 비율)",
      "purpose": "탄수화물·단백질·지방의 비율을 조정해 영양 균형을 맞추고 오래 실천할 수 있게 합니다.",
      "evidence": "자료마다 설명이 다릅니다. 질병관리청 국가건강정보포털은 저탄수화물 식사(탄수화물 30~50%, 지방 40% 미만, 단백질 20~30%)나 시간제한 식사의 효과가 보고되었으나 모든 사람에게 맞지는 않는다고 안내합니다. 코크란 체계적 문헌고찰(61개 무작위 임상시험)은 저탄수화물 식사와 탄수화물 균형 식사(총 에너지의 45~65%) 사이에 최대 2년까지 체중 감량 차이가 거의 없을 것이라고 판단했습니다. 또 대부분의 임상시험에서 빠진 자료(결측 자료) 때문에 편향 위험이 높았다고 밝혔습니다.",
      "refs": [
        "h1",
        "h5"
      ]
    },
    {
      "name": "신체활동 병행",
      "purpose": "식사 조절과 함께 신체활동을 늘려 에너지 소비를 높이고, 줄인 체중을 유지하는 데 도움을 줍니다.",
      "evidence": "식사 조절에는 규칙적인 운동을 병행하며, 주 150분의 활동이 한 예입니다. 체중 유지에 대한 운동의 효과는 관찰 연구에서는 뒷받침되나 무작위 임상시험에서는 대체로 이점이 확인되지 않았다는 종설이 있습니다. 운동 후 더 먹거나 덜 움직이는 보상 행동이 효과를 상쇄할 수도 있습니다.",
      "refs": [
        "h2",
        "h3",
        "h6"
      ]
    },
    {
      "name": "행동치료·영양 상담",
      "purpose": "식습관과 생활 방식을 점검하고 개인 상황에 맞는 실천 계획을 세우도록 돕습니다.",
      "evidence": "체중 감량 프로그램에는 열량을 줄인 균형 식사, 규칙적인 신체활동, 행동 변화 계획이 들어 있어야 하며, 개인 건강 상태와 선호에 맞춘 식사 조언을 받기 위해 영양사(미국의 RDN 자격) 의뢰를 의사와 상의해 볼 수 있습니다. 자가 모니터링과 자기조절을 포함한 행동수정 요법을 식사요법과 함께 합니다.",
      "refs": [
        "h7",
        "h3"
      ]
    }
  ],
  surgery: [
    {
      "text": "줄여야 할 체중이 많은 경우 의사와 함께 먼저 단계적인 작은 목표를 세울 수 있습니다.",
      "refs": [
        "h7"
      ]
    },
    {
      "text": "초저열량식은 이상반응을 일으킬 수 있어 반드시 전문가의 감독 아래에서만 해야 합니다.",
      "refs": [
        "h3"
      ]
    },
    {
      "text": "당뇨병 등 질환으로 약을 복용 중이거나 만성질환이 있다면 식사 조절을 시작하기 전에 의료진과 상의하는 것이 좋습니다.",
      "refs": [
        "h7",
        "h10"
      ]
    },
    {
      "text": "식사를 조절하면서 섭식장애가 의심되는 증상이 있다면 가능한 한 빨리 의료기관에서 상담받는 것이 좋습니다.",
      "refs": [
        "h9"
      ]
    },
    {
      "text": "빠진 체중이 다시 느는 문제에는 개인 차이를 고려한 포괄적이고 지속적인 임상 관리가 필요할 수 있습니다.",
      "refs": [
        "h6"
      ]
    }
  ],
  selfCare: [
    {
      "text": "하루 세 끼를 정해진 시간에 천천히 먹고, 간식은 정해진 것만 먹으며, 식사를 거르지 않도록 합니다.",
      "refs": [
        "h3",
        "h2"
      ]
    },
    {
      "text": "먹고 마신 것을 기록하고, 채소·해조류·통곡류·콩류를 충분히 먹으며 단 음료는 물로 바꿔 봅니다.",
      "refs": [
        "h4",
        "h3",
        "h1",
        "h2"
      ]
    },
    {
      "text": "한 번에 한 가지씩 바꾸고 일주일에 0.5~1 kg 정도의 감량 속도를 목표로 하며, 주 150분 정도의 신체활동을 병행합니다.",
      "refs": [
        "h2"
      ]
    },
    {
      "text": "튀김, 기름진 육류, 가공식품, 당분이 많은 음식과 음료는 줄입니다.",
      "refs": [
        "h3",
        "h8"
      ]
    }
  ],
  references: [
    {
      "key": "h1",
      "title": "건강한 체중조절을 위한 식사",
      "publisher": "질병관리청 국가건강정보포털",
      "url": "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6547",
      "language": "ko"
    },
    {
      "key": "h2",
      "title": "12 tips to help you lose weight",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/12-tips-to-help-you-lose-weight/",
      "language": "en"
    },
    {
      "key": "h3",
      "title": "열량조절식 (식사요법)",
      "publisher": "서울아산병원",
      "url": "https://www.amc.seoul.kr/asan/healthinfo/mealtherapy/mealTherapyDetail.do?mtId=80",
      "language": "ko"
    },
    {
      "key": "h4",
      "title": "A systematic review of the use of dietary self-monitoring in behavioural weight loss interventions: delivery, intensity and effectiveness",
      "publisher": "Public Health Nutrition (Cambridge University Press)",
      "url": "https://www.cambridge.org/core/journals/public-health-nutrition/article/systematic-review-of-the-use-of-dietary-selfmonitoring-in-behavioural-weight-loss-interventions-delivery-intensity-and-effectiveness/476B83589088637C6740BA801B92185D",
      "year": 2021,
      "language": "en"
    },
    {
      "key": "h5",
      "title": "Low-carbohydrate versus balanced-carbohydrate diets for reducing weight and cardiovascular risk",
      "publisher": "Cochrane",
      "url": "https://www.cochrane.org/CD013334/ENDOC_low-carbohydrate-versus-balanced-carbohydrate-diets-reducing-weight-and-cardiovascular-risk",
      "language": "en"
    },
    {
      "key": "h6",
      "title": "Is regular exercise an effective strategy for weight loss maintenance?",
      "publisher": "Physiology & Behavior (PubMed Central)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5929468",
      "year": 2018,
      "language": "en"
    },
    {
      "key": "h7",
      "title": "What You Need to Know Before Getting Started",
      "publisher": "Nutrition.gov (USDA)",
      "url": "https://nutrition.gov/weight-management/strategies-success/interested-losing-weight",
      "language": "en"
    },
    {
      "key": "h8",
      "title": "Diets",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/diets.html",
      "language": "en"
    },
    {
      "key": "h9",
      "title": "Eating disorders",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/eating-disorders",
      "language": "en"
    },
    {
      "key": "h10",
      "title": "Drug-induced hypoglycemia",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/ency/article/000310.htm",
      "language": "en"
    }
  ],
};
