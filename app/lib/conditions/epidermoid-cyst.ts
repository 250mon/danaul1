import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) is copied from
// app/surgery/page.tsx (cyst section) - keep them in step. General medical sections come from
// sources that were opened and checked (see `references`); wording is draft
// until the physician reviews it.
export const epidermoidCyst: Condition = {
  slug: "epidermoid-cyst",
  name: "피지낭 (표피낭종)",
  nameEn: "Epidermoid Cyst",
  clinic: { path: "/surgery", name: "외과 클리닉", anchor: "cyst" },
  published: true,
  modified: "2026-12-15",
  description:
    "피지낭(표피낭종)의 원인, 진단, 경과, 치료와 제거를 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "피지낭은 피부 아래에 주머니(낭)가 생겨 각질과 피지가 쌓이는 혹입니다. 크기가 작고 증상이 없으면 경과를 볼 수 있지만, 커지거나 염증이 생기면 치료가 필요합니다. 낭의 벽이 남으면 재발하므로 완전히 제거하는 것이 중요합니다.",
  symptoms: [
    "피부 밑에 동그랗고 말랑한 혹이 만져진다.",
    "혹 가운데 검은 점 같은 구멍이 보인다.",
    "짜면 하얗고 냄새나는 내용물이 나온다.",
    "붉게 붓고 아프면 염증이 생긴 상태다."
  ],
  clinicTreatments: [
    {
      "name": "경과 관찰",
      "suitable": "크기가 작고 증상이 없을 때"
    },
    {
      "name": "치료(낭의 완전 제거)",
      "suitable": "커지거나 염증이 생겼을 때"
    }
  ],
  headings: {
    "clinic": "다나을신경외과의 치료",
    "treatments": "치료의 종류와 근거",
    "surgery": "제거를 고려하는 경우"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "표피낭종은 모낭 입구가 막히거나 피부 세포가 피부 속으로 들어가 증식하면서 생깁니다. 낭종 벽의 세포가 만들어 낸 케라틴(피부를 이루는 단백질)이 안쪽을 채웁니다.",
      "refs": [
        "c3",
        "c5",
        "c6"
      ]
    },
    {
      "text": "피부나 모낭의 손상, 수술 상처, 여드름이 관련될 수 있습니다. 털이 없는 부위에서는 외상으로 표피 세포가 피부 깊숙이 밀려 들어가 생기기도 합니다.",
      "refs": [
        "c4",
        "c5"
      ]
    },
    {
      "text": "흔히 피지낭종이라 부르지만 정확하지 않은 이름이라는 설명도 있습니다. 이 낭종은 피지샘과 무관하며 피지가 아니라 케라틴으로 차 있습니다.",
      "refs": [
        "c4",
        "c5"
      ]
    },
    {
      "text": "주로 청장년기에 흔하고 남성에게 더 많다고 합니다.",
      "refs": [
        "c4",
        "c5"
      ]
    },
    {
      "text": "가드너 증후군 같은 드문 유전 질환이 있으면 낭종이 여러 개 생길 수 있습니다.",
      "refs": [
        "c3",
        "c4",
        "c5"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "대부분 낭종을 눈으로 보고 만져 보는 진찰만으로 진단합니다.",
      "refs": [
        "c3",
        "c4",
        "c5"
      ]
    },
    {
      "text": "전형적인 낭종은 단단하고 둥글며 피부 아래에서 움직이고, 가운데에 작은 구멍(배출구)이 보이는 경우가 많습니다. 짜면 냄새가 나는 치즈 같은 물질이 나올 수 있습니다.",
      "refs": [
        "c3",
        "c4"
      ]
    },
    {
      "text": "필요하면 초음파로 낭종 내부를 확인하며, 큰 낭종은 CT(컴퓨터단층촬영)를 쓰기도 합니다. 다만 전형적인 낭종에서는 초음파가 대개 필요하지 않다는 설명도 있습니다.",
      "refs": [
        "c4",
        "c5"
      ]
    },
    {
      "text": "진단이 불분명할 때 조직검사를 합니다. 제거한 조직은 병리검사(현미경 검사)를 하도록 권하는 자료도 있습니다.",
      "refs": [
        "c4",
        "c5",
        "c6"
      ]
    },
    {
      "text": "피부에 새로 생긴 덩어리는 정확한 진단을 위해 진료를 받아 보는 것이 좋습니다.",
      "refs": [
        "c5"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "대부분 천천히 자라며 통증이 없고 해롭지 않은 경우가 많습니다.",
      "refs": [
        "c1",
        "c4",
        "c5"
      ]
    },
    {
      "text": "일부는 줄어들거나 저절로 없어진다고 하지만, 치료하지 않으면 평생 남을 수도 있습니다.",
      "refs": [
        "c5",
        "c6"
      ]
    },
    {
      "text": "낭종이 터지면 내용물이 주변 조직으로 새어 나와 붓고 붉어지고 아플 수 있으며, 세균 감염이 함께 생길 수 있습니다. 이런 경우 흉터가 남기도 합니다.",
      "refs": [
        "c1",
        "c3",
        "c4"
      ]
    },
    {
      "text": "저절로 터져 내용물이 나온 낭종도 다시 생길 수 있습니다.",
      "refs": [
        "c6"
      ]
    },
    {
      "text": "낭종 안에서 피부암이 생기는 경우는 매우 드뭅니다.",
      "refs": [
        "c1",
        "c3",
        "c4",
        "c5"
      ]
    }
  ],
  redFlags: [
    {
      "text": "낭종 주위가 붓고 붉어지며 아프거나 열감(뜨거운 느낌)이 있는 경우, 또는 고름이 나오는 경우에는 감염일 수 있으므로 진료가 필요합니다.",
      "refs": [
        "c5",
        "c6"
      ]
    },
    {
      "text": "낭종이 빠르게 커지거나 크기가 5cm를 넘으면 진료를 받아야 합니다.",
      "refs": [
        "c5"
      ]
    },
    {
      "text": "낭종의 모양이나 성질이 달라진 경우에도 진료를 받는 것이 좋습니다.",
      "refs": [
        "c5"
      ]
    },
    {
      "text": "새로 생긴 피부 덩어리가 무엇인지 확실하지 않을 때도 진료를 받는 것이 좋습니다.",
      "refs": [
        "c5",
        "c6"
      ]
    }
  ],
  treatments: [
    {
      "name": "경과 관찰(증상 없는 작은 낭종)",
      "purpose": "통증이나 염증이 없는 작은 표피낭종을 당장 치료하지 않고 지켜보는 방법입니다.",
      "evidence": "증상이 없는 작은 낭종은 치료 없이 두어도 되는 경우가 많습니다. 저절로 사라지는 경우도 있지만 치료하지 않으면 평생 남을 수 있으며, 크기나 모양이 바뀌면 진료를 받는 것이 좋습니다.",
      "refs": [
        "c3",
        "c4",
        "c5",
        "c6"
      ]
    },
    {
      "name": "염증이 있을 때의 치료",
      "purpose": "낭종이 붓고 붉어지고 아픈 경우 염증과 증상을 가라앉히기 위한 치료입니다.",
      "evidence": "자료에 따라 온찜질, 스테로이드 주사, 항생제, 작게 절개해 내용물을 빼내는 절개 배농이 쓰입니다. 절개 배농은 증상을 줄여 주지만 낭종 벽이 남아 있으면 다시 생길 수 있으며, 어떤 방법을 쓸지는 진료에서 결정합니다.",
      "refs": [
        "c1",
        "c2",
        "c3",
        "c4",
        "c5",
        "c6"
      ]
    },
    {
      "name": "수술적 제거",
      "purpose": "낭종 내용물과 낭종 벽을 함께 제거해 낭종이 다시 차오르는 것을 줄이기 위한 방법입니다.",
      "evidence": "낭종 벽까지 완전히 제거하는 것이 재발을 줄이는 방법으로 알려져 있습니다. 2~3mm 정도로 작게 절개해 내용물을 짜내고 벽을 꺼내는 방법도 있으나, 염증이나 흉터가 있으면 더 크게 절개해야 할 수 있고 벽이 일부 남으면 다시 생길 수 있습니다.",
      "refs": [
        "c1",
        "c2",
        "c4",
        "c5"
      ]
    }
  ],
  surgery: [
    {
      "text": "증상이 없으면 반드시 제거할 필요는 없으나, 외관상 신경 쓰이거나 불편하면 제거를 고려할 수 있습니다.",
      "refs": [
        "c1",
        "c3",
        "c4"
      ]
    },
    {
      "text": "염증이 반복되거나 터진 적이 있는 낭종은 흉터가 생길 수 있어 제거를 고려하는 이유가 됩니다.",
      "refs": [
        "c1",
        "c3"
      ]
    },
    {
      "text": "염증이 있는 낭종은 제거가 어려워 염증이 가라앉을 때까지(대개 1주 정도로 알려져 있음) 수술을 미루기도 합니다. 먼저 항생제를 쓰거나 절개 배농을 하는 경우도 있습니다.",
      "refs": [
        "c2"
      ]
    },
    {
      "text": "수술은 국소마취를 하고 낭종 벽까지 제거하는 방식이며, 출혈·감염·흉터가 생길 수 있습니다.",
      "refs": [
        "c5",
        "c4"
      ]
    },
    {
      "text": "증상이 없어도 크기가 변했거나 진단이 불확실하면 제거한 뒤 조직검사를 하기도 합니다.",
      "refs": [
        "c4"
      ]
    }
  ],
  selfCare: [
    {
      "text": "낭종을 직접 짜거나 터뜨리거나 바늘로 찌르지 않는 것이 좋습니다. 감염과 흉터 위험이 커지고 다시 생길 가능성이 높아집니다.",
      "refs": [
        "c5",
        "c6"
      ]
    },
    {
      "text": "염증이 생겼을 때는 온찜질이 도움이 될 수 있으나, 증상이 계속되거나 심해지면 진료를 받아야 합니다.",
      "refs": [
        "c5"
      ]
    },
    {
      "text": "크기, 색, 통증의 변화를 지켜보고, 붓기나 고름이 생기면 진료를 받는 것이 좋습니다.",
      "refs": [
        "c5",
        "c6"
      ]
    },
    {
      "text": "제거한 자리에 덩어리가 다시 만져지면 다시 진료를 받는 것이 좋습니다.",
      "refs": [
        "c1"
      ]
    }
  ],
  references: [
    {
      "key": "c1",
      "title": "Minimal Excision of Epidermoid Cysts (patient handout)",
      "publisher": "American Family Physician (AAFP)",
      "url": "https://www.aafp.org/pubs/afp/issues/2002/0401/p1423.html",
      "year": 2002,
      "language": "en"
    },
    {
      "key": "c2",
      "title": "Minimal Excision Technique for Epidermoid (Sebaceous) Cysts",
      "publisher": "American Family Physician (AAFP)",
      "url": "https://www.aafp.org/pubs/afp/issues/2002/0401/p1409.html",
      "year": 2002,
      "language": "en"
    },
    {
      "key": "c3",
      "title": "표피낭종",
      "publisher": "서울아산병원 질환백과",
      "url": "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseDetail.do?contentId=32521",
      "language": "ko"
    },
    {
      "key": "c4",
      "title": "Epidermoid cyst",
      "publisher": "DermNet",
      "url": "https://dermnetnz.org/topics/epidermoid-cyst",
      "language": "en"
    },
    {
      "key": "c5",
      "title": "Epidermal Inclusion Cyst",
      "publisher": "Cleveland Clinic",
      "url": "https://my.clevelandclinic.org/health/diseases/21465-epidermal-inclusion-cyst",
      "language": "en"
    },
    {
      "key": "c6",
      "title": "Epidermoid Cysts of the Skin",
      "publisher": "Cedars-Sinai",
      "url": "https://www.cedars-sinai.org/health-topics/epidermoid-cysts-of-the-skin",
      "language": "en"
    }
  ],
};
