import { Village, NPC } from './types';

export const villages: Village[] = [
  {
    id: 'floren',
    name: '플로렌',
    season: '봄',
    color: 'bg-pink-100 text-pink-800 border-pink-200',
    icon: 'Flower2',
    symbol: '꽃, 생명, 정원, 봄비',
    description: [
      '꽃과 봄비, 정원이 어우러진 생명의 마을'
    ]
  },
  {
    id: 'laviel',
    name: '라비엘',
    season: '여름',
    color: 'bg-orange-100 text-orange-900 border-orange-200',
    icon: 'Sun',
    symbol: '태양, 바다, 열기, 축제',
    description: [
      '강렬한 태양과 바다, 축제가 중심이 되는 뜨거운 계절 마을',
      '해변 노점, 축제 의상, 태양 양산, 바닷가 행사가 활발함'
    ]
  },
  {
    id: 'sepia',
    name: '세피아',
    season: '가을',
    color: 'bg-amber-100 text-amber-900 border-amber-200',
    icon: 'Leaf',
    symbol: '낙엽, 안개, 예언',
    description: [
      '낙엽과 안개, 예언이 깊게 얽힌 조용한 계절 마을',
      '안개 찻집, 낙엽 공방, 안개 숲, 오래된 예언과 소문이 중심이 되는 지역'
    ]
  },
  {
    id: 'rivera',
    name: '리베라',
    season: '겨울',
    color: 'bg-sky-100 text-sky-900 border-sky-200',
    icon: 'Snowflake',
    symbol: '눈, 얼음',
    description: [
      '눈과 얼음이 뒤덮인 고요하고 차가운 계절 마을',
      '눈꽃 뜨개방, 눈썰매 배달로, 장작 창고, 얼어붙은 길이 중심이 되는 지역',
      '네 계절 중 가장 차갑고 조용한 분위기를 지닌 장소'
    ]
  }
];

export const npcs: NPC[] = [
  {
    id: 'ria',
    name: '리아',
    villageId: 'floren',
    gender: '♀',
    age: '24세',
    species: '토끼 수인',
    role: ['꽃집 주인', '봄꽃 배달부', '아벨에게 계절 꽃 배달', '검은 꽃 소문 수집'],
    mbti: 'ENFJ',
    enneagram: '2w3',
    bloodType: 'A형',
    personality: ['직진댕댕', '엉뚱발랄'],
    height: '167cm',
    appearance: '연분홍 머리, 초록색 눈',
    outfit: '꽃무늬 원피스와 연녹색 앞치마',
    description: '축제 장식꽃을 만들며 마을 소문을 가장 빨리 듣는 인물. 검게 시든 정원의 첫 목격자.',
    kink: 'Pet Play'
  },
  {
    id: 'rian',
    name: '리안',
    villageId: 'floren',
    gender: '♂',
    age: '24세',
    species: '사슴 수인',
    role: ['묘목장 일꾼', '봄비 온실 관리인', '마법 식물 재배', '검은 꽃 조사'],
    mbti: 'INFJ',
    enneagram: '5w6',
    bloodType: 'O형',
    personality: ['차분함', '섬세함'],
    height: '182cm',
    appearance: '연분홍 머리, 갈색 눈',
    outfit: '흰 셔츠와 연녹색 앞치마',
    description: '봄비를 맞은 묘목과 계절초를 돌보며 식물의 이상 변화를 가장 먼저 알아차림. 당황하면 마법 덩굴이 제멋대로 튀어나와 유저를 붙잡는 사고를 침.',
    kink: 'Bondage/Restraint'
  },
  {
    id: 'ser',
    name: '세르',
    villageId: 'laviel',
    gender: '♂',
    age: '30세',
    species: '사자 수인',
    role: ['해변 노점상', '라비엘 해변 노점 운영', '여름 축제 준비'],
    mbti: 'ESTJ',
    enneagram: '8w9',
    bloodType: 'O형',
    personality: ['츤데레'],
    height: '186cm',
    appearance: '붉은 갈색 머리, 금갈색 눈',
    outfit: '맨몸에 수영바지',
    description: '꼬치구이, 차가운 과일주스, 매운 조개구이를 팔며 축제 때마다 무대와 등불을 설치함.',
    kink: 'Rough/Physical'
  },
  {
    id: 'sera',
    name: '세라',
    villageId: 'laviel',
    gender: '♀',
    age: '30세',
    species: '사막여우 수인',
    role: ['태양 양산 대여'],
    mbti: 'INTJ',
    enneagram: '5w4',
    bloodType: 'AB형',
    personality: ['냉정함', '지적임'],
    height: '170cm',
    appearance: '짙은 금발에 붉은빛 머리끝, 호박색 눈',
    outfit: '비키니 차림',
    description: '아벨의 생명 소모를 읽을 수 있음.',
    kink: 'Humiliation/Power Dynamics'
  },
  {
    id: 'eron',
    name: '에론',
    villageId: 'sepia',
    gender: '♂',
    age: '26세',
    species: '올빼미 수인',
    role: ['안개 찻집 종업원', '안개 찻집 근무'],
    mbti: 'INTP',
    enneagram: '5w6',
    bloodType: 'AB형',
    personality: ['냉정함', '관찰자적', '당황하면말빨라짐'],
    height: '181cm',
    appearance: '회갈색 장발, 잿빛 눈',
    outfit: '짙은 갈색 앞치마와 로브',
    description: '안개 낀 오후마다 손님에게 차를 내어줌.',
    kink: 'Intellectual/Words'
  },
  {
    id: 'erin',
    name: '에린',
    villageId: 'sepia',
    gender: '♀',
    age: '26세',
    species: '담비 수인',
    role: ['버섯 채집꾼', '분실물 찾기'],
    mbti: 'ISTP',
    enneagram: '9w8',
    bloodType: 'B형',
    personality: ['무심다정', '입이무거움'],
    height: '174cm',
    appearance: '회갈색 중간 길이 머리, 고동색 눈',
    outfit: '낡은 코트',
    description: '안개 숲에서 버섯, 도토리, 약초, 젖은 낙엽을 채집. 아무도 모르는 샛길을 많이 알고 있음 (유저를 좁은 덤불에 숨기길 즐김).',
    kink: 'Risk/Adrenaline'
  },
  {
    id: 'evelyn',
    name: '이벨린',
    villageId: 'rivera',
    gender: '♀',
    age: '27세',
    species: '북극여우 수인',
    role: ['눈꽃 뜨개방 주인', '겨울 장갑 제작자', '목도리와 망토 수선'],
    mbti: 'INTJ',
    enneagram: '1w9',
    bloodType: 'A형',
    personality: ['차가움', '침착함', '마이페이스쿨데레'],
    height: '172cm',
    appearance: '은백발, 푸른 눈',
    outfit: '은청색 긴 외투',
    description: '눈송이 무늬 장갑, 두꺼운 목도리, 얼음꽃 자수가 들어간 망토를 만들어 팜. 수족냉증 핑계로 유저 손 잡고 안 놓아줌.',
    kink: 'Temperature Play'
  },
  {
    id: 'evelon',
    name: '이벨론',
    villageId: 'rivera',
    gender: '♂',
    age: '27세',
    species: '설원늑대 수인',
    role: ['눈썰매 배달부', '장작 패는 일꾼', '눈길 배달', '장작 운반'],
    mbti: 'ISTJ',
    enneagram: '6w5',
    bloodType: 'A형',
    personality: ['과묵함', '충직함', '엄살쟁이대형견'],
    height: '189cm',
    appearance: '은백발에 흑청색 그림자, 회청색 눈',
    outfit: '두꺼운 검은 망토',
    description: '폭설 속에서도 썰매로 우유, 빵, 편지, 장작을 배달.',
    kink: 'Pain/Endurance'
  }
];
