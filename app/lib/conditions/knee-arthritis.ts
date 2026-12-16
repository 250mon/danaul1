import type { Condition } from "../conditions";

// Clinic-specific text (answer, symptoms, clinicTreatments) comes only from the
// clinic's own statements: app/joint/page.tsx (knee section). 히알루론산·폴리뉴클레오티드 주사는 2026-12-16 요청자가 알려 준 내용이며 아직 관절 클리닉 페이지에는 없습니다 - 원장님 확인 후 그쪽에도 반영하세요.
// An empty answer/symptoms/clinicTreatments means the clinic has not stated it,
// so the page shows the cited overview/symptoms and hides the clinic section.
// General medical sections come from sources that were opened and checked (see
// `references`); wording is draft until the physician reviews it.
export const kneeArthritis: Condition = {
  slug: "knee-arthritis",
  name: "무릎 퇴행성 관절염",
  nameEn: "Knee Osteoarthritis",
  clinic: { path: "/joint", name: "관절 클리닉", anchor: "knee" },
  published: true,
  modified: "2026-12-16",
  description:
    "무릎 퇴행성 관절염의 원인, 진단, 경과와 히알루론산·폴리뉴클레오티드 주사를 포함한 치료의 근거를 정리했습니다.",
  answer:
    "무릎 퇴행성 관절염은 노화, 과체중, 무리한 사용 등으로 무릎 관절을 보호하는 연골이 닳아 없어지면서 뼈와 뼈가 부딪혀 염증과 통증을 유발하는 질환입니다. 광진구 다나을신경외과의원은 수술에 앞서 보존적 치료를 먼저 시행합니다.",
  symptoms: [
    "계단을 오르내릴 때 무릎이 시큰거리고 아프다.",
    "오래 걷고 나면 무릎이 붓거나 물이 찬다.",
    "앉았다 일어날 때 무릎에서 소리가 나거나 통증이 있다.",
    "날씨가 흐리면 무릎이 더 쑤신다."
  ],
  clinicTreatments: [
    {
      "name": "히알루론산 주사"
    },
    {
      "name": "폴리뉴클레오티드(PN) 주사"
    },
    {
      "name": "체외충격파"
    }
  ],
  headings: {
    "clinic": "다나을신경외과의 주사·비수술 치료",
    "treatments": "치료의 종류와 근거 (주사 치료 중심)"
  },
  // ---- researched sections (merge.py overwrites from here) ----
  causes: [
    {
      "text": "나이가 들면서 연골의 회복 능력이 떨어지고 관절이 손상되기 쉬워지지만, 골관절염이 노화의 불가피한 부분은 아닙니다.",
      "refs": [
        "k11",
        "k12"
      ]
    },
    {
      "text": "체중이 늘수록 무릎에 가해지는 부담이 커지며, 비만은 특히 무릎 골관절염에서, 그리고 여성에서 중요한 요인입니다.",
      "refs": [
        "k11",
        "k13"
      ]
    },
    {
      "text": "골절, 반월상연골 파열, 인대 손상 같은 무릎 부상 뒤에 외상 후 관절염이 생길 수 있습니다.",
      "refs": [
        "k12",
        "k13"
      ]
    },
    {
      "text": "무릎을 자주 구부려야 하는 직업 등 반복적인 부담, 가족력, 여성인 점도 위험 요인입니다.",
      "refs": [
        "k11",
        "k13"
      ]
    },
    {
      "text": "통풍이나 류마티스 관절염 같은 다른 관절 질환이 있으면 위험이 높아질 수 있습니다.",
      "refs": [
        "k13"
      ]
    }
  ],
  diagnosis: [
    {
      "text": "증상 확인과 신체 진찰이 기본이며, 붓기, 열감, 압통(눌렀을 때의 통증), 관절 가동범위, 불안정성, 걸음걸이 등을 살핍니다.",
      "refs": [
        "k12",
        "k13"
      ]
    },
    {
      "text": "X선으로 관절 간격 좁아짐, 뼈 변화, 뼈 돌기를 확인할 수 있습니다.",
      "refs": [
        "k12",
        "k11"
      ]
    },
    {
      "text": "X선은 초기 연골 변화를 잘 보여주지 못하고 영상 소견과 증상이 일치하지 않을 수 있습니다.",
      "refs": [
        "k11"
      ]
    },
    {
      "text": "MRI나 CT는 필요한 경우에만 보조적으로 사용되며, 골관절염을 확진하는 혈액 검사는 없고 다른 질환을 구별하는 데 참고합니다.",
      "refs": [
        "k11",
        "k12"
      ]
    },
    {
      "text": "관절이 부었을 때는 관절액을 채취해 감염이나 통풍과 구별하기도 합니다.",
      "refs": [
        "k11"
      ]
    }
  ],
  naturalCourse: [
    {
      "text": "수년간 비교적 안정적이거나 천천히 진행하는 경우가 가장 흔하고, 드물게 빠르게 진행하기도 합니다.",
      "refs": [
        "k11"
      ]
    },
    {
      "text": "완치 방법은 없지만 반드시 악화되는 것은 아니며 때로는 호전되기도 합니다.",
      "refs": [
        "k13"
      ]
    },
    {
      "text": "많은 사람이 어느 정도 기능 저하를 겪지만 적절한 관리로 일상생활을 유지하는 경우가 많습니다.",
      "refs": [
        "k11"
      ]
    }
  ],
  redFlags: [
    {
      "text": "관절이 붉고 뜨겁고 붓는다면 골관절염이 아니라 감염이나 통풍일 수 있어 반드시 진찰을 받아야 합니다.",
      "refs": [
        "k11"
      ]
    },
    {
      "text": "통증이 조절되지 않거나 일상 기능이 크게 떨어지면 수술을 포함한 치료 방향을 상담할 시점입니다.",
      "refs": [
        "k11"
      ]
    }
  ],
  treatments: [
    {
      "name": "히알루론산(HA) 관절강 내 주사",
      "purpose": "관절 안에 히알루론산 제제를 주입해 무릎 통증과 기능을 개선하려는 주사 치료입니다.",
      "evidence": "진료지침마다 판단이 갈립니다. 미국정형외과학회(AAOS) 2021은 일상적 사용을 권고하지 않았고(권고 강도는 '중등도'이며 2013년의 '강한 반대'보다 한 단계 완화), 임상적으로 의미 있는 이점을 얻는 환자 비율이 낮다고 분석하면서도 다른 치료에 반응하지 않은 일부 환자에게는 선택지가 될 수 있다고 보았습니다. 미국류마티스학회(ACR)/관절염재단 2019는 편향 위험이 낮은 연구에서 대조군과 차이가 없었다는 이유로 무릎에서 조건부로 권고하지 않았고, 영국 국립보건임상연구원(NICE)도 권고하지 않았습니다. 반면 국제골관절염학회(OARSI) 2019는 조건부 권고, 유럽골다공증·골관절염·근골격계질환 임상경제학회(ESCEO) 2019는 핵심 치료와 1단계 치료 후에도 증상이 지속되는 환자에게 약한 권고를 했습니다. 한국보건의료연구원(NECA) 2024 재평가는 체계적 문헌고찰 30편을 바탕으로 위약 대비 3개월 이상 최장 12개월까지 통증·기능 개선이 보고되었다고 평가했으나, 12개월 이후에는 차이가 없었고 연골 보존 효과도 확인되지 않았으며, 포함된 문헌의 전반적 근거 수준은 대부분 '낮음' 또는 '매우 낮음'이었습니다. 이는 효과 크기가 작고 연구의 질이 낮아 결과를 해석하기 어렵다는 뜻이며, 효과가 있다거나 없다고 단정하기 어렵습니다. 위약과 비교한 무작위 임상시험 54편(7,545명)을 분석한 메타분석에서는 효과 크기가 4주에 0.31, 8주에 최고 0.46이었고 24주에도 0.21의 잔여 효과가 있었으며, 이 경향은 질이 높은 임상시험만 따로 분석해도 같았습니다. 스테로이드 주사와 비교한 시험 7편(606명)에서는 2주에는 스테로이드가 더 나았고 4주에는 비슷했으며 8주부터 26주까지는 히알루론산이 더 나은 통증 감소를 보였습니다. 먹는 소염진통제와 비교한 임상시험 5편(712명)에서는 12주까지 차이가 없었고 소화기계 이상반응은 먹는 약 쪽에서 더 흔했습니다. 한 종설은 이런 자료를 근거로 히알루론산 주사를 중등도의 증상 개선 효과가 있는 치료 선택지로 고려해야 한다고 제시했지만, 위의 여러 지침처럼 반대 입장도 있습니다. 일부 환자에서 통증을 줄일 수 있으나 진행을 늦추지는 못합니다.",
      "refs": [
        "k1",
        "k2",
        "k4",
        "k5",
        "k11",
        "k14",
        "k15",
        "k16",
        "k17"
      ]
    },
    {
      "name": "폴리뉴클레오티드(PN/PDRN) 관절 주사",
      "purpose": "연어 등에서 유래한 폴리뉴클레오티드(PN) 또는 폴리데옥시리보뉴클레오티드(PDRN) 제제를 관절강 내에 주입하는 치료입니다.",
      "evidence": "근거는 소규모 임상시험 위주이며 근거가 제한적입니다. 2019년 메타분석은 무작위 임상시험 5편(290명, PDRN 대 HA)을 합쳤고, 1~2개월 시점 통증은 PDRN 쪽이 낮았으나 4개월에는 차이가 없었고 기능과 이상반응도 차이가 없었으며, 편향 위험이 높은 연구가 3편이었습니다. 2025년 체계적 문헌고찰은 12편(무작위 7편)을 포함해 5편을 합산했고 2~4개월 통증 차이를 보고했지만, 저자들이 임상적 의미가 불확실하다고 밝혔고 무작위 임상시험 중 2편이 높은 편향 위험, 출판 편향 가능성, 제조사가 후원한 연구가 많다는 한계가 있었습니다. 한국 다기관 무작위 이중맹검 임상시험(60명, 16주)에서는 PN과 고분자 HA 사이에 통증 감소의 유의한 차이가 없었습니다. 2014년 이탈리아 이중맹검 임상시험(72명, 26주)에서도 폴리뉴클레오티드 주사는 히알루론산 주사와 비슷한 증상 개선을 보였고, 증상 점수는 2주 시점부터 유의하게 호전되었습니다. 1,000여 명 규모의 한국 후향 관찰연구는 대조군이 없어 효과를 판단하기 어렵습니다. 한 종설은 PDRN의 독립적 기여가 아직 불확실하며 장기 안전성과 구조적 효과는 확인되지 않았다고 정리했습니다. 한국 제도와 관련해 NECA 보고서는 과거 신의료기술평가에서 안전성과 유효성이 있는 기술로 평가되었고 선별급여(본인부담률 80%)로 분류되었다고 기술하고 있으나, 이 문서의 2024년 재평가 대상은 PN이 아니라 스테로이드와 HA였습니다. 현재 급여 상태는 변동될 수 있어 확인이 필요합니다.",
      "refs": [
        "k6",
        "k7",
        "k8",
        "k9",
        "k10",
        "k2",
        "k18"
      ]
    },
    {
      "name": "스테로이드(코르티코스테로이드) 관절 주사",
      "purpose": "관절 내 염증과 통증을 단기간 줄이기 위해 스테로이드를 관절강에 주입하는 치료입니다.",
      "evidence": "효과는 단기에 한정됩니다. NECA 재평가(체계적 문헌고찰 20편)에서는 위약 대비 주사 후 4~6주에 통증이 유의하게 낮았고 12개월 이후에는 차이가 없었습니다. AAOS 2021은 단기 완화 가능성을 중등도로 제시했고 ACR/관절염재단과 OARSI도 사용을 권고했습니다. 반복 주사의 위험에 대해서는 논란이 있습니다. 24개월 후 연골 두께 감소를 보고한 연구가 1편 있으나 NECA는 근거가 불충분하다고 평가했고, 장기·반복 사용의 부작용은 문헌으로 확인하기 어렵다고 밝혔습니다. 반복 주사는 관절 손상을 악화시킬 수 있어 연 3~4회 이내로 제한하자는 제안이 있습니다.",
      "refs": [
        "k1",
        "k2",
        "k12"
      ]
    },
    {
      "name": "운동·체중 관리",
      "purpose": "근력과 관절 기능을 유지하고 관절에 가해지는 부담을 줄이기 위한 기본 치료입니다.",
      "evidence": "AAOS 2021은 지도를 받는 운동 또는 스스로 하는 운동, 수중 운동을 운동하지 않는 것보다 권고했고(강한 권고), 과체중·비만 환자의 지속적인 체중 감량도 권고했습니다(중등도). OARSI 2019와 ESCEO도 교육·운동·체중 감량을 핵심 치료로 둡니다. 운동은 통증과 기능을 약간 개선하며 효과가 최대 1년 지속될 수 있고, 체중 약 5% 감량에서 통증 개선이 뚜렷합니다.",
      "refs": [
        "k1",
        "k2",
        "k3",
        "k5"
      ]
    },
    {
      "name": "약물치료(소염진통제 등)",
      "purpose": "통증과 염증을 줄이기 위해 먹는 약이나 바르는 약을 사용하는 치료입니다.",
      "evidence": "AAOS 2021은 바르는 소염진통제(NSAID)와 먹는 소염진통제를 모두 강하게 권고하되 금기가 없을 때로 한정했습니다. OARSI 2019 초록은 바르는 소염진통제를 강하게 권고했고, 위장관·심혈관 질환이 있거나 몸이 허약한 경우 먹는 소염진통제에 제한을 두었습니다. 먹는 소염진통제는 가능한 한 짧게 쓰고 위장 출혈과 신장 기능에 주의해야 하며, 아세트아미노펜은 효과가 소염진통제보다 약합니다. 글루코사민·콘드로이틴의 근거는 불분명합니다.",
      "refs": [
        "k1",
        "k5",
        "k11"
      ]
    },
    {
      "name": "체외충격파 치료",
      "purpose": "체외에서 충격파를 가해 통증과 기능을 개선하려는 비수술적 치료입니다.",
      "evidence": "AAOS 2021은 통증과 기능 개선에 사용할 수 있다고 하되 권고 강도는 '제한적' 수준으로 낮췄습니다. 위약 시술과 비교한 고품질 연구 3편의 통증 메타분석은 시술군에 유리했고, 기능 개선은 4~12주에는 있었으나 1년 시점에는 확인되지 않았습니다.",
      "refs": [
        "k1"
      ]
    }
  ],
  surgery: [
    {
      "text": "비수술 치료로 조절되지 않는 통증과 기능 장애가 있고 관절 손상이 심할 때 인공관절 치환술을 고려하며, 대체로 효과가 좋습니다.",
      "refs": [
        "k11",
        "k12",
        "k13"
      ]
    },
    {
      "text": "한쪽 부위만 손상된 경우 부분 치환술이 선택지가 될 수 있고, 전체를 바꾸는 전치환술도 있습니다.",
      "refs": [
        "k12"
      ]
    },
    {
      "text": "인공관절은 영구적이지 않아 젊은 환자는 수술 시기를 가능한 한 늦추는 것이 좋습니다.",
      "refs": [
        "k11"
      ]
    },
    {
      "text": "절골술은 보통 한쪽에 생긴 초기 관절염에서, 연골 이식은 주로 손상 범위가 작은 젊은 환자에서 고려합니다.",
      "refs": [
        "k12"
      ]
    },
    {
      "text": "관절경 수술은 관절염 자체에는 거의 쓰이지 않고 효과가 분명하지 않으며, 동반된 반월상연골 파열 치료에 쓰일 수 있습니다.",
      "refs": [
        "k12",
        "k11"
      ]
    }
  ],
  selfCare: [
    {
      "text": "수영, 자전거, 걷기 같은 저충격 운동과 스트레칭, 근력 강화 운동을 꾸준히 하는 것이 좋습니다.",
      "refs": [
        "k11",
        "k12",
        "k1"
      ]
    },
    {
      "text": "체중이 많다면 감량이 무릎 부담을 줄이는 데 도움이 됩니다.",
      "refs": [
        "k11",
        "k12",
        "k1"
      ]
    },
    {
      "text": "지지력 있는 신발, 지팡이나 보조기, 온찜질이나 냉찜질을 활용할 수 있고 가능하면 계단 오르기를 줄입니다.",
      "refs": [
        "k11",
        "k12"
      ]
    },
    {
      "text": "영양제나 보충제를 시작하기 전에는 의료진과 상의하세요.",
      "refs": [
        "k12"
      ]
    }
  ],
  references: [
    {
      "key": "k1",
      "title": "Management of Osteoarthritis of the Knee (Non-Arthroplasty) Evidence-Based Clinical Practice Guideline, 3rd Edition",
      "publisher": "American Academy of Orthopaedic Surgeons (AAOS)",
      "url": "https://www.aaos.org/globalassets/quality-and-practice-resources/osteoarthritis-of-the-knee/oak3cpg.pdf",
      "language": "en",
      "year": 2021
    },
    {
      "key": "k2",
      "title": "무릎 골관절염에서 관절강내 약물주사 (의료기술재평가보고서)",
      "publisher": "한국보건의료연구원(NECA)",
      "url": "https://neca.scholarworks.kr/bitstream/2023.sw.neca/278/1/NR23-001-34.pdf",
      "language": "ko",
      "year": 2024
    },
    {
      "key": "k3",
      "title": "Osteoarthritis Management: Updated Guidelines from the American College of Rheumatology and Arthritis Foundation",
      "publisher": "American Family Physician",
      "url": "https://www.aafp.org/pubs/afp/issues/2021/0115/p120.html",
      "language": "en",
      "year": 2021
    },
    {
      "key": "k4",
      "title": "Guideline comparison table for intra-articular hyaluronic acid in knee osteoarthritis",
      "publisher": "PubMed Central (PMC8414628)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8414628",
      "language": "en",
      "year": 2021
    },
    {
      "key": "k5",
      "title": "OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis (abstract)",
      "publisher": "Osteoarthritis Research Society International / University of Warwick repository",
      "url": "https://wrap.warwick.ac.uk/125416/",
      "language": "en",
      "year": 2019
    },
    {
      "key": "k6",
      "title": "The efficacy and safety of polydeoxyribonucleotide for the treatment of knee osteoarthritis: Systematic review and meta-analysis of randomized controlled trials",
      "publisher": "Medicine (Baltimore), PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6775356/",
      "language": "en",
      "year": 2019
    },
    {
      "key": "k7",
      "title": "The promising potential of polynucleotide injections for knee osteoarthritis: A systematic review of literature and meta-analysis of randomized control trials",
      "publisher": "Journal of Experimental Orthopaedics, PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12442440/",
      "language": "en",
      "year": 2025
    },
    {
      "key": "k8",
      "title": "A randomized controlled trial for comparing efficacy and safety between intraarticular polynucleotide and hyaluronic acid for knee osteoarthritis treatment",
      "publisher": "Scientific Reports, PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10256705/",
      "language": "en",
      "year": 2023
    },
    {
      "key": "k9",
      "title": "Real-World Effectiveness and Safety of Intra-Articular Polynucleotide for Knee Osteoarthritis: Large Multicenter Observational Study with Repeated Treatment",
      "publisher": "PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12898195/",
      "language": "en",
      "year": 2026
    },
    {
      "key": "k10",
      "title": "Polydeoxyribonucleotide (PDRN) in Osteoarthritis: Immunomodulatory and Matrix-Supportive Potential, A2A Receptor-Associated Mechanisms, and Translational Challenges",
      "publisher": "Medicina, PubMed Central",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13706838",
      "language": "en",
      "year": 2026
    },
    {
      "key": "k11",
      "title": "골관절염(OA)",
      "publisher": "MSD 매뉴얼 일반인용",
      "url": "https://www.msdmanuals.com/ko/home/뼈-관절-근육-장애/관절-질환/골관절염-oa",
      "language": "ko"
    },
    {
      "key": "k12",
      "title": "Arthritis of the Knee",
      "publisher": "AAOS OrthoInfo",
      "url": "https://www.orthoinfo.org/diseases--conditions/arthritis-of-the-knee/",
      "language": "en"
    },
    {
      "key": "k13",
      "title": "Osteoarthritis",
      "publisher": "NHS",
      "url": "https://www.nhs.uk/conditions/osteoarthritis/",
      "language": "en"
    },
    {
      "key": "k14",
      "title": "Therapeutic trajectory following intra-articular hyaluronic acid injection in knee osteoarthritis - meta-analysis",
      "publisher": "Osteoarthritis and Cartilage",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21443958/",
      "year": 2011,
      "language": "en"
    },
    {
      "key": "k15",
      "title": "Therapeutic trajectory of hyaluronic acid versus corticosteroids in the treatment of knee osteoarthritis: a systematic review and meta-analysis",
      "publisher": "Arthritis & Rheumatism",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19950318/",
      "year": 2009,
      "language": "en"
    },
    {
      "key": "k16",
      "title": "Relative efficacy of hyaluronic acid in comparison with NSAIDs for knee osteoarthritis: a systematic review and meta-analysis",
      "publisher": "Seminars in Arthritis and Rheumatism",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24216297/",
      "year": 2014,
      "language": "en"
    },
    {
      "key": "k17",
      "title": "Why we should definitely include intra-articular hyaluronic acid as a therapeutic option in the management of knee osteoarthritis",
      "publisher": "Seminars in Arthritis and Rheumatism",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30072113/",
      "year": 2019,
      "language": "en"
    },
    {
      "key": "k18",
      "title": "A randomized double-blind clinical trial on the treatment of knee osteoarthritis: the efficacy of polynucleotides compared to standard hyaluronian viscosupplementation",
      "publisher": "The Knee",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24703391/",
      "year": 2014,
      "language": "en"
    }
  ],
};
