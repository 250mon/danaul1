import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: app/joint/page.tsx (ankle section).
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const ankleSprain: Condition = {
  slug: "ankle-sprain",
  name: "발목 염좌",
  nameEn: "Ankle Sprain",
  clinic: { path: "/joint", name: "관절 클리닉", anchor: "ankle" },
  published: true,
  modified: "2026-12-16",
  description:
    "발목 염좌의 원인, 진단, 경과, 치료와 만성 발목 불안정증으로 이어질 때를 근거 자료와 함께 정리했습니다.",
  answer:
    "발목 염좌는 흔히 '발목을 삐었다'고 표현하는, 발목 인대가 손상된 상태입니다. 초기에 적절한 고정이나 치료를 하지 않으면 인대가 느슨해져 습관적으로 발목을 삐는 만성 발목 불안정증으로 진행될 수 있습니다. 광진구 다나을신경외과의원 관절 클리닉에서 진료합니다.",
  symptoms: [
    "발목 삔 부위가 붓고 멍이 든다.",
    "걸을 때 발목이 불안정하고 통증이 있다.",
    "조금만 울퉁불퉁한 길을 가도 발목이 꺾일 것 같다.",
    "발목을 눌렀을 때 특정 부위에 압통이 심하다."
  ],
  clinicTreatments: [
    { name: "초음파 인대 검사", method: "초음파로 인대 손상 정도를 확인" },
    { name: "부목 고정", method: "손상된 부위를 부목으로 고정" },
  ],
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "울퉁불퉁한 길을 걷거나 달릴 때, 넘어지거나 헛디딜 때 발목이 꺾이면서 생깁니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "방향 전환과 점프가 많은 농구, 축구, 테니스 같은 운동에서 흔하며, 질병관리청은 점프 후 착지나 상대 발을 밟는 상황을 예로 듭니다.",
      "refs": [
        "a1",
        "a6"
      ]
    },
    {
      "text": "위험 요인으로는 균형 감각 저하, 인대가 느슨한 체질, 발목 정렬 이상, 지지력이 약하거나 미끄러운 신발, 이전에 염좌를 겪은 적이 있는 경우가 꼽힙니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "2020년 스포츠안전사고 실태조사에서 생활스포츠 손상 중 발목 손상이 38.15%로 가장 많았습니다.",
      "refs": [
        "a6"
      ]
    },
    {
      "text": "운동 전 준비운동 부족이나 근육 피로도 염좌와 관련된 요인입니다.",
      "refs": [
        "a2"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "진단은 주로 다친 경위를 묻는 문진과 관찰, 압통(눌렀을 때의 통증) 확인, 관절 움직임과 안정성을 보는 신체검사로 이루어집니다.",
      "refs": [
        "a1",
        "a8"
      ]
    },
    {
      "text": "모든 염좌에 X선 촬영이 필요한 것은 아니며, 골절이 의심될 때 촬영합니다. 특정 부위의 통증이 매우 심하거나 다친 직후 도움 없이는 체중을 싣지 못하는 경우가 그 예입니다.",
      "refs": [
        "a8",
        "a1"
      ]
    },
    {
      "text": "오타와 발목 규칙은 골절 여부를 가려내기 위한 기준으로, 네 걸음을 걸을 수 있는지, 안쪽·바깥쪽 복사뼈의 뒤쪽 가장자리 또는 끝부분을 눌렀을 때 아픈지, 발의 주상골과 제5중족골 기저부(뼈의 아랫부분)를 눌렀을 때 아픈지 등을 확인합니다.",
      "refs": [
        "a5"
      ]
    },
    {
      "text": "미국가정의학회(AAFP)가 인용한 27개 연구(15,581명)의 메타분석에서 오타와 규칙의 민감도(골절을 찾아내는 비율)는 97.6%, 특이도(골절이 없는 사람을 정상으로 가려내는 비율)는 31.5%였습니다. 즉 골절을 놓칠 가능성은 낮지만 골절이 없는 사람에게도 촬영을 권하게 될 수 있으며, 이 규칙을 쓰면 방사선 촬영이 30~40% 줄 것으로 추정되었습니다.",
      "refs": [
        "a5"
      ]
    },
    {
      "text": "인대 손상은 1도(미세 손상), 2도(부분 파열), 3도(완전 파열)로 나누며, 붓기와 멍, 체중을 실을 때의 통증, 불안정성의 정도가 단계가 높을수록 커집니다.",
      "refs": [
        "a1",
        "a8"
      ]
    },
    {
      "text": "MRI(자기공명영상)는 일반적으로 꼭 필요하지는 않으며, 인대·근육 같은 연부조직 손상이 의심되거나 증상이 6~8주 넘게 이어질 때 고려할 수 있습니다. 다친 직후에는 붓기 때문에 검사가 어려워 약 5일 뒤에 인대 손상 정도(파열 부위의 간격)를 확인하기도 합니다.",
      "refs": [
        "a1",
        "a6"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "미국정형외과학회(AAOS)는 경미한 염좌는 약 2주, 더 심한 손상은 6~12주 정도의 회복 기간을 제시합니다. 영국 국민보건서비스(NHS)는 대부분의 염좌가 약 2주 후 나아지지만 중증은 수개월이 걸릴 수 있다고 설명합니다.",
      "refs": [
        "a1",
        "a2"
      ]
    },
    {
      "text": "통증이 4~6주를 넘어 계속되면 만성 염좌를 의심할 수 있습니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "충분히 회복되기 전에 활동을 다시 시작하거나 재활이 불완전하면 다시 다치는 일이 잦아지고 만성 불안정성으로 이어질 수 있습니다.",
      "refs": [
        "a1",
        "a8"
      ]
    },
    {
      "text": "갓 생긴 바깥쪽(외측) 염좌 중 일부가 만성 불안정성으로 진행하며, 그 비율은 자료마다 다릅니다. 서울대병원은 10~40%, 질병관리청은 약 30%입니다.",
      "refs": [
        "a7",
        "a6"
      ]
    },
    {
      "text": "불안정한 상태가 계속되면 만성 통증, 연골 손상, 장기적으로는 발목 관절염으로 이어질 수 있습니다.",
      "refs": [
        "a1",
        "a6",
        "a7"
      ]
    }
  ],
  redFlags: [
    {
      "text": "체중을 싣지 못하거나 몇 걸음도 걷기 어려우면 골절 등 심한 손상일 수 있으므로 진료를 받아야 합니다.",
      "refs": [
        "a2",
        "a1",
        "a5"
      ]
    },
    {
      "text": "복사뼈나 발의 뼈 부위를 눌렀을 때 뚜렷한 압통이 있으면 골절 여부를 확인하기 위해 X선 촬영을 고려합니다.",
      "refs": [
        "a5",
        "a6"
      ]
    },
    {
      "text": "다칠 때 뚝 소리가 났거나, 모양이 변했거나, 정렬이 틀어져 보이는 경우, 또는 저리거나 감각이 둔하고 피부색이 푸르거나 회색이거나 차가운 경우에는 바로 응급 진료를 받는 것이 좋습니다.",
      "refs": [
        "a2"
      ]
    },
    {
      "text": "붓기나 멍이 심하고 계속 커지거나, 통증이 심해지거나, 스스로 관리해도 나아지지 않거나, 열이 나는 경우에도 의료진과 상담하는 것이 좋습니다.",
      "refs": [
        "a2"
      ]
    },
    {
      "text": "몇 주가 지나도 붓기나 통증이 계속되거나 발목이 반복해서 꺾이면 진료를 받아야 합니다.",
      "refs": [
        "a1",
        "a7"
      ]
    }
  ],
  treatments: [
    {
      "name": "초기 관리(보호·휴식·냉찜질·압박·거상)",
      "purpose": "다친 직후 통증과 붓기를 줄이고 추가 손상을 막기 위한 기본 처치입니다.",
      "evidence": "출처마다 용어가 다릅니다. AAOS는 RICE, NHS와 MSD 매뉴얼(머크 매뉴얼)은 보호(Protection)를 더한 PRICE, 질병관리청은 적절한 체중 부하를 포함한 POLICE를 제시합니다. 2019년 진료지침 평가 논문에서는 7개 진료지침 모두 냉찜질과 점진적 체중 부하를 권했지만, 72개 권고 중 31개는 근거를 밝히지 않았고 전반적인 질이 낮다고 평가했습니다. 따라서 어느 방식이 더 낫다고 단정하기 어렵습니다.",
      "refs": [
        "a1",
        "a2",
        "a3",
        "a6",
        "a8"
      ]
    },
    {
      "name": "보조기·테이핑·단기 고정",
      "purpose": "인대가 회복되는 동안 발목을 받쳐 다시 다치는 일을 줄이는 방법입니다.",
      "evidence": "진료지침 7개를 검토한 2022년 체계적 문헌고찰은 고정 자체에는 논란이 있고, 3도 염좌의 석고 고정은 약 10일이며 최대 4주를 넘기지 않아야 한다고 정리했습니다. 또 4~6주의 기능적 지지(보조기)가 고정이나 탄력붕대보다 선호되고, 보조기가 키네시오테이프보다 권장된다고 했습니다. 질병관리청은 완전 파열 시 약 10일 고정을, AAOS는 3도에서 10~14일 정도의 석고·보조기 사용을 제시합니다. 다만 2019년 평가 논문은 진료지침마다 근거 수준이 일관되지 않다고 지적했습니다.",
      "refs": [
        "a4",
        "a6",
        "a1",
        "a3"
      ]
    },
    {
      "name": "재활 운동(근력·균형·고유수용감각)",
      "purpose": "발목 주변 근력과 균형 감각을 되찾아 재발과 만성 불안정성을 줄이려는 운동입니다.",
      "evidence": "관절 가동범위, 근력, 균형 훈련으로 이어지는 단계적 재활을 하며, 재활이 불완전한 것이 만성 불안정성의 가장 흔한 원인입니다. 2022년 종설은 운동과 균형 훈련이 재발 위험 감소 및 운동 복귀와 관련이 있다고 했으나, 전문가의 감독이 꼭 필요한지는 불분명하다고 했습니다.",
      "refs": [
        "a1",
        "a4",
        "a3"
      ]
    },
    {
      "name": "약물치료(소염진통제 등)",
      "purpose": "갓 다친 급성기의 통증과 붓기를 조절하기 위해 사용합니다.",
      "evidence": "AAOS는 경증에서 이부프로펜·나프록센 같은 소염진통제를, 소염진통제를 쓸 수 없으면 아세트아미노펜을 제시합니다. NHS는 아세트아미노펜과 이부프로펜을, MSD 매뉴얼은 경증에서 아세트아미노펜을 제시합니다. 2022년 종설은 급성기에 짧게 쓰는 것은 비교적 안전하다고 보았고 장기 사용은 권하지 않았습니다. 2019년 평가 논문에서는 7개 중 4개 진료지침만 소염진통제를 권했고 출처 내 표기도 일치하지 않아, 일관된 합의가 있다고 보기는 어렵습니다.",
      "refs": [
        "a1",
        "a2",
        "a8",
        "a4",
        "a3"
      ]
    }
  ],
  surgery: [
    {
      "text": "수술은 드물며, 수개월간 재활을 해도 증상과 불안정성이 계속되거나 연골 손상, 힘줄 파열 같은 동반 손상이 있을 때 고려합니다.",
      "refs": [
        "a1"
      ]
    },
    {
      "text": "만성 발목 불안정성에서는 최소 3개월 이상 수술하지 않는 치료(물리치료, 근력·고유수용감각 훈련, 테이핑·보조기 등)를 먼저 하고, 호전이 없으면 바깥쪽 인대 보강 수술을 고려합니다. 이 수술의 성공률은 80% 이상입니다.",
      "refs": [
        "a7"
      ]
    },
    {
      "text": "약 1년 지켜본 뒤에도 계속 접질리고 통증과 기능 저하가 있거나, 인대가 붙지 않고 늘어난 경우, 연골 손상이 확인된 경우에 수술을 고려합니다. 젊은 운동선수는 만성 불안정성 가능성이 높다고 판단될 때 수술을 고려합니다.",
      "refs": [
        "a6"
      ]
    },
    {
      "text": "수술이 필요한지에 대해서는 의견이 일치하지 않습니다. MSD 매뉴얼은 대부분의 전문가가 갓 파열된 인대의 수술적 재건이 수술하지 않는 치료보다 낫지 않다고 본다고 설명합니다. 2022년 종설은 급성기보다 만성 손상이나 인대 파열에서 수술을 권하며, 전반적인 권고 등급은 매우 낮고 수술하지 않는 치료가 기준이라고 정리했습니다.",
      "refs": [
        "a8",
        "a4"
      ]
    }
  ],
  selfCare: [
    {
      "text": "초기 2~3일은 보호와 휴식, 냉찜질(한 번에 최대 20분, 2~3시간마다), 압박, 거상(다친 부위를 심장보다 높이 올림)을 하고, 처음 며칠은 온찜질, 음주, 마사지를 피합니다.",
      "refs": [
        "a2",
        "a6"
      ]
    },
    {
      "text": "통증이 심하지 않은 범위에서 발목을 계속 움직여 굳지 않게 하고, 달리기 같은 격한 운동은 최대 8주까지 피합니다.",
      "refs": [
        "a2"
      ]
    },
    {
      "text": "회복이 더디면 재활이나 물리치료 평가를 받는 것이 도움이 될 수 있습니다.",
      "refs": [
        "a2",
        "a1"
      ]
    },
    {
      "text": "재발 예방을 위해서는 준비운동, 발목 근력과 균형 유지, 울퉁불퉁한 길 주의, 지지력 있는 신발 착용이 필요합니다. 파열 후 약 6개월간은 운동할 때 보조기나 테이핑으로 발목을 보호하는 것이 좋습니다.",
      "refs": [
        "a1",
        "a6"
      ]
    }
  ],
  references: [
    {
      "key": "a1",
      "title": "Sprained Ankle",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/en/diseases--conditions/sprained-ankle/",
      "language": "en"
    },
    {
      "key": "a2",
      "title": "Sprains and strains",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/sprains-and-strains/",
      "language": "en"
    },
    {
      "key": "a3",
      "title": "What is the quality of clinical practice guidelines for the treatment of acute lateral ankle ligament sprains in adults? A systematic review",
      "publisher": "BMC Musculoskeletal Disorders (PMC)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6717337",
      "language": "en",
      "year": 2019
    },
    {
      "key": "a4",
      "title": "Management and treatment of ankle sprain according to clinical practice guidelines: A PRISMA systematic review",
      "publisher": "Medicine (Baltimore) / PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9592509",
      "year": 2022,
      "language": "en"
    },
    {
      "key": "a5",
      "title": "Ottawa Rules Simplify the Management of Ankle Injuries",
      "publisher": "American Family Physician (AAFP)",
      "url": "https://www.aafp.org/pubs/afp/issues/2003/0815/p745a.html",
      "language": "en"
    },
    {
      "key": "a6",
      "title": "발목 염좌(외측 발목 염좌)",
      "publisher": "질병관리청 국가건강정보포털",
      "url": "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6312",
      "language": "ko"
    },
    {
      "key": "a7",
      "title": "만성 발목 불안정성",
      "publisher": "서울대학교병원 의학정보",
      "url": "https://www.snuh.org/health/nMedInfo/nView.do?medid=AA001474",
      "language": "ko"
    },
    {
      "key": "a8",
      "title": "발목 염좌",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/home/부상-및-중독/염좌-및-다른-연조직-손상/발목-염좌",
      "language": "ko"
    }
  ],
};
