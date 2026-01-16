import React from 'react';
import { Section, Tab } from './types';
import { BookOpen, Sword, User, Shield, Scroll, PenTool, Compass, Backpack, Sparkles, Brain, Scale, GitBranch } from 'lucide-react';

export const DATA: Record<Tab, Section> = {
  [Tab.INTRO]: {
    id: Tab.INTRO,
    title: "서문 (Introduction)",
    icon: <BookOpen className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "모험가여, 환영합니다",
        body: "이 그리무어는 '패스파인더(Pathfinder) 2판', 그중에서도 최신 리마스터(Remaster) 규칙을 여행하는 초심자를 위한 안내서입니다.\n\n골라리온(Golarion)의 세계에서 당신은 전설적인 영웅이 되어 고대의 던전을 탐험하고, 끔찍한 괴물과 맞서 싸우며, 세상의 운명을 결정짓게 됩니다. 복잡해 보이는 규칙서 뒤에는 무한한 자유도와 전략적인 깊이가 숨겨져 있습니다."
      },
      {
        type: 'text',
        heading: "패스파인더 2판의 특징",
        body: "이 게임은 '3 행동(3-Action)' 시스템을 통해 역동적인 전투를 제공하며, 수많은 '재주(Feat)'를 조합하여 세상에 단 하나뿐인 나만의 캐릭터를 만들 수 있습니다.\n\n리마스터 프로젝트(Project Remaster)를 통해 규칙은 더욱 직관적으로 다듬어졌으며, 성향(Alignment) 시스템이 사라지고 신성(Holy)/불경(Unholy) 시스템이 도입되는 등 많은 변화가 있었습니다."
      },
      {
        type: 'text',
        heading: "운명을 결정하는 주사위",
        body: "게임의 모든 불확실한 결과는 20면체 주사위(d20)로 결정됩니다. d20을 굴려 나온 값에 캐릭터의 능력치와 숙련도를 더해 목표치(DC)와 비교합니다."
      },
      {
        type: 'table',
        tableData: {
          headers: ["결과", "규칙"],
          rows: [
            ["대성공 (Critical Success)", "목표치보다 10 이상 높거나, 자연 20이 나왔을 때 (일부 예외 있음)"],
            ["성공 (Success)", "목표치 이상일 때"],
            ["실패 (Failure)", "목표치 미만일 때"],
            ["대실패 (Critical Failure)", "목표치보다 10 이상 낮거나, 자연 1이 나왔을 때"],
          ]
        }
      },
      {
        type: 'text',
        heading: "숙련도 (Proficiency)",
        body: "당신의 영웅이 얼마나 그 일에 능숙한지를 나타냅니다. 레벨이 오를수록 당신은 더욱 강해집니다."
      },
      {
        type: 'table',
        tableData: {
          headers: ["등급", "기호", "숙련도 보너스"],
          rows: [
            ["비숙련 (Untrained)", "U", "+0"],
            ["숙련 (Trained)", "T", "2 + 레벨"],
            ["전문 (Expert)", "E", "4 + 레벨"],
            ["달인 (Master)", "M", "6 + 레벨"],
            ["전설 (Legendary)", "L", "8 + 레벨"],
          ]
        }
      },
    ]
  },
  [Tab.DIFF_5E]: {
    id: Tab.DIFF_5E,
    title: "5판과의 차이 (Vs. 5e)",
    icon: <Scale className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "가장 큰 변화: 3 행동 시스템",
        body: "D&D 5e는 '이동 + 행동 + 보너스 행동'으로 나뉘지만, 패스파인더 2판은 '3 행동'을 자유롭게 씁니다. 이동-이동-공격도 가능하고, 제자리에서 3번 공격할 수도 있습니다. 주문은 보통 2 행동을 소모합니다."
      },
      {
        type: 'feature-block',
        features: [
          {
            name: "치명타 (Crits)",
            description: "자연 20뿐만 아니라, 목표치(DC)보다 10 이상 높으면 무조건 치명타(대성공)입니다. 반대로 10 이상 낮으면 대실패입니다. +1의 작은 보너스가 치명타 확률도 높여주므로 전술적으로 매우 중요합니다.",
            tags: ["DC ±10 규칙", "전술적 깊이"]
          },
          {
            name: "기회 공격 (Opportunity Attacks)",
            description: "D&D와 달리, PF2e에서는 모든 캐릭터가 기회 공격을 하지 못합니다. 전사(Fighter) 같은 특정 직업만 가능합니다. 덕분에 전투 중 이동이 훨씬 자유롭습니다.",
            tags: ["이동의 자유", "반응행동"]
          },
          {
            name: "다중 공격 (Multiple Attacks)",
            description: "누구나 한 턴에 3번 공격할 수 있지만, 할 때마다 명중률이 떨어집니다(0 / -5 / -10). D&D의 '추가 공격(Extra Attack)'과는 다른 개념입니다.",
            tags: ["MAP", "패널티 관리"]
          }
        ]
      },
      {
        type: 'text',
        heading: "캐릭터 육성과 숙련도",
        body: "레벨이 오르면 모든 숙련된 수치에 레벨이 더해집니다. 따라서 고레벨 캐릭터는 저레벨 몬스터에게 거의 맞지 않고, 치명타를 쉽게 띄웁니다. 또한 '아키타입(Archetype)'이나 수많은 '재주(Feat)'를 통해 5e보다 훨씬 세밀한 커스터마이징이 가능합니다."
      },
      {
        type: 'table',
        tableData: {
          headers: ["구분", "D&D 5e", "Pathfinder 2e"],
          rows: [
            ["행동", "이동/행동/보너스", "3 행동 (3 Actions)"],
            ["숙련도", "+2 ~ +6 (Total)", "레벨 + 등급 (2/4/6/8)"],
            ["치명타", "자연 20", "DC + 10 & 자연 20"],
            ["마법 준비", "리스트 준비 -> 슬롯 자유", "슬롯마다 주문 지정 (Vancian)"],
            ["멀티클래스", "레벨 희생하여 다른 직업", "본래 직업 유지 + 아키타입 재주"],
            ["체력 회복", "짧은 휴식(Hit Dice)", "의학 기술(Treat Wounds) & 마법"],
          ]
        }
      }
    ]
  },
  [Tab.CREATION]: {
    id: Tab.CREATION,
    title: "캐릭터 제작 (Creation)",
    icon: <PenTool className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "영웅 만들기 (ABC)",
        body: "캐릭터를 만들 때는 A, B, C의 순서를 기억하세요. 이 과정에서 능력치 부스트(Boost)를 얻어 캐릭터의 능력치를 결정합니다."
      },
      {
        type: 'list',
        items: [
          "A - Ancestry (종족): 부모로부터 물려받은 유전적 특징과 문화입니다. (HP, 속도, 크기 등)",
          "B - Background (배경): 모험을 떠나기 전 당신이 했던 일입니다. (능력치 부스트 2개, 기술 훈련 등)",
          "C - Class (직업): 모험가로서 당신의 역할과 전투 방식입니다. (주요 능력치 부스트, 직업 특징 등)",
          "D - Don't forget 4 Boosts: 마지막으로 원하는 능력치 4개에 부스트를 더합니다."
        ]
      },
      {
        type: 'feature-block',
        features: [
          { name: "근력 (Strength)", description: "근접 공격, 피해량, 들 수 있는 무게(Bulk), 운동 기술." },
          { name: "민첩 (Dexterity)", description: "원거리 공격, 방어도(AC), 반사 내성, 은신 및 곡예." },
          { name: "건강 (Constitution)", description: "생명력(HP), 인내 내성. 질병과 독 저항." },
          { name: "지능 (Intelligence)", description: "언어, 추가 기술, 비전 마법, 지식 판정." },
          { name: "지혜 (Wisdom)", description: "의지 내성, 지각(Perception), 신성/원시 마법, 의학 및 생존." },
          { name: "매력 (Charisma)", description: "설득력, 임의 마법, 소서러/바드 주문, 사회적 상호작용." }
        ]
      }
    ]
  },
  [Tab.ANCESTRY]: {
    id: Tab.ANCESTRY,
    title: "종족 (Ancestries)",
    icon: <User className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "Player Core 1 종족",
        body: "가장 기본적이고 널리 알려진 종족들입니다."
      },
      {
        type: 'feature-block',
        features: [
          { 
            name: "인간 (Human)", 
            description: "적응력 최강. 추가 재주 1개.", 
            tags: ["PC1", "HP 8", "자유 부스트 2"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '인간은 골라리온에서 가장 흔하고 야망 넘치는 종족입니다. 수명은 짧지만, 그만큼 열정적으로 세상을 변화시키려 합니다.' },
              { type: 'list', items: ['HP: 8', '크기: 중형(Medium)', '속도: 25ft', '능력치 부스트: 자유 2개'] },
              { type: 'text', heading: '유산 (Heritage) 예시', body: '다재다능한 인간(Versatile Heritage): 1레벨에 추가 일반 재주(General Feat)를 하나 더 받습니다.\n겨울의 아이(Wintertouched): 추위에 대한 저항을 가집니다.' }
            ]
          },
          { 
            name: "드워프 (Dwarf)", 
            description: "단단하고 완고함. 암흑시야.", 
            tags: ["PC1", "HP 10", "건강/지혜"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '드워프는 바위처럼 단단하고 전통을 중시합니다. 지하 왕국에서 살거나 지상으로 나와 대장장이, 용병으로 활약합니다.' },
              { type: 'list', items: ['HP: 10', '크기: 중형', '속도: 20ft (짐을 많이 들어도 느려지지 않음)', '능력치: 건강, 지혜, 자유 / 매력 페널티', '암흑시야 (Darkvision): 어둠 속에서도 흑백으로 볼 수 있습니다.'] },
              { type: 'text', heading: '종족 능력', body: '드워프는 독이나 마법에 대한 내성 굴림에 보너스를 받는 재주를 선택할 수 있습니다.' }
            ]
          },
          { name: "엘프 (Elf)", description: "빠르고 마법 친화적. 저조도 시야.", tags: ["PC1", "HP 6", "민첩/지능"], detailedContent: [{ type: 'text', heading: '개요', body: '엘프는 숲속 깊은 곳이나 마법의 도시에서 살아가는 장수 종족입니다. 다른 종족보다 빠르고 지적입니다.' }, { type: 'list', items: ['HP: 6', '속도: 30ft', '능력치: 민첩, 지능, 자유 / 건강 페널티'] }] },
          { name: "노움 (Gnome)", description: "기이하고 호기심 많음. 저조도 시야.", tags: ["PC1", "HP 8", "건강/매력"], detailedContent: [{ type: 'text', heading: '개요', body: '요정의 세계(First World)에서 온 이민자들의 후손입니다. 끊임없는 자극과 호기심이 없으면 색이 바래버리는 탈색(Bleaching) 현상을 겪습니다.' }, { type: 'list', items: ['HP: 8', '크기: 소형', '속도: 25ft', '능력치: 건강, 매력, 자유 / 근력 페널티'] }] },
          { name: "고블린 (Goblin)", description: "엉뚱하고 재빠름. 암흑시야.", tags: ["PC1", "HP 6", "민첩/매력"], detailedContent: [{ type: 'text', heading: '개요', body: '한때는 몬스터로 취급받았으나, 이제는 당당한 모험가입니다. 불과 고철을 사랑하고, 글자를 혐오하는 미신이 있습니다.' }, { type: 'list', items: ['HP: 6', '크기: 소형', '속도: 25ft', '능력치: 민첩, 매력, 자유 / 지혜 페널티'] }] },
          { name: "하플링 (Halfling)", description: "작고 운이 좋음. 겁이 없음.", tags: ["PC1", "HP 6", "민첩/지혜"], detailedContent: [{ type: 'text', heading: '개요', body: '평화와 안락함을 사랑하지만, 세상의 위협 앞에서는 놀라운 용기를 보여줍니다. 큰 종족들 사이에서 눈에 띄지 않게 살아갑니다.' }, { type: 'list', items: ['HP: 6', '크기: 소형', '속도: 25ft', '능력치: 민첩, 지혜, 자유 / 근력 페널티', '하플링의 행운: 재주를 통해 실패한 굴림을 다시 굴릴 수 있습니다.'] }] },
          { name: "레시 (Leshy)", description: "살아있는 식물. 자연의 영혼.", tags: ["PC1", "HP 8", "건강/지혜"], detailedContent: [{ type: 'text', heading: '개요', body: '자연의 정령이 식물 육체에 깃든 존재입니다. 먹을 필요가 없으며(광합성), 죽으면 정령은 자연으로 돌아갑니다.' }, { type: 'list', items: ['HP: 8', '크기: 소형', '속도: 25ft', '능력치: 건강, 지혜, 자유 / 지능 페널티', '특징: 식물 특성으로 인한 일부 면역, 태양광 영양 섭취.'] }] },
          { name: "오크 (Orc)", description: "강인하고 호전적. 죽음을 거부함.", tags: ["PC1", "HP 10", "근력"], detailedContent: [{ type: 'text', heading: '개요', body: '힘과 생존을 숭상하는 종족입니다. 거친 환경에서도 살아남으며, 죽음의 문턱에서도 다시 일어나는 강인함을 지녔습니다.' }, { type: 'list', items: ['HP: 10', '크기: 중형', '속도: 25ft', '능력치: 근력, 자유 2개', '오크의 흉포함(Orc Ferocity): HP가 0이 되어 쓰러질 상황에서, 반응행동으로 HP 1로 버틸 수 있습니다.'] }] },
        ]
      },
      {
        type: 'text',
        heading: "Player Core 2 종족",
        body: "더 독특하고 희귀한 배경을 가진 종족들입니다."
      },
      {
        type: 'feature-block',
        features: [
           { name: "캣포크 (Catfolk)", description: "고양이 수인.", tags: ["PC2", "HP 8", "민첩/매력"], detailedContent: [{ type: 'text', heading: '개요', body: '호기심 많고 사교적인 고양이 수인입니다. 타고난 균형 감각으로 낙하 피해를 줄이는 능력이 있습니다.' }] },
           { name: "홉고블린 (Hobgoblin)", description: "군사적인 종족.", tags: ["PC2", "HP 8", "건강/지능"], detailedContent: [{ type: 'text', heading: '개요', body: '고블린의 사촌이지만 훨씬 크고 규율 잡혀 있습니다. 공포를 무기처럼 사용하여 적을 압도합니다.' }] },
           { name: "콜로 (Kholo/Gnoll)", description: "하이에나 수인.", tags: ["PC2", "HP 8", "근력/지능"], detailedContent: [{ type: 'text', heading: '개요', body: '뼈를 씹어먹는 강력한 턱을 가진 하이에나 인간입니다. 무리에 대한 충성심이 강합니다.' }] },
           { name: "코볼트 (Kobold)", description: "작은 용의 후예.", tags: ["PC2", "HP 6", "민첩/매력"], detailedContent: [{ type: 'text', heading: '개요', body: '스스로를 용의 후손이라 믿는 작은 파충류 종족입니다. 겁쟁이라고 놀림받지만, 함정을 만들고 숨는 데는 천재적입니다.' }] },
           { name: "리자드포크 (Lizardfolk)", description: "파충류 수인.", tags: ["PC2", "HP 8", "근력/지혜"], detailedContent: [{ type: 'text', heading: '개요', body: '이루시(Iruxi)라고도 불립니다. 늪지나 열대우림에 살며, 감정을 드러내지 않는 냉철함을 지녔습니다. 발톱 공격과 숨 참기에 능합니다.' }] },
           { name: "래트포크 (Ratfolk)", description: "쥐 수인.", tags: ["PC2", "HP 6", "민첩/지능"], detailedContent: [{ type: 'text', heading: '개요', body: '이사오키(Ysoki)라고도 합니다. 손재주가 뛰어나고 뺨 주머니에 물건을 숨길 수 있습니다. 좁은 공간에 여러 명이 함께 있어도 잘 싸웁니다.' }] },
           { name: "텐구 (Tengu)", description: "까마귀 수인.", tags: ["PC2", "HP 6", "민첩/자유"], detailedContent: [{ type: 'text', heading: '개요', body: '새의 머리를 가진 종족입니다. 불운과 저주를 흡수한다고 믿어집니다. 검술에 뛰어난 재능을 보이기도 합니다.' }] },
        ]
      }
    ]
  },
  [Tab.CLASS]: {
    id: Tab.CLASS,
    title: "직업 (Classes)",
    icon: <Shield className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "직업 선택 가이드",
        body: "직업은 캐릭터의 핵심 전투 능력과 마법 전통을 결정합니다. Player Core 1 & 2의 모든 직업을 상세히 소개합니다."
      },
      {
        type: 'feature-block',
        features: [
          // PC1
          {
            name: "전사 (Fighter)",
            description: "무기 전문가. 최고의 명중률.",
            tags: ["PC1", "근력/민첩", "무기 숙련", "전장 통제"],
            detailedContent: [
              { type: 'text', heading: '전사 (Fighter)', body: '전사는 무기를 다루는 기술에 있어 타의 추종을 불허합니다. 다른 직업들이 숙련(Trained)으로 시작할 때, 전사는 유일하게 전문(Expert) 숙련도로 시작하여 +2 더 높은 명중률을 가집니다.' },
              { type: 'list', items: ['주요 능력치: 근력 또는 민첩', 'HP: 10 + 건강 수정치', '무기 숙련: 전문 (Expert) - 치명타 확률이 매우 높음', '방어구 숙련: 중갑까지 훈련됨'] },
              { type: 'text', heading: '핵심 능력: 기회 공격 (Reactive Strike)', body: '전사는 턴당 한 번, 반응행동(Reaction)을 사용하여 자신의 사거리 내에서 적이 이동하거나, 주문을 시전하거나, 원거리 공격을 할 때 즉시 공격할 수 있습니다. 이는 적의 행동을 크게 제약합니다.' }
            ]
          },
          {
            name: "로그 (Rogue)",
            description: "기술 전문가. 암습 딜러.",
            tags: ["PC1", "민첩/기타", "암습", "스킬 마스터"],
            detailedContent: [
              { type: 'text', heading: '로그 (Rogue)', body: '로그는 다양한 기술(Skill)로 상황을 해결하고, 전투에서는 적의 허점을 찌릅니다. 핵심 능력치를 4가지(도둑-민첩, 깡패-근력 등) 중 하나로 선택할 수 있습니다.' },
              { type: 'list', items: ['주요 능력치: 민첩 또는 다른 능력치(라켓에 따름)', 'HP: 8 + 건강 수정치', '기술 숙련: 시작 시 7개 이상의 기술 훈련됨'] },
              { type: 'text', heading: '핵심 능력: 암습 (Sneak Attack)', body: '적이 무방비(Off-guard) 상태일 때, 기교(Finesse) 무기나 원거리 무기로 공격하면 추가 피해(1d6 ~)를 입힙니다.' }
            ]
          },
          {
            name: "클레릭 (Cleric)",
            description: "신의 사자. 최고의 힐러.",
            tags: ["PC1", "지혜", "신성 마법", "최고의 힐러"],
            detailedContent: [
              { type: 'text', heading: '클레릭 (Cleric)', body: '신을 섬기며 신성 마법을 사용합니다. 갑옷을 입고 전방에 서는 전투 사제(Warproest)와, 마법에 집중하는 일반 사제(Cloistered Cleric)로 나뉩니다.' },
              { type: 'list', items: ['주요 능력치: 지혜', 'HP: 8 + 건강 수정치', '마법 전통: 신성(Divine)'] },
              { type: 'text', heading: '핵심 능력: 신성한 샘 (Divine Font)', body: '일반 주문 슬롯과는 별개로, 하루에 4번(매력 수정치에 따라 변동) 추가로 힐(Heal) 또는 해악(Harm) 주문을 시전할 수 있습니다. 이는 파티의 생존력을 책임집니다.' }
            ]
          },
          {
            name: "위저드 (Wizard)",
            description: "비전 마법의 학자.",
            tags: ["PC1", "지능", "비전 마법", "준비된 주문"],
            detailedContent: [
              { type: 'text', heading: '위저드 (Wizard)', body: '방대한 지식과 주문책을 가진 마법사입니다. 상황에 맞춰 매일 아침 주문을 준비(Prepare)합니다.' },
              { type: 'list', items: ['주요 능력치: 지능', 'HP: 6 + 건강 수정치', '마법 전통: 비전(Arcane)'] },
              { type: 'text', heading: '학파와 논문', body: '전투 마법, 환영 마법 등 전문 학파(School)를 정해 추가 주문 슬롯을 얻고, 비전 논문(Arcane Thesis)을 통해 주문을 섞거나 사역마를 강화하는 등 고유한 능력을 얻습니다.' }
            ]
          },
          {
            name: "드루이드 (Druid)",
            description: "자연의 수호자.",
            tags: ["PC1", "지혜", "원시 마법", "변신/소환"],
            detailedContent: [
              { type: 'text', heading: '드루이드 (Druid)', body: '자연의 섭리를 따르는 마법사입니다. 금속 갑옷을 입지 못하는 제약(Anathema)이 있습니다.' },
              { type: 'list', items: ['주요 능력치: 지혜', 'HP: 8 + 건강 수정치', '마법 전통: 원시(Primal) - 치유와 파괴 마법을 모두 가짐'] },
              { type: 'text', heading: '결사 (Order)', body: '동물 결사(동물 동료), 폭풍 결사(비행/번개), 야생 결사(전투 변신), 잎사귀 결사(식물/치유) 중 하나를 선택해 능력을 얻습니다.' }
            ]
          },
          {
            name: "바드 (Bard)",
            description: "전장의 예술가.",
            tags: ["PC1", "매력", "오컬트 마법", "광역 버프"],
            detailedContent: [
              { type: 'text', heading: '바드 (Bard)', body: '예술과 지식의 마법사입니다. 오컬트 마법은 정신 조작, 환영, 그리고 강력한 버프에 특화되어 있습니다.' },
              { type: 'list', items: ['주요 능력치: 매력', 'HP: 8 + 건강 수정치', '마법 전통: 오컬트(Occult)'] },
              { type: 'text', heading: '핵심 능력: 구성 캔트립 (Composition Cantrip)', body: '매 턴 1행동으로 연주를 하여 아군 전체의 공격력이나 방어력을 올려줍니다. (예: 용기의 찬가 - 명중/피해 +1)' }
            ]
          },
          {
            name: "레인저 (Ranger)",
            description: "추적자. 사냥꾼.",
            tags: ["PC1", "근력/민첩", "단일 딜링", "추적"],
            detailedContent: [
              { type: 'text', heading: '레인저 (Ranger)', body: '황야의 정찰병이자 몬스터 사냥꾼입니다. 쌍수 무기, 활, 또는 석궁에 능숙합니다.' },
              { type: 'list', items: ['주요 능력치: 근력 또는 민첩', 'HP: 10 + 건강 수정치'] },
              { type: 'text', heading: '핵심 능력: 사냥감 지정 (Hunt Prey)', body: '1행동으로 적 하나를 지정합니다. 그 적에 대해 추적 보너스를 받고, 사거리 페널티를 무시하며, 선택한 엣지(Edge)에 따라 추가 피해나 명중률 보정을 받습니다.' }
            ]
          },
          {
            name: "위치 (Witch)",
            description: "후원자와 계약한 마법사.",
            tags: ["PC1", "지능", "다양한 마법", "사역마/헥스"],
            detailedContent: [
              { type: 'text', heading: '위치 (Witch)', body: '강력한 존재(Patron)와 계약하여 사역마(Familiar)를 통해 마법을 배웁니다. 후원자에 따라 마법 전통이 결정됩니다.' },
              { type: 'list', items: ['주요 능력치: 지능', 'HP: 6 + 건강 수정치', '마법 전통: 후원자에 따라 다름 (비전, 신성, 원시, 오컬트 모두 가능)'] },
              { type: 'text', heading: '핵심 능력: 헥스 (Hex)', body: '포커스 포인트나 캔트립으로 사용하는 특수 마법입니다. 매 턴 적을 약화시키거나 아군을 보호하는 오라를 켭니다.' }
            ]
          },
          // PC2
          {
            name: "알케미스트 (Alchemist)",
            description: "연금술사.",
            tags: ["PC2", "지능", "연금술", "아이템 제작"],
            detailedContent: [
              { type: 'text', heading: '알케미스트 (Alchemist)', body: '마법 대신 과학과 연금술을 사용합니다. 폭탄으로 공격하거나, 물약(Elixir)으로 회복과 버프를 줍니다.' },
              { type: 'list', items: ['주요 능력치: 지능', 'HP: 8 + 건강 수정치', '특징: 연금술 아이템을 매일 무료로 대량 생산'] },
              { type: 'text', heading: 'PC2 변경점', body: '전투 중에 즉석에서 사용할 수 있는 무한 자원인 다재다능한 병(Versatile Vials)이 추가되어 자원 관리의 부담이 줄었습니다.' }
            ]
          },
          {
            name: "바바리안 (Barbarian)",
            description: "분노의 전사.",
            tags: ["PC2", "근력", "분노", "최강 근접딜"],
            detailedContent: [
              { type: 'text', heading: '바바리안 (Barbarian)', body: '전투의 함성과 함께 분노(Rage)하여 적을 분쇄합니다. 분노 중에는 AC가 -1 되지만 데미지가 크게 증가합니다.' },
              { type: 'list', items: ['주요 능력치: 근력', 'HP: 12 + 건강 수정치 (게임 내 최고 HP)'] },
              { type: 'text', heading: '본능 (Instinct)', body: '용(속성 피해), 거인(거대 무기), 짐승(변신), 영혼(유령 공격) 등 분노의 근원을 선택하여 독특한 능력을 얻습니다.' }
            ]
          },
          {
            name: "챔피언 (Champion)",
            description: "신성한 수호자.",
            tags: ["PC2", "근력/민첩", "신성/방어", "아군 보호"],
            detailedContent: [
              { type: 'text', heading: '챔피언 (Champion)', body: '신을 섬기는 전사입니다. 유일하게 중갑(Heavy Armor) 숙련도가 전설까지 오르며 가장 튼튼합니다.' },
              { type: 'list', items: ['주요 능력치: 근력 또는 민첩', 'HP: 10 + 건강 수정치', '특징: 신성(Holy) 또는 불경(Unholy) 축복 선택'] },
              { type: 'text', heading: '챔피언의 반응행동', body: '자신이 아닌 아군이 공격받을 때, 피해를 줄여주거나 공격자를 징벌하는 강력한 반응행동을 가집니다.' }
            ]
          },
          { name: "몽크 (Monk)", description: "무도가.", tags: ["PC2", "근력/민첩", "기동성", "액션 압축"], detailedContent: [{ type: 'text', heading: '개요', body: '맨손과 기(Ki)를 사용하는 무술가입니다. 갑옷을 입지 않아도 빠르고 튼튼합니다.' }, { type: 'text', heading: '연타 (Flurry of Blows)', body: '1개의 행동으로 2번 타격합니다. 남는 행동으로 이동하거나 방어할 수 있어 기동성이 뛰어납니다.' }] },
          { name: "소서러 (Sorcerer)", description: "혈통의 마법사.", tags: ["PC2", "매력", "모든 마법", "폭발적 화력"], detailedContent: [{ type: 'text', heading: '개요', body: '타고난 마력을 지닌 마법사입니다. 혈통에 따라 마법 리스트가 바뀝니다.' }, { type: 'text', heading: '혈통 마법', body: '용, 악마, 천사, 정령, 요정 등 다양한 혈통이 있으며, 주문을 시전할 때마다 혈통 효과(Blood Magic)가 발동해 보너스를 줍니다.' }] },
          { name: "인베스티게이터 (Investigator)", description: "지적인 탐정.", tags: ["PC2", "지능", "정밀 공격", "사전 예측"], detailedContent: [{ type: 'text', heading: '개요', body: '지능으로 싸우는 조사관입니다.' }, { type: 'text', heading: '계략 설계 (Devise a Stratagem)', body: '공격하기 전에 미리 주사위를 굴려 결과를 봅니다. 결과가 좋으면 공격하고, 나쁘면 다른 행동(버프, 아이템 사용 등)을 할 수 있습니다.' }] },
          { name: "오라클 (Oracle)", description: "저주받은 예언자.", tags: ["PC2", "매력", "신성 마법", "하이 리스크"], detailedContent: [{ type: 'text', heading: '개요', body: '신의 축복이 아닌, 신비한 저주를 통해 신성 마법을 씁니다.' }, { type: 'text', heading: '저주와 계시', body: '강력한 계시 주문(Revelation Spell)을 쓰면 저주가 심해져 페널티를 받지만, 동시에 그 저주가 주는 고유한 이점도 강해집니다. 줄타기 플레이가 필요합니다.' }] },
          { name: "스워시버클러 (Swashbuckler)", description: "화려한 검객.", tags: ["PC2", "민첩", "스타일리쉬", "조건부 폭딜"], detailedContent: [{ type: 'text', heading: '개요', body: '멋(Panache)을 부리며 싸우는 검사입니다.' }, { type: 'text', heading: '허세와 피니셔', body: '곡예나 허세 등으로 멋진 장면을 연출하면 Panache 상태가 되어 빨라지고 강해집니다. 이를 소모해 강력한 마무리 일격(Finisher)을 날립니다.' }] },
        ]
      }
    ]
  },
  [Tab.ARCHETYPES]: {
    id: Tab.ARCHETYPES,
    title: "아키타입 (Archetypes)",
    icon: <GitBranch className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "새로운 길을 개척하다",
        body: "패스파인더 2판에서 '아키타입(Archetype)'은 멀티클래스(Multiclass)와 전문화(Specialization)를 아우르는 개념입니다. 당신은 기본 직업의 길을 걸으면서, 동시에 다른 직업의 기술을 배우거나(멀티클래스), 특별한 훈련(전투 스타일, 전문 직업 등)을 받을 수 있습니다."
      },
      {
        type: 'text',
        heading: "작동 방식 (Dedication)",
        body: "아키타입을 얻으려면 직업 재주(Class Feat) 슬롯을 하나 사용하여 해당 아키타입의 '전용 재주(Dedication Feat)'를 선택해야 합니다. 보통 2레벨부터 선택할 수 있습니다.\n\n일단 전용 재주를 얻으면, 이후 레벨업 시 직업 재주 슬롯으로 해당 아키타입의 상위 재주들을 선택할 수 있게 됩니다."
      },
      {
        type: 'list',
        items: [
          "직업 재주 대신 선택: 아키타입은 별도의 슬롯이 아닌, 당신의 직업 재주 슬롯을 사용합니다.",
          "자유 아키타입 규칙 (Free Archetype Rule): 많은 테이블에서 사용하는 인기 있는 변형 규칙입니다. 이 규칙을 적용하면, 직업 재주 슬롯을 소비하지 않고도 매 짝수 레벨마다 아키타입 전용 재주 슬롯을 추가로 받습니다. (게임 마스터와 상의하세요!)"
        ]
      },
      {
        type: 'feature-block',
        features: [
          {
            name: "멀티클래스 아키타입",
            description: "다른 직업의 핵심 능력을 가져옵니다.",
            tags: ["다양성", "마법/무기 혼합"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '전사(Fighter)가 마법을 배우고 싶다면 위저드 전용(Wizard Dedication)을, 로그가 힐링을 하고 싶다면 클레릭 전용(Cleric Dedication)을 선택합니다.' },
              { type: 'text', heading: '특징', body: '본래 직업의 모든 능력을 얻지는 못하지만, 주문 시전 능력, 기술 숙련, 그리고 일부 고유 능력(전사의 무기 숙련, 로그의 암습 등)을 제한적으로 얻을 수 있습니다.' }
            ]
          },
          {
            name: "비스트마스터 (Beastmaster)",
            description: "강력한 동물 동료를 얻습니다.",
            tags: ["동물 동료", "전투 보조"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '드루이드나 레인저가 아니더라도 동물 동료(Animal Companion)를 얻을 수 있습니다. 동료를 성장시키고, 여러 마리를 관리하는 능력도 얻습니다.' },
              { type: 'text', heading: '추천', body: '혼자 싸우기 버거운 마법사나, 협공(Flanking) 파트너가 필요한 로그에게 매우 유용합니다.' }
            ]
          },
          {
            name: "메딕 (Medic)",
            description: "전장의 응급 의사입니다.",
            tags: ["힐링", "비마법", "기동성"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '마법 없이도 의학(Medicine) 기술만으로 파티를 좀비처럼 살려냅니다. 전투 중 치료(Battle Medicine)의 효율을 극대화합니다.' },
              { type: 'text', heading: '능력', body: '한 번 치료한 대상을 다시 치료할 수 있게 해주거나, 이동과 치료를 동시에 하는 등 기동성 있는 힐러가 됩니다.' }
            ]
          },
          {
            name: "센티넬 (Sentinel)",
            description: "갑옷의 전문가가 됩니다.",
            tags: ["방어", "중갑"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '경갑이나 천 옷만 입을 수 있는 직업도 중갑(Heavy Armor)을 입을 수 있게 해줍니다. 최전선에서 버텨야 하는 캐릭터에게 적합합니다.' },
              { type: 'text', heading: '효과', body: '갑옷 숙련도를 높여주어 AC를 보정하고, 갑옷의 불편함을 줄여줍니다.' }
            ]
          },
          {
            name: "듀얼 웨폰 워리어 (Dual-Weapon Warrior)",
            description: "쌍수 무기의 달인입니다.",
            tags: ["공격", "쌍수"],
            detailedContent: [
              { type: 'text', heading: '개요', body: '전사나 레인저가 아니더라도 쌍수 무기를 효율적으로 다루게 해줍니다. 두 번 공격을 한 번의 행동으로 하는 이중 베기(Double Slice) 등을 배웁니다.' }
            ]
          }
        ]
      }
    ]
  },
  [Tab.SKILLS]: {
    id: Tab.SKILLS,
    title: "기술 (Skills)",
    icon: <Compass className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "기술 활용",
        body: "기술은 전투 안팎으로 다양하게 사용됩니다. 각 기술에는 훈련받지 않아도 쓸 수 있는 행동과, 훈련받아야만 쓸 수 있는 행동이 있습니다."
      },
      {
        type: 'table',
        tableData: {
          headers: ["기술명", "관련 능력치", "주요 행동"],
          rows: [
            ["곡예 (Acrobatics)", "민첩 (DEX)", "균형 잡기, 적 사이로 빠져나가기 (Tumble Through)"],
            ["운동 (Athletics)", "근력 (STR)", "등반, 수영, 넘어뜨리기(Trip), 붙잡기(Grapple)"],
            ["기만 (Deception)", "매력 (CHA)", "거짓말, 주의 돌리기(Create a Diversion), 속임수(Feint)"],
            ["외교 (Diplomacy)", "매력 (CHA)", "정보 수집, 설득(Make an Impression), 요청"],
            ["위협 (Intimidation)", "매력 (CHA)", "강압, 사기 꺾기(Demoralize - 적을 공포 상태로 만듦)"],
            ["의학 (Medicine)", "지혜 (WIS)", "응급 처치, 상처 치료(Treat Wounds - HP 회복)"],
            ["은신 (Stealth)", "민첩 (DEX)", "숨기(Hide), 살금살금 걷기(Sneak)"],
            ["생존 (Survival)", "지혜 (WIS)", "추적(Track), 야영"],
            ["도적 (Thievery)", "민첩 (DEX)", "자물쇠 따기, 소매치기, 장치 무력화"],
            ["지식 기술들", "지능 (INT)", "비전(Arcana), 자연(Nature), 오컬트(Occultism), 종교(Religion), 사회(Society) 등"],
          ]
        }
      },
      {
        type: 'text',
        heading: "전투 중 주요 기술 행동",
        body: "전투 중에도 기술은 강력합니다. '운동'으로 적을 넘어뜨려 방어를 깎거나, '위협'으로 적의 사기를 꺾어 모든 수치에 페널티를 줄 수 있습니다. '의학'은 전투 후 파티의 체력을 책임집니다."
      }
    ]
  },
  [Tab.EQUIPMENT]: {
    id: Tab.EQUIPMENT,
    title: "장비 (Equipment)",
    icon: <Backpack className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "화폐와 무게",
        body: "기본 화폐는 금화(gp)입니다. 10은화(sp) = 1gp, 10동화(cp) = 1sp 입니다. 무게는 '부피(Bulk)'로 측정합니다. L(가벼움) 10개는 1 Bulk가 됩니다."
      },
      {
        type: 'feature-block',
        features: [
          { name: "방어도 (AC)", description: "10 + 민첩 수정치(최대 제한 있음) + 갑옷 보너스 + 숙련도" },
          { name: "무기 특성: 기교 (Finesse)", description: "공격 롤에 근력 대신 민첩을 사용할 수 있습니다." },
          { name: "무기 특성: 민첩 (Agile)", description: "다중 공격 페널티가 -5/-10 대신 -4/-8로 줄어듭니다." },
          { name: "방패 (Shield)", description: "행동을 써서 방패를 들어야(Raise) AC 보너스를 받습니다. 반응행동으로 피해를 줄일 수도 있습니다(Shield Block)." }
        ]
      }
    ]
  },
  [Tab.COMBAT]: {
    id: Tab.COMBAT,
    title: "전투 (Combat)",
    icon: <Sword className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "3 행동 시스템",
        body: "자신의 턴에 3개의 행동(Action)과 1개의 반응행동(Reaction)을 가집니다. 공격(Strike), 이동(Stride), 방패 들기 등 대부분 1행동입니다. 주문은 보통 2행동입니다."
      },
      {
        type: 'list',
        items: [
          "협공 (Flanking): 적의 양옆을 아군과 포위하면 적은 '무방비(Off-guard/Flat-footed)' 상태가 되어 AC가 2 깎입니다.",
          "엄폐 (Cover): 장애물 뒤에 숨으면 AC에 +2(일반) 또는 +4(대형) 보너스를 받습니다.",
          "다중 공격 페널티 (MAP): 한 턴에 공격을 반복하면 명중률이 떨어집니다. (-5, -10)",
        ]
      },
      {
        type: 'text',
        heading: "상태 이상 (Conditions)",
        body: "전투의 흐름을 바꾸는 주요 상태들입니다."
      },
      {
        type: 'table',
        tableData: {
          headers: ["상태명", "효과"],
          rows: [
            ["무방비 (Off-guard)", "AC에 -2 페널티. 협공당하거나 기습당했을 때 발생."],
            ["공포 (Frightened)", "모든 판정과 DC에 수치만큼 페널티. 턴이 끝날 때마다 1씩 감소."],
            ["넘어짐 (Prone)", "공격 롤 -2, AC -2(근접) / +2(원거리). 일어나려면 행동 필요."],
            ["메스꺼움 (Sickened)", "모든 판정에 페널티. 토해내기(Retch) 행동으로 회복 시도 가능."],
            ["붙잡힘 (Grabbed)", "이동 불가. 탈출(Escape) 행동으로 빠져나와야 함."],
            ["죽어감 (Dying)", "HP가 0이 되면 Dying 1 상태가 됩니다. 턴마다 회복 판정을 하며, Dying 4가 되면 사망합니다."]
          ]
        }
      }
    ]
  },
  [Tab.MAGIC]: {
    id: Tab.MAGIC,
    title: "마법 (Magic)",
    icon: <Sparkles className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "마법의 4대 전통",
        body: "마법은 그 근원에 따라 4가지 전통으로 나뉩니다. 각 직업은 특정 전통을 따릅니다."
      },
      {
        type: 'feature-block',
        features: [
          { name: "비전 (Arcane)", description: "논리와 학문의 마법. 파괴와 유틸리티에 능합니다. (위저드, 소서러 등)" },
          { name: "신성 (Divine)", description: "신의 권능. 치유와 정화, 보호에 특화되었습니다. (클레릭, 오라클, 소서러 등)" },
          { name: "원시 (Primal)", description: "자연의 힘. 동식물, 날씨, 원소의 힘을 다룹니다. (드루이드, 소서러 등)" },
          { name: "오컬트 (Occult)", description: "정신과 영혼의 마법. 환상, 버프, 디버프에 강합니다. (바드, 위치, 소서러 등)" }
        ]
      },
      {
        type: 'text',
        heading: "주문 슬롯과 캔트립",
        body: "강력한 주문은 '주문 슬롯'을 소모하며, 하루에 사용할 수 있는 횟수가 정해져 있습니다. '캔트립(Cantrip)'은 슬롯 소모 없이 무제한으로 쓸 수 있는 기초 마법이며, 레벨이 오르면 자동으로 강해집니다."
      }
    ]
  },
  [Tab.FEATS]: {
    id: Tab.FEATS,
    title: "재주 (Feats)",
    icon: <Scroll className="w-5 h-5" />,
    content: [
      {
        type: 'text',
        heading: "영웅의 능력",
        body: "재주(Feat)는 캐릭터에게 특별한 능력을 부여합니다. 레벨이 오를 때마다 정해진 종류의 재주를 선택하여 배울 수 있습니다. 각 재주는 저마다의 요구 조건과 효과가 있습니다."
      },
      {
        type: 'feature-block',
        features: [
          {
            name: "재주의 종류 (Types of Feats)",
            description: "어떤 종류의 재주를 언제 얻는지 알아봅시다.",
            tags: ["성장", "레벨업"],
            detailedContent: [
               { type: 'text', heading: '1. 종족 재주 (Ancestry Feat)', body: '1, 5, 9, 13, 17레벨에 얻습니다. 당신의 출신 종족이나 유산에 관련된 능력입니다. (예: 드워프의 독 저항, 엘프의 빠른 이동)' },
               { type: 'text', heading: '2. 직업 재주 (Class Feat)', body: '1(또는 2), 4, 6... 등 짝수 레벨마다 얻습니다. 전투 기술이나 마법 능력 등 직업의 핵심적인 힘을 강화합니다. 아키타입(Archetype) 전용 재주도 이 슬롯을 사용합니다.' },
               { type: 'text', heading: '3. 기술 재주 (Skill Feat)', body: '2, 4, 6... 등 짝수 레벨(로그는 매 레벨)마다 얻습니다. 운동, 의학, 외교 등 특정 기술의 활용도를 높여줍니다. (예: 전투 의학, 높은 점프)' },
               { type: 'text', heading: '4. 일반 재주 (General Feat)', body: '3, 7, 11, 15, 19레벨에 얻습니다. 직업이나 종족에 상관없이 누구나 배울 수 있는 범용적인 능력입니다. 기술 재주도 일반 재주의 일종이므로, 일반 재주 슬롯에 기술 재주를 선택할 수도 있습니다. (예: 강인함, 준족, 우선권 향상)' }
            ]
          }
        ]
      },
      {
        type: 'text',
        heading: "추천 일반/기술 재주",
        body: "다음은 모든 캐릭터가 유용하게 쓸 수 있는 범용적인 재주들입니다."
      },
      {
        type: 'feature-block',
        features: [
          { 
            name: "강인함 (Toughness)", 
            description: "생존력을 높여주는 필수 재주입니다.",
            tags: ["일반", "생존"],
            detailedContent: [
              { type: 'text', heading: '효과', body: '최대 HP가 레벨만큼 증가합니다. 또한 죽어감(Dying) 상태를 회복하기 위한 판정의 DC가 9 + 현재 Dying 수치로 낮아져(기본 10 + Dying 수치), 위기 상황에서 살아남을 확률이 높아집니다.' },
              { type: 'text', heading: '추천', body: 'HP가 낮은 마법사나 최전선에서 싸우는 전사 모두에게 유용한, 가장 무난하고 강력한 선택지입니다.' }
            ]
          },
          { 
            name: "준족 (Fleet)", 
            description: "이동 속도가 빨라집니다.",
            tags: ["일반", "이동"],
            detailedContent: [
              { type: 'text', heading: '효과', body: '기본 이동 속도가 5피트(약 1.5m) 증가합니다. 갑옷을 입어 느려진 속도를 보완하거나, 전장을 더 빠르게 누비기 위해 선택합니다.' },
              { type: 'text', heading: '활용', body: '이동(Stride) 행동 한 번으로 더 멀리 갈 수 있다는 것은, 적에게 닿기 위해 행동을 아낄 수 있다는 뜻입니다.' }
            ]
          },
          { 
            name: "우선권 향상 (Incredible Initiative)", 
            description: "전투를 먼저 시작할 확률을 높입니다.",
            tags: ["일반", "전투 시작"],
            detailedContent: [
              { type: 'text', heading: '효과', body: '우선권(Initiative) 판정에 +2 상황 보너스를 받습니다. 전설적인 마스터라면 +4로 증가합니다.' },
              { type: 'text', heading: '중요성', body: '전투에서 먼저 행동하는 것은 매우 큰 이점입니다. 적보다 먼저 버프를 걸거나, 위치를 잡거나, 적 하나를 제압하고 시작할 수 있습니다.' }
            ]
          },
          { 
            name: "전투 의학 (Battle Medicine)", 
            description: "전투 중에 1행동으로 아군을 치료합니다.",
            tags: ["기술", "의학", "힐링"],
            detailedContent: [
              { type: 'text', heading: '요구 사항', body: '의학(Medicine) 기술 숙련 필요.' },
              { type: 'text', heading: '효과', body: '전투 중에 1행동을 사용하여 인접한 아군(또는 자신)의 상처를 치료할 수 있습니다. 상처 치료(Treat Wounds)와 같은 회복량을 가지지만, 10분이 아닌 즉시 발동합니다.' },
              { type: 'text', heading: '주의점', body: '대상 한 명당 하루에 한 번만 사용할 수 있습니다. (전용 재주가 있다면 주기는 줄어듭니다.) 클레릭이 없거나 힐 슬롯을 아껴야 할 때 파티의 생명줄이 됩니다.' }
            ]
          },
          { 
            name: "곡예사 (Cat Fall)", 
            description: "높은 곳에서 떨어져도 다치지 않습니다.",
            tags: ["기술", "곡예", "탐험"],
            detailedContent: [
              { type: 'text', heading: '요구 사항', body: '곡예(Acrobatics) 기술 숙련 필요.' },
              { type: 'text', heading: '효과', body: '낙하 피해를 계산할 때 떨어진 높이를 실제보다 10피트(숙련) ~ 무제한(전설)으로 짧게 취급합니다.' },
              { type: 'text', heading: '활용', body: '곡예가 전설(Legendary) 등급이 되면 아무리 높은 곳에서 떨어져도 피해를 입지 않고 착지합니다. 입체적인 지형에서 과감한 이동이 가능해집니다.' }
            ]
          },
          { 
            name: "허풍쟁이 (Bon Mot)", 
            description: "말로 적의 정신을 흔들어 놓습니다.",
            tags: ["기술", "외교", "디버프"],
            detailedContent: [
              { type: 'text', heading: '요구 사항', body: '외교(Diplomacy) 기술 숙련 필요.' },
              { type: 'text', heading: '효과', body: '1행동으로 적에게 재치 있는 농담이나 모욕을 던집니다. 적의 의지(Will) 내성 DC에 대항해 외교 판정을 하여 성공하면, 적의 의지 내성과 지각(Perception)에 페널티를 줍니다.' },
              { type: 'text', heading: '콤보', body: '의지 내성을 깎기 때문에, 바드나 마법사가 환영/정신 마법을 걸기 전에 사용하면 매우 효과적입니다.' }
            ]
          },
          {
            name: "불굴 (Diehard)",
            description: "쉽게 죽지 않습니다.",
            tags: ["일반", "생존"],
            detailedContent: [
              { type: 'text', heading: '효과', body: '죽어감(Dying) 상태가 4가 되어야 사망하는 대신, 5가 되어야 사망합니다.' },
              { type: 'text', heading: '추천', body: '치명타를 맞거나 집중 공격을 당해 쓰러지기 쉬운 전방 캐릭터들에게 보험과 같은 재주입니다.' }
            ]
          }
        ]
      }
    ]
  }
};