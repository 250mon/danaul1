import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: app/spine/page.tsx (cervical section; the 비수술 치료 sentence is the spine page's general statement).
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const cervicalDisc: Condition = {
  slug: "cervical-disc",
  name: "목디스크 (경추 추간판 탈출증)",
  nameEn: "Cervical Disc Herniation",
  clinic: { path: "/spine", name: "척추 클리닉", anchor: "cervical" },
  published: true,
  modified: "2026-12-16",
  description:
    "목디스크(경추 추간판 탈출증)의 원인, 진단, 경과, 비수술 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "목디스크는 경추 뼈와 뼈 사이의 추간판(디스크)이 탈출하거나 파열되어 경추 신경이 자극 또는 압박을 받아 목, 목과 어깨, 등, 팔에 통증 및 신경학적 증상을 나타내는 질환입니다. 광진구 다나을신경외과의원은 신경차단술·물리치료·체외충격파 등 비수술 치료를 우선합니다.",
  symptoms: [
    "목이 뻐근하고 통증이 지속된다.",
    "어깨, 등, 팔, 손까지 저리고 아프다.",
    "손에 힘이 빠지거나 감각이 둔해진다.",
    "두통이나 어지럼증이 동반되기도 한다."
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
      "text": "나이가 들면서 디스크의 수분이 줄고 탄력과 충격 흡수 능력이 떨어지는 퇴행성 변화가 주된 원인입니다.",
      "refs": [
        "v2",
        "v4"
      ]
    },
    {
      "text": "중년 이상의 절반 가까이가 증상이 없는 디스크 퇴행이나 신경 압박을 갖고 있습니다.",
      "refs": [
        "v1"
      ]
    },
    {
      "text": "무거운 물건 들기, 당기기, 비틀기 같은 동작이나 사고·낙상 등 외상 뒤에 디스크가 탈출할 수 있으나, 뚜렷한 계기 없이 생기는 경우도 있습니다.",
      "refs": [
        "v1",
        "v2"
      ]
    },
    {
      "text": "구부정하거나 목을 앞으로 내민 자세, 스마트폰 사용 등 잘못된 자세가 오래 이어지면 디스크에 부담이 쌓일 수 있습니다.",
      "refs": [
        "v3",
        "v4"
      ]
    },
    {
      "text": "위험 요인으로는 노화, 비만, 흡연, 유전적 요인, 육체적 과부하가 꼽힙니다.",
      "refs": [
        "v2"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "증상이 언제 시작됐는지, 무엇이 증상을 악화시키거나 완화하는지를 묻고, 반사·감각·근력을 확인하는 신경학적 진찰을 합니다.",
      "refs": [
        "v1",
        "v2"
      ]
    },
    {
      "text": "스펄링 검사, 어깨 외전 시 통증 감소 징후(팔을 머리 위로 올리면 통증이 줄어드는 징후) 등 증상을 유발해 보는 검사를 활용하며, 척수병증(척수가 눌려 생기는 병)이 의심되면 주먹 쥐었다 펴기 검사 등을 쓰기도 합니다.",
      "refs": [
        "v2"
      ]
    },
    {
      "text": "X선은 뼈의 이상을 보는 데 쓰이며 디스크 탈출 자체는 확인하기 어렵습니다. MRI(자기공명영상)는 디스크와 신경 상태를 보는 핵심 검사입니다.",
      "refs": [
        "v1",
        "v2",
        "v4"
      ]
    },
    {
      "text": "CT(컴퓨터단층촬영)는 뼈가시(골극)를 자세히 볼 때 쓰이며, 근전도·신경전도 검사는 신경 압박 여부를 확인하고 다른 질환과 구분하는 데 도움이 됩니다.",
      "refs": [
        "v1",
        "v2"
      ]
    },
    {
      "text": "어깨 질환, 팔꿈치·손목 신경 포착 증후군(신경이 좁은 통로에서 눌리는 병), 심장 질환 등이 비슷한 증상을 낼 수 있어 구별해야 합니다.",
      "refs": [
        "v1"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "경추 신경근병증(목뼈 부위에서 신경 뿌리가 눌려 생기는 병) 환자 대부분은 시간이 지나면서 좋아지고, 치료가 필요 없는 경우도 많습니다.",
      "refs": [
        "v1"
      ]
    },
    {
      "text": "통증이 며칠~몇 주 안에 가라앉는 사람도 있고 더 오래 걸리는 사람도 있습니다. 재발할 수 있으나 다시 생겨도 대개 특별한 치료 없이 나아집니다.",
      "refs": [
        "v1"
      ]
    },
    {
      "text": "대부분 수술 없이 치료할 수 있습니다.",
      "refs": [
        "v4"
      ]
    },
    {
      "text": "신경이 오래 눌려 있으면 수술 후에도 회복이 어려울 수 있으므로 치료 시기를 전문의와 상의해야 합니다.",
      "refs": [
        "v4"
      ]
    }
  ],
  redFlags: [
    {
      "text": "팔이나 손의 힘이 점점 빠지거나 마비가 진행되면 빨리 진료를 받아야 합니다.",
      "refs": [
        "v3",
        "v4",
        "v2"
      ]
    },
    {
      "text": "손이 둔해져 젓가락질이나 단추 채우기가 어렵거나 걸음이 불안정해지는 것은 척수가 눌렸다는 신호일 수 있습니다.",
      "refs": [
        "v2",
        "v5"
      ]
    },
    {
      "text": "소변·대변 조절이 어려워지면 즉시 진료를 받아야 합니다.",
      "refs": [
        "v3",
        "v4",
        "v5"
      ]
    },
    {
      "text": "증상이 점점 나빠지거나 몸 일부의 움직임·감각이 새로 사라지면 진료가 필요합니다.",
      "refs": [
        "v5"
      ]
    }
  ],
  treatments: [
    {
      "name": "약물치료",
      "purpose": "신경 주변의 염증과 통증을 줄이기 위해 소염진통제 등을 사용합니다.",
      "evidence": "소염진통제를 1차로 쓰며, 오래 복용하면 위장관 출혈과 간·신장에 영향을 줄 수 있어 주의해야 합니다. 급성기에는 먹는 스테로이드·근이완제·마약성 진통제를 짧게, 제한적으로 쓸 수 있습니다. 마약성 진통제는 다른 방법으로 조절되지 않는 심한 통증에 한해 제한된 기간만 쓰며, 이상반응과 중독에 유의해야 합니다.",
      "refs": [
        "v1",
        "v2",
        "v4"
      ]
    },
    {
      "name": "운동·물리치료 및 단기 목 보조기(칼라) 사용",
      "purpose": "운동과 물리치료로 통증을 줄이고 목 근력과 관절 가동범위를 개선하며, 목 보조기(칼라)는 목 근육을 쉬게 하려는 목적으로 씁니다.",
      "evidence": "물리치료는 초기에 하는 수술하지 않는 치료이고, 부드러운 목 보조기는 짧은 기간만 씁니다. 오래 사용하면 목 근육이 약해질 수 있기 때문입니다. 운동·물리치료는 근력과 유연성을 회복하는 데 쓰입니다.",
      "refs": [
        "v1",
        "v2"
      ]
    },
    {
      "name": "경막외·경추간공 스테로이드 주사(신경차단술)",
      "purpose": "눌린 신경 주변의 붓기와 염증을 줄여 통증을 완화하려는 시술입니다.",
      "evidence": "이 주사는 신경을 누르는 구조 자체를 없애지는 못하지만, 신경이 회복될 때까지 붓기와 통증을 줄일 수 있습니다. 다른 치료에 반응하지 않을 때 선택적 경추간공 스테로이드 주사를 고려할 수 있으며, 당뇨가 있으면 용량을 조절해야 합니다. 경추 신경근통 환자 169명을 대상으로 한 다기관 무작위 임상시험에서는 주사만 맞은 군, 약물·물리치료 등 보존 치료만 받은 군, 둘을 함께 받은 군 사이에 1개월 시점의 팔 통증 점수에 유의한 차이가 없었습니다. 3개월 시점에 좋은 결과를 보인 비율은 병행군 56.9%, 주사군 36.7%, 보존 치료군 26.8%였습니다. 주사의 이점과 위험은 시술 전에 의료진의 설명을 듣고 판단하시기 바랍니다.",
      "refs": [
        "v1",
        "v2",
        "v4",
        "p8"
      ]
    }
  ],
  surgery: [
    {
      "text": "6주 이상 적극적으로 보존 치료를 해도 일상생활이 어려운 통증이 남거나, 근력 저하·보행 장애·대소변 장애 같은 마비 증상이 진행되면 수술을 고려합니다.",
      "refs": [
        "v3"
      ]
    },
    {
      "text": "신경 기능이 계속 나빠지는 경우(진행하는 신경학적 결손)는 수술이 꼭 필요한 대표적 상황(절대적 적응증)이고, 척수병증 징후 등은 그 밖의 수술 대상입니다.",
      "refs": [
        "v2"
      ]
    },
    {
      "text": "경추에서는 앞쪽으로 접근해 디스크를 제거하고 뼈를 붙이는 방법(전방 추간판 절제술·추체간 유합술)이 많이 쓰이고, 옆쪽(외측)으로 디스크가 탈출한 경우에는 후방 추간공 확장술, 여러 마디에서 척수가 눌린 경우에는 후궁 절제술·성형술을 씁니다.",
      "refs": [
        "v2"
      ]
    },
    {
      "text": "경추 수술 후 신경 손상(약 1%), 호너 증후군, 반회후두신경 손상(2~11%), 연하곤란(삼킴 곤란), 제5 경추 신경근 마비(4.8~9.5%) 등이 보고되어 있습니다.",
      "refs": [
        "v2"
      ]
    }
  ],
  selfCare: [
    {
      "text": "초기에는 안정을 취하고 쉬되, 오래 누워 있는 것은 피합니다.",
      "refs": [
        "v2"
      ]
    },
    {
      "text": "올바른 자세를 유지하고 체중을 관리하며 금연하는 것이 위험을 낮추는 데 도움이 됩니다.",
      "refs": [
        "v2",
        "v3"
      ]
    },
    {
      "text": "소염진통제는 의료진의 안내에 따라 복용하고, 오래 복용할 때는 위장관·간·신장에 주의해야 합니다.",
      "refs": [
        "v2",
        "v4"
      ]
    },
    {
      "text": "질환이 있는 상태에서 운동을 잘못하면 해로울 수 있으므로 의료진과 상담한 뒤 시작하는 것이 좋습니다.",
      "refs": [
        "v2"
      ]
    },
    {
      "text": "목 보조기는 짧은 기간만 쓰는 것이 좋습니다.",
      "refs": [
        "v1"
      ]
    }
  ],
  references: [
    {
      "key": "v1",
      "title": "Cervical Radiculopathy (Pinched Nerve)",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/cervical-radiculopathy-pinched-nerve/",
      "language": "en"
    },
    {
      "key": "v2",
      "title": "추간판탈출증(디스크)",
      "publisher": "질병관리청 국가건강정보포털",
      "url": "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3348",
      "language": "ko"
    },
    {
      "key": "v3",
      "title": "경추 추간판 탈출증(목디스크)",
      "publisher": "서울아산병원 질환백과",
      "url": "https://amc.seoul.kr/asan/healthinfo/disease/diseaseDetail.do?contentId=31869",
      "language": "ko"
    },
    {
      "key": "v4",
      "title": "목디스크(경추 추간판탈출증)",
      "publisher": "한양대학교병원 Hihy건강백과",
      "url": "https://seoul.hyumc.com/hydic/view.do?no=1378",
      "language": "ko"
    },
    {
      "key": "v5",
      "title": "Cervical spondylosis",
      "publisher": "MedlinePlus",
      "url": "https://medlineplus.gov/ency/article/000436.htm",
      "language": "en"
    },
    {
      "key": "p8",
      "title": "Epidural steroid injections, conservative treatment, or combination treatment for cervical radicular pain: a multicenter, randomized, comparative-effectiveness study",
      "publisher": "Anesthesiology",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25335172/",
      "year": 2014,
      "language": "en"
    }
  ],
};
