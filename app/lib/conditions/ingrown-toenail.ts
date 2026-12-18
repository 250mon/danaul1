import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) is copied from
// app/(ko)/surgery/page.tsx (ingrowing section) - keep them in step. General medical sections come from
// sources that were opened and checked (see `references`); wording is draft
// until the physician reviews it.
export const ingrownToenail: Condition = {
  slug: "ingrown-toenail",
  name: "내향성 발톱 (내성발톱)",
  nameEn: "Ingrowing Toenail",
  clinic: { path: "/surgery", name: "외과 클리닉", anchor: "ingrowing" },
  published: true,
  modified: "2026-12-18",
  description:
    "내향성 발톱(내성발톱)의 원인, 진단, 경과, 치료와 시술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "내향성 발톱은 발톱이 살을 파고들어 통증과 염증을 유발하는 질환입니다. 방치하면 걷기 힘들 정도의 통증과 2차 감염이 발생할 수 있습니다. 광진구 다나을신경외과의원은 부분 절제술이나 교정 치료로 치료합니다.",
  symptoms: [
    "엄지발가락 주위가 붉게 붓고 아프다.",
    "신발을 신거나 걸을 때 통증이 심해진다.",
    "염증이 심해지면 고름이 나오기도 한다.",
    "발톱 주위에 육아종(살이 튀어나옴)이 생긴다."
  ],
  clinicTreatments: [
    {
      "name": "부분 절제술",
      "method": "간단한 절제술로 시술 시간이 10~15분 정도로 매우 짧고, 시술 직후 일상생활로 바로 복귀할 수 있으며, 통증이 거의 없거나 적고 재발률이 매우 낮습니다"
    },
    {
      "name": "교정 치료"
    }
  ],
  headings: {
    "clinic": "다나을신경외과의 치료",
    "treatments": "치료의 종류와 근거",
    "surgery": "시술을 고려하는 경우"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "발톱을 너무 짧게 깎거나 모서리를 둥글게 깎으면 발톱 가장자리가 살을 파고들기 쉽습니다.",
      "refs": [
        "t2",
        "t3"
      ]
    },
    {
      "text": "발가락을 조이는 꽉 끼는 신발이나 폭이 좁은 신발이 원인이 되거나 증상을 악화시킬 수 있습니다.",
      "refs": [
        "t1",
        "t2",
        "t6"
      ]
    },
    {
      "text": "발톱이 발가락에 비해 크거나 휘어 있는 경우처럼 타고난 모양이 관련될 수 있습니다.",
      "refs": [
        "t2",
        "t3"
      ]
    },
    {
      "text": "발가락을 부딪치는 등의 외상이 계기가 될 수 있습니다.",
      "refs": [
        "t2",
        "t3"
      ]
    },
    {
      "text": "발톱 무좀으로 인한 발톱 변형, 발가락뼈의 돌출, 비만이나 노화로 인한 발톱 굴곡, 가족력도 관련 요인으로 알려져 있습니다.",
      "refs": [
        "t7"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "대부분 의료진이 발가락을 살펴보고 증상을 묻는 것으로 진단합니다.",
      "refs": [
        "t3",
        "t7"
      ]
    },
    {
      "text": "혈액검사, 조직검사, X선 촬영은 보통 필요하지 않습니다.",
      "refs": [
        "t3",
        "t7"
      ]
    },
    {
      "text": "발톱 가장자리의 딱딱함, 압통(눌렀을 때의 통증), 붉어짐, 붓기가 주요 소견이며 감염되면 고름이 동반될 수 있습니다.",
      "refs": [
        "t2",
        "t6"
      ]
    },
    {
      "text": "감염이 심한 경우 세균이나 곰팡이 배양검사를 시행할 수 있습니다.",
      "refs": [
        "t4"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "초기에는 증상이 없거나 압박을 받을 때만 아프다가, 치료하지 않으면 감염되어 통증, 붉어짐, 붓기가 심해지고 고름이 찰 수 있습니다.",
      "refs": [
        "t6"
      ]
    },
    {
      "text": "방치하면 통증으로 걷기 등 일상생활이 불편해지고 연조직염(피부와 그 아래 조직의 세균 감염) 같은 2차 감염이 생길 수 있습니다.",
      "refs": [
        "t7"
      ]
    },
    {
      "text": "부분 발톱 절제 후 발톱이 다시 자라는 데에는 대개 2~4개월이 걸립니다.",
      "refs": [
        "t3"
      ]
    },
    {
      "text": "올바른 발 관리를 하면 대개 다시 생기지 않는다는 설명이 있으나, 반복되는 경우도 있어 이때는 추가 치료를 고려할 수 있습니다.",
      "refs": [
        "t4",
        "t3"
      ]
    }
  ],
  redFlags: [
    {
      "text": "고름이 차거나 통증과 붓기가 심하고 붉은 부위가 번지는 경우 진료가 필요합니다.",
      "refs": [
        "t1",
        "t4"
      ]
    },
    {
      "text": "열이 나거나 오한이 드는 경우 진료가 필요합니다.",
      "refs": [
        "t1",
        "t3"
      ]
    },
    {
      "text": "당뇨병, 신경 손상, 발의 혈액순환 장애가 있는 사람은 집에서 치료하지 말고 바로 진료를 받아야 합니다.",
      "refs": [
        "t3",
        "t4"
      ]
    },
    {
      "text": "집에서 며칠간 관리해도 나아지지 않거나 오히려 나빠지면 진료를 받습니다.",
      "refs": [
        "t1",
        "t2",
        "t4"
      ]
    }
  ],
  treatments: [
    {
      "name": "자가 관리와 보존적 치료",
      "purpose": "초기 또는 가벼운 경우 염증과 통증을 줄이고 발톱이 다시 살 속으로 파고들지 않도록 돕습니다.",
      "evidence": "따뜻한 물 족욕, 발가락 공간이 넉넉한 신발이나 샌들 착용, 발톱 모서리 아래에 솜이나 치실을 끼우는 방법이 쓰입니다. 다만 보존적 치료의 효과를 입증한 임상시험은 부족하며, 증상이 경증에서 중등도인 경우에 적용할 수 있습니다. 스스로 파고든 부분을 잘라내는 것은 권하지 않습니다.",
      "refs": [
        "t1",
        "t2",
        "t3",
        "t5"
      ]
    },
    {
      "name": "발톱 교정 치료(발톱 아래 튜브·테이핑 등)",
      "purpose": "발톱 가장자리를 살과 분리해 발톱이 자라 나올 때까지 압박을 줄이는 것을 목표로 합니다.",
      "evidence": "테이핑, 발톱 아래에 정맥주사용 튜브를 얹는 방식, 솜 고정법, 금속 보조기 등이 있으며 치료는 보통 2~12주 이어집니다. 이들 방법을 비교한 근거는 충분하지 않고, 서울아산병원 자료에는 교정 치료 항목이 따로 없습니다.",
      "refs": [
        "t5",
        "t6",
        "t7"
      ]
    },
    {
      "name": "항생제",
      "purpose": "발톱 주변에 감염이 생겼을 때 세균 감염을 조절하기 위해 사용합니다.",
      "evidence": "영국 국민보건서비스(NHS), 오소인포, 메드라인플러스는 감염이 생기면 항생제가 처방될 수 있다고 설명합니다. 반면 미국가정의학회 논문은 뚜렷하고 넓은 연조직염이 없으면 항생제를 권하지 않으며, 수술 전후 항생제가 결과를 개선하지 못한다고 정리합니다. 서울아산병원 자료는 염증이 심할 때 항생제를 먼저 시도하기도 한다고 합니다. 자료마다 기준이 달라 개별 상태에 따라 의사가 판단합니다.",
      "refs": [
        "t1",
        "t2",
        "t3",
        "t5",
        "t7"
      ]
    },
    {
      "name": "부분 발톱 절제술(± 발톱 기질 처치)",
      "purpose": "파고드는 발톱의 일부를 국소 마취 후 제거하여 통증과 염증의 원인을 없앱니다.",
      "evidence": "증상이 심하거나 낫지 않고 반복될 때 시행하는 방법이며, 발톱이 다시 자라는 데 2~4개월이 걸립니다. 발톱 기질(뿌리)을 페놀 등으로 함께 처치하면 증상 재발이 더 적었고, 페놀 사용 시 재발률은 약 1.1~4.3%입니다. 다만 근거 수준이 높지 않고 추적 기간이 대부분 6개월 미만이라는 한계가 있습니다.",
      "refs": [
        "t2",
        "t3",
        "t4",
        "t5"
      ]
    }
  ],
  surgery: [
    {
      "text": "증상이 심하거나, 낫지 않거나, 자주 재발하는 경우 부분 발톱 절제술을 고려할 수 있습니다.",
      "refs": [
        "t2",
        "t3"
      ]
    },
    {
      "text": "반복 감염이 있으면 발톱 기질 일부를 화학물질 등으로 처치하여 해당 부위 발톱이 다시 자라지 않게 하는 방법을 고려할 수 있습니다.",
      "refs": [
        "t4",
        "t5"
      ]
    },
    {
      "text": "중등도 이상의 경우 비수술 치료보다 수술이 재발을 줄이는 데 유리하다고 권고하는 논문이 있습니다(근거가 제한적입니다).",
      "refs": [
        "t5"
      ]
    },
    {
      "text": "당뇨병이 조절되지 않으면 화학적 기질 처치를 되도록 피해야 하는 경우(상대 금기)로 분류됩니다. 당뇨병이 있으면 의료진 평가가 우선입니다.",
      "refs": [
        "t5",
        "t3"
      ]
    }
  ],
  selfCare: [
    {
      "text": "발톱은 둥글게 자르지 말고 일자로 자르며, 발가락 끝보다 짧게 깎지 않습니다.",
      "refs": [
        "t2",
        "t3",
        "t7"
      ]
    },
    {
      "text": "발가락 앞쪽 공간이 넉넉한 신발과 양말을 착용합니다.",
      "refs": [
        "t1",
        "t2",
        "t3"
      ]
    },
    {
      "text": "발을 청결하고 건조하게 유지하고 발톱 주변을 뜯지 않습니다.",
      "refs": [
        "t1",
        "t3"
      ]
    },
    {
      "text": "초기에는 따뜻한 물에 발을 담그고 물기를 잘 말리며, 진통제로 통증을 줄일 수 있다는 안내가 있습니다. 파고든 발톱을 직접 잘라내지는 않습니다.",
      "refs": [
        "t1",
        "t3",
        "t4"
      ]
    },
    {
      "text": "당뇨병이 있다면 정기적인 발 검진과 발톱 관리가 필요합니다.",
      "refs": [
        "t3",
        "t7"
      ]
    }
  ],
  references: [
    {
      "key": "t1",
      "title": "Ingrown toenail",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/ingrown-toenail/",
      "language": "en"
    },
    {
      "key": "t2",
      "title": "Ingrown Toenail",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/ingrown-toenail/",
      "language": "en"
    },
    {
      "key": "t3",
      "title": "Ingrown toenail",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/ency/article/001237.htm",
      "language": "en"
    },
    {
      "key": "t4",
      "title": "Ingrown Toenails",
      "publisher": "Cleveland Clinic",
      "url": "https://my.clevelandclinic.org/health/diseases/17129-ingrown-toenails",
      "language": "en"
    },
    {
      "key": "t5",
      "title": "Ingrown Toenail (Am Fam Physician 2019;100(3):158-164)",
      "publisher": "American Academy of Family Physicians",
      "url": "https://aafp.org/afp/2019/0801/p158.html",
      "year": 2019,
      "language": "en"
    },
    {
      "key": "t6",
      "title": "내신성 발톱",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/home/피부-질환/손발톱-장애/내신성-발톱",
      "language": "ko"
    },
    {
      "key": "t7",
      "title": "내향성 손발톱",
      "publisher": "서울아산병원 질환백과",
      "url": "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseDetail.do?contentId=32474",
      "language": "ko"
    }
  ],
};
