import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) is copied from
// app/spine/page.tsx and app/spine/LumbarAnswer.tsx - keep them in step.
// General medical sections come from sources that were opened and checked on
// 2026-12-15 (AAOS, NHS, MedlinePlus, 질병관리청, MSD Manual, Cochrane, PMC);
// the clinic's own claims are the three fields above. Wording is draft until the
// physician reviews it.
export const lumbarDisc: Condition = {
  slug: "lumbar-disc",
  name: "허리디스크",
  nameEn: "Lumbar Disc Herniation",
  clinic: { path: "/spine", name: "척추 클리닉", anchor: "lumbar" },
  published: true,
  modified: "2026-12-15",
  description:
    "허리디스크(요추 추간판 탈출증)의 원인, 진단, 경과, 비수술 치료와 수술을 고려하는 경우를 근거 자료와 함께 정리했습니다.",
  answer:
    "허리디스크는 척추뼈 사이의 추간판이 손상돼 내부의 수핵이 탈출하고 신경을 눌러 허리 통증과 다리 저림을 일으키는 질환입니다. 광진구 다나을신경외과의원은 진찰로 원인을 확인한 뒤 신경차단술·물리치료·체외충격파 등 비수술 치료를 우선 시행합니다.",
  symptoms: [
    "허리가 쑤시고 통증이 있다.",
    "엉덩이, 다리, 발까지 당기고 저리다.",
    "기침, 재채기를 할 때 통증이 심해진다.",
    "눕거나 편한 자세를 취하면 통증이 사라지기도 한다.",
  ],
  clinicTreatments: [
    { name: "신경차단술", method: "신경 주변 염증 부위에 약물을 주입", suitable: "다리로 뻗치는 통증이 심할 때" },
    { name: "체외충격파", method: "충격파로 통증 부위를 자극", suitable: "만성적인 근육·인대 통증이 있을 때" },
  ],
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "허리디스크는 대부분 나이가 들면서 디스크가 닳고 약해지는 퇴행 변화와 관련이 있으며, 반복적인 손상이 더해져 생길 수도 있습니다.",
      "refs": [
        "a1",
        "a4"
      ]
    },
    {
      "text": "무거운 물건을 잘못된 자세로 들어 올리거나, 허리를 구부리거나 비튼 자세에서 물건을 드는 일이 위험을 높이는 것으로 알려져 있습니다.",
      "refs": [
        "a1",
        "a2",
        "a4",
        "a5"
      ]
    },
    {
      "text": "과체중, 반복적으로 허리를 굽히거나 비트는 동작, 오래 앉거나 서 있는 생활, 운동 부족, 잦은 운전도 위험 요인으로 꼽힙니다.",
      "refs": [
        "a1",
        "a2"
      ]
    },
    {
      "text": "흡연도 위험 요인 중 하나입니다.",
      "refs": [
        "a1",
        "a2"
      ]
    },
    {
      "text": "갑작스러운 외상이나 반복되는 작은 손상으로도 디스크가 탈출할 수 있습니다.",
      "refs": [
        "a5"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "진단은 증상과 병력을 자세히 묻고 진찰하는 것에서 시작합니다. 근력, 감각, 반사 등을 확인하며, 걷는 모습이나 자세를 살펴보기도 합니다.",
      "refs": [
        "a1",
        "a2"
      ]
    },
    {
      "text": "하지직거상 검사는 누운 상태에서 무릎을 편 채 다리를 들어 올려 보는 검사입니다. 다리를 들 때 무릎 아래 다리로 뻗치는 통증(방사통)이 생기면 디스크를 의심하는 근거가 되며, 약 30~70도 사이에서 방사통이 생기면 양성(이상 소견)으로 봅니다.",
      "refs": [
        "a1",
        "a4"
      ]
    },
    {
      "text": "MRI는 어느 신경이 눌리는지 확인하는 데 쓰이는 영상 검사입니다. 4~6주가 지나도 호전되지 않거나, 증상이 빠르게 진행하거나, 마미증후군(허리 아래쪽 신경다발이 심하게 눌리는 응급 상태) 같은 심각한 징후가 있을 때 MRI 등 적극적인 검사를 고려합니다.",
      "refs": [
        "a1",
        "a4"
      ]
    },
    {
      "text": "MRI나 CT에서 디스크가 튀어나온 것처럼 보여도 아무 증상이 없는 경우가 흔합니다. 그래서 영상 결과는 증상, 진찰 소견과 함께 종합해서 판단합니다.",
      "refs": [
        "a5"
      ]
    },
    {
      "text": "X선 검사만으로는 허리디스크를 진단할 수 없고, 다른 원인을 가려내는 데 쓰입니다. 필요하면 신경전도검사나 근전도검사로 어느 신경이 영향을 받았는지 확인하기도 합니다.",
      "refs": [
        "a2"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "허리디스크는 대부분 며칠에서 몇 주에 걸쳐 서서히 좋아진다고 알려져 있습니다. 회복 중에 증상이 다시 심해지는 시기가 있을 수도 있습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "탈출한 디스크가 시간이 지나면서 줄어들거나 몸에 흡수되는 경우가 많아, 치료와 관계없이 증상이 가라앉는 경향이 있습니다.",
      "refs": [
        "a1",
        "a5"
      ]
    },
    {
      "text": "통증, 저림, 근력 약화는 몇 주에서 몇 달에 걸쳐 좋아지는 경우가 많습니다. 다만 완전히 일상 활동으로 돌아가기까지 몇 달에서 1년 이상 걸릴 수 있고, 치료 후에도 허리 통증이 이어지는 경우가 있습니다.",
      "refs": [
        "a2"
      ]
    }
  ],
  redFlags: [
    {
      "text": "소변이나 대변을 보기 어렵거나 조절이 안 되는 증상은 마미증후군(말총증후군)의 경고 신호로, 즉시 치료가 필요한 응급 상황입니다.",
      "refs": [
        "a1",
        "a4",
        "a5"
      ]
    },
    {
      "text": "엉덩이·항문·성기 주위가 저리거나 감각이 없는 증상도 마미증후군의 신호일 수 있어 즉시 진료를 받아야 합니다.",
      "refs": [
        "b2",
        "b3"
      ]
    },
    {
      "text": "다리 힘이 빠지거나 마비되는 증상, 감각이 없어지는 증상이 나타나면 진료를 받아야 합니다. 드물게 양쪽 다리에 힘이 빠지는 경우도 있습니다.",
      "refs": [
        "a2",
        "a5"
      ]
    },
    {
      "text": "다리 힘이 점점 약해지는 등 신경 증상이 빠르게 진행하는 경우에는 정해진 보존 치료 기간을 기다리지 않고 영상 검사 등 적극적인 평가를 고려합니다.",
      "refs": [
        "a4"
      ]
    },
    {
      "text": "심한 허리 통증이 계속 이어지는 경우에도 의료진에게 진료를 받는 것이 좋습니다.",
      "refs": [
        "a2"
      ]
    }
  ],
  treatments: [
    {
      "name": "약물치료(소염진통제 등)",
      "purpose": "염증과 통증을 줄여 일상 활동을 이어가기 쉽게 하는 데 쓰입니다.",
      "evidence": "미국정형외과학회(AAOS)는 이부프로펜, 나프록센 같은 소염진통제가 통증 완화에 도움이 될 수 있다고 설명합니다. 다만 영국 국민보건서비스(NHS)는 좌골신경통에서 소염진통제의 근거가 분명하지 않다고 밝히고 있어, 효과에는 개인차가 있을 수 있습니다. 코데인 계열 진통제는 중독 위험 때문에 짧은 기간만 사용해야 합니다.",
      "refs": [
        "a1",
        "b3",
        "b2"
      ]
    },
    {
      "name": "운동·물리치료",
      "purpose": "허리와 복부 근육을 강화하고 활동 범위를 점차 넓히는 것을 돕습니다.",
      "evidence": "허리와 복부 근육을 강화하는 특정 운동이 도움이 되며, 통증이 심한 초기에 잠시 쉬더라도 이후 걷기·수영 같은 가벼운 운동을 점차 늘리면 회복에 도움이 됩니다. 어떤 운동이 가장 좋은지보다 통증을 악화시키는 동작을 피하는 것이 더 중요합니다.",
      "refs": [
        "a1",
        "b2"
      ]
    },
    {
      "name": "경막외 스테로이드 주사(신경차단술)",
      "purpose": "신경 주변의 염증을 줄여 다리 통증을 일시적으로 완화하기 위한 주사입니다.",
      "evidence": "코크란 체계적 문헌고찰에서는 요천추 신경근(허리뼈에서 나와 다리로 가는 신경 뿌리) 통증에서 단기간 다리 통증과 기능장애가 약간 줄어드는 데 그쳤고 차이도 작았지만, 개별 임상시험에서는 더 뚜렷한 결과가 보고되었습니다. 이중맹검 무작위 임상시험에서 추간공(신경이 빠져나가는 척추뼈 사이의 구멍) 스테로이드 주사 후 1개월에 통증이 절반 이상 줄어든 환자는 54%로, 국소마취제(7%), 식염수(19%), 근육주사 스테로이드(21%)보다 많았고 기능도 좋아졌고 다른 진료를 받는 횟수도 줄었습니다. 다만 시간이 지나면서 반응을 유지하는 환자는 줄었습니다. 수술을 원하던 환자 55명을 대상으로 한 이중맹검 임상시험에서는 스테로이드를 넣은 신경근 주사군의 71%(28명 중 20명)가 13~28개월 동안 수술을 받지 않았고, 부피바카인 단독군은 33%(27명 중 9명)였습니다. 가바펜틴과 비교한 다기관 이중맹검 임상시험(145명)에서는 1개월 시점에 긍정적 결과를 보인 환자가 주사군 66%, 가바펜틴군 46%였으나 3개월에는 차이가 없었습니다. 2024년 메타분석에서 디스크로 인한 좌골신경통의 통증 감소 효과는 3개월 이내와 6개월 이내에 있었으나 장기 효과는 제한적이었고 신경 기능 개선은 뚜렷하지 않았습니다. 추간공 접근 임상시험 8편(771명)을 합친 2016년 메타분석에서는 3개월 시점에 통증이 평균 약 1점(0~10점) 줄어드는 완만한 효과가 있었고 장애 정도와 수술 비율은 달라지지 않았습니다. 반응하는 환자는 일부이며, 한 분석에서는 신경근 압박이 가벼운 환자의 75%, 압박이 심한 환자의 26%가 좋은 반응을 보였습니다. 6주 이상 다른 비수술 치료로 호전되지 않은 경우 단기 통증 완화에 도움이 될 수 있습니다.",
      "refs": [
        "b4",
        "a1",
        "p1",
        "p2",
        "p5",
        "p3",
        "p4",
        "p6"
      ]
    }
  ],
  surgery: [
    {
      "text": "다리 힘이 약해지거나 걷기 어려운 증상이 점점 심해지는 경우에는 비수술 치료 기간과 관계없이 수술을 더 일찍 고려할 수 있습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "일정 기간 비수술 치료를 받았는데도 심한 통증이 호전되지 않을 때 수술을 고려할 수 있습니다. 수술을 너무 늦추면(약 9~12개월 무렵) 이점이 줄어들 수 있습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "수술 대상이 되는 큰 디스크 탈출 환자 100명을 무작위 배정한 임상시험에서 주사군의 42~56%에서 호전되었고 수술군은 92~98%였습니다. 주사로 호전되지 않아 이후 수술을 받은 환자의 결과는 주사를 먼저 시도하느라 수술이 늦어진 영향은 없어 보였습니다.",
      "refs": [
        "p7"
      ]
    },
    {
      "text": "통증이 다른 치료로도 계속되어 일상생활을 하기 어렵다면, 전문의와 검사 결과를 바탕으로 수술 여부를 상의하게 됩니다. 대부분의 경우 수술이 반드시 필요한 것은 아닙니다.",
      "refs": [
        "b2",
        "b3"
      ]
    }
  ],
  selfCare: [
    {
      "text": "통증이 심한 초기에는 잠시 쉴 수 있지만, 오래 눕거나 앉아 있는 것은 피하는 것이 좋습니다. 침상 안정을 하더라도 1~2일 정도로 제한합니다.",
      "refs": [
        "a1",
        "b3"
      ]
    },
    {
      "text": "걷기, 수영, 요가처럼 가벼운 운동부터 시작해 통증이 악화되지 않는 범위에서 서서히 활동량을 늘립니다.",
      "refs": [
        "b2",
        "a1"
      ]
    },
    {
      "text": "허리를 앞으로 숙이거나 물건을 들어 올리는 동작은 천천히 조절해서 하고, 통증을 일으키는 동작은 피합니다. 낮 동안 쉬는 시간을 두되 오래 앉아 있지 않도록 합니다.",
      "refs": [
        "a1"
      ]
    }
  ],
  references: [
    {
      "key": "a1",
      "title": "Herniated Disk in the Lower Back",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/herniated-disk-in-the-lower-back/",
      "language": "en"
    },
    {
      "key": "a2",
      "title": "Herniated disk (slipped disk)",
      "publisher": "MedlinePlus (U.S. National Library of Medicine)",
      "url": "https://medlineplus.gov/ency/article/000442.htm",
      "language": "en"
    },
    {
      "key": "a4",
      "title": "요추 추간판탈출증",
      "publisher": "질병관리청 국가건강정보포털",
      "url": "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3348",
      "language": "ko"
    },
    {
      "key": "a5",
      "title": "추간판 탈출",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/home/뼈-관절-근육-장애/허리-및-목-통증/추간판-탈출",
      "language": "ko"
    },
    {
      "key": "b2",
      "title": "Slipped disc",
      "publisher": "NHS (UK)",
      "url": "https://www.nhs.uk/conditions/slipped-disc/",
      "language": "en"
    },
    {
      "key": "b3",
      "title": "Sciatica - Treatment",
      "publisher": "NHS (UK)",
      "url": "https://www.nhs.uk/conditions/sciatica/treatment/",
      "language": "en"
    },
    {
      "key": "b4",
      "title": "Epidural corticosteroid injections for lumbosacral radicular pain",
      "publisher": "Cochrane",
      "url": "https://www.cochrane.org/CD013577/BACK_epidural-corticosteroid-injections-lumbosacral-radicular-pain",
      "language": "en"
    },
    {
      "key": "p1",
      "title": "The efficacy of transforaminal injection of steroids for the treatment of lumbar radicular pain",
      "publisher": "Pain Medicine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20704666/",
      "year": 2010,
      "language": "en"
    },
    {
      "key": "p2",
      "title": "The effect of nerve-root injections on the need for operative treatment of lumbar radicular pain: a prospective, randomized, controlled, double-blind study",
      "publisher": "Journal of Bone and Joint Surgery (Am)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11097449/",
      "year": 2000,
      "language": "en"
    },
    {
      "key": "p3",
      "title": "Efficacy of epidural steroid injection in the treatment of sciatica secondary to lumbar disc herniation: a systematic review and meta-analysis",
      "publisher": "Frontiers in Neurology",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38841695/",
      "year": 2024,
      "language": "en"
    },
    {
      "key": "p4",
      "title": "Transforaminal Epidural Steroid Injections for Treating Lumbosacral Radicular Pain from Herniated Intervertebral Discs: A Systematic Review and Meta-Analysis",
      "publisher": "Anesthesia & Analgesia",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26891397/",
      "year": 2016,
      "language": "en"
    },
    {
      "key": "p5",
      "title": "Epidural steroid injections compared with gabapentin for lumbosacral radicular pain: multicenter randomized double blind comparative efficacy study",
      "publisher": "BMJ",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25883095/",
      "year": 2015,
      "language": "en"
    },
    {
      "key": "p6",
      "title": "Predictors of a favorable response to transforaminal injection of steroids in patients with lumbar radicular pain due to disc herniation",
      "publisher": "Pain Medicine",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21539702/",
      "year": 2011,
      "language": "en"
    },
    {
      "key": "p7",
      "title": "Treatment of lumbar disc herniation: epidural steroid injection compared with discectomy. A prospective, randomized study",
      "publisher": "Journal of Bone and Joint Surgery (Am)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15069129/",
      "year": 2004,
      "language": "en"
    }
  ],
};
