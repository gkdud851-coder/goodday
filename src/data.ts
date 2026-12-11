export interface ProgramSlideItem {
  image: string;
  label: string;
}

export interface ProgramItem {
  id: string;
  numString: string;
  title: string;
  paragraphs: string[];
  boldPhrases?: string[];
  image: string;
  imageAfter?: string;
  therapistImage?: string;
  slingImage?: string;
  collageImages?: [
    { image: string; label: string },
    { image: string; label: string }
  ];
  collageCaption?: string;
  slides?: string[];
  labeledSlides?: ProgramSlideItem[];
  iconName: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ScheduleRow {
  id: string;
  time: string;
  type: 'shared' | 'split';
  sharedText?: string;
  cheongchunText?: string;
  himchanText?: string;
}

// Dynamic asset URL resolver in Vite
const getAssetUrl = (name: string) => {
  return new URL(`./${name}`, import.meta.url).href;
};

export const BRAND_STORY = {
  heroHeader: "“한 번만 더 우시면 한국에 안 올 거예요”",
  ceoPhoto: getAssetUrl('대표님사진.jpg'),
  signature: "굿데이케어센터 신형섭 드림"
};

export const CENTER_SELECTION_PHOTOS = {
  evaluationPhoto: getAssetUrl('평가사진.jpg'),
  teachersPhoto: getAssetUrl('존경하는선생님들.jpg')
};

export const DAILY_SCHEDULE: ScheduleRow[] = [
  {
    id: 'sched-1',
    time: '아침',
    type: 'shared',
    sharedText: '모시러 가기 · 건강 체크 · 아침 죽'
  },
  {
    id: 'sched-2',
    time: '오전',
    type: 'split',
    cheongchunText: '슬링 운동',
    himchanText: '머리 쓰는 활동'
  },
  {
    id: 'sched-3',
    time: '점심',
    type: 'shared',
    sharedText: '점심 식사 · 편히 쉬기'
  },
  {
    id: 'sched-4',
    time: '오후',
    type: 'shared',
    sharedText: '외부 강사님 시간 · 간식'
  },
  {
    id: 'sched-5',
    time: '오후\n(교실 바꿔서)',
    type: 'split',
    cheongchunText: '머리 쓰는 활동',
    himchanText: '슬링 운동'
  },
  {
    id: 'sched-6',
    time: '저녁',
    type: 'shared',
    sharedText: '저녁 식사 · 댁까지 모셔다드리기'
  }
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "prog-01",
    numString: "01",
    title: "시행착오 끝에 완성한 재미있는 재활 슬링 운동",
    paragraphs: [
      "8년 전, 물리치료사 선생님을 고용해, 어르신 한분당 3시간씩 혹독하게 재활을 시켜드렸던 때가 있었습니다. 운동과 재활만이 가장 중요한줄 알았죠.",
      "그런데 어르신들이 나오시지 않는 것입니다. 이유는 운동이 너무 힘들었다고 하더라고요. 아.. 어르신을 위한다는 생각하나로 눈높이를 맞추지 못했구나.",
      "지금은 쉽고 재미있게 바꾼 뒤, 서로 앞자리에서 운동하시겠다며 아침부터 지팡이와 가방으로 '자리찜'을 하실 정도입니다. 효과는 어떨까요? 해당 사례로 공단 우수사례까지 표창 받은 바 있습니다."
    ],
    boldPhrases: ["쉽고 재미있게 바꾼 뒤", "공단 우수사례까지 표창"],
    image: getAssetUrl('비포.png'),
    imageAfter: getAssetUrl('에프터.png'),
    therapistImage: getAssetUrl('물리치료사 선생님.jpg'),
    slingImage: getAssetUrl('슬링운동.jpg'),
    iconName: "Activity"
  },
  {
    id: "prog-02",
    numString: "02",
    title: "김치까지 직접 담그는 밥상, 매달 어르신이 고르시는 특식까지",
    paragraphs: [
      "내 부모님이 드실 밥상이기에 완제품 반찬은 쓰지 않습니다. 김치 한 포기까지 사랑으로 직접 담가 대접합니다.",
      "“오늘 점심은 뭐가 나올까?” 매달 어르신들의 선호조사를 적극 반영해 입맛 돋우는 행복한 특식을 선물합니다."
    ],
    boldPhrases: ["김치 한 포기까지 사랑으로 직접 담가", "어르신들의 선호조사"],
    image: getAssetUrl('조리원사진.jpg'),
    labeledSlides: [
      { image: getAssetUrl('조리원사진.jpg'), label: "조리 사진" },
      { image: getAssetUrl('선호도조사.png'), label: "선호조사지 사진" }
    ],
    collageCaption: "자체급식운영 · 100% 수제 천연급식",
    iconName: "ChefHat"
  },
  {
    id: "prog-03",
    numString: "03",
    title: "추억이 공존하는 40평 자연 테라스 텃밭",
    paragraphs: [
      "흙을 만지며 자녀들을 키워내셨던 그 시절의 따뜻한 추억이 머무는 곳입니다. 상추를 수확하는 날이면, 탁 트인 야외에서 다 함께 신나는 쌈&고기 파티를 엽니다."
    ],
    boldPhrases: ["따뜻한 추억", "신나는 쌈&고기 파티"],
    image: getAssetUrl('텃밭테라스.jpg'),
    slides: [getAssetUrl('텃밭테라스.jpg'), getAssetUrl('삼겹살.jpg'), getAssetUrl('삼겹살1.jpg')],
    iconName: "Sprout"
  },
  {
    id: "prog-04",
    numString: "04",
    title: "샤워목욕/이미용서비스",
    paragraphs: [
      "정기적인 이미용은 물론 따뜻한 샤워실에서 주기적으로 목욕샤워도 도와드리고 있습니다. 나도 모르게 소대변 실수를 하실 수 있는 어르신을 위해서 세탁기와 건조기도 구비하고 있습니다."
    ],
    boldPhrases: ["정기적인 이미용", "주기적으로 목욕샤워", "세탁기와 건조기도 구비"],
    image: getAssetUrl('샤워.jpg'),
    iconName: "Bath"
  },
  {
    id: "prog-05",
    numString: "05",
    title: "토요일엔 노래교실, 갈고닦은 실력을 뽐내는 노래자랑대회",
    paragraphs: [
      "주말이라고 집에서 적적하게 계시지 않도록 마이크를 쥐어드립니다. 박수 치고 노래 부르며 일주일 치 스트레스를 시원하게 날리는 시간입니다.",
      "노래교실에서 갈고닦은 실력을 뽐내는 노래자랑대회도 열려, 어르신들이 무대의 주인공이 되어 신나게 즐기십니다."
    ],
    boldPhrases: ["박수 치고 노래 부르며", "노래자랑대회"],
    image: getAssetUrl('노래교실.jpg'),
    labeledSlides: [
      { image: getAssetUrl('노래교실.jpg'), label: "토요 노래교실" },
      { image: "/assets/aistudio/_____bce8a56d.jpg", label: "노래자랑대회" }
    ],
    iconName: "Music"
  },
  {
    id: "prog-06",
    numString: "06",
    title: "1년 내내 잔칫날",
    paragraphs: [
      "생신잔치, 어버이날 카네이션, 운동회, 나들이, 어르신 웅변대회, 그리고 어르신의 1주년, 2주년, 3주년 잔치까지.",
      "외부 강사의 뻔한 공연 대신, 우리 선생님들이 직접 대본을 쓰고 분장을 하며 온몸을 던져 어르신들께 배꼽 빠지는 웃음을 선물합니다.",
      "저희는 단 한 번도 센터를 위한 주년 행사를 열거나 자축한 적이 없습니다. 저희 센터의 주인공은 오직 어르신들이기 때문입니다."
    ],
    boldPhrases: ["우리 선생님들이 직접 대본을 쓰고 분장을 하며", "어르신의 1주년, 2주년, 3주년 잔치", "주인공은 오직 어르신들"],
    image: getAssetUrl('생신잔치.jpg'),
    labeledSlides: [
      { image: getAssetUrl('생신잔치.jpg'), label: "생신잔치" },
      { image: getAssetUrl('어버이날.jpg'), label: "어버이날 카네이션" },
      { image: getAssetUrl('주년행사선물.jpg'), label: "어르신 주년 잔치" },
      { image: getAssetUrl('운동회.jpg'), label: "가을 운동회" },
      { image: getAssetUrl('나들이.jpg'), label: "계절 나들이" },
      { image: "/assets/aistudio/_____d8133841.jpg", label: "어르신 웅변대회" },
      { image: getAssetUrl('마당극.jpg'), label: "선생님들의 마당극" }
    ],
    iconName: "Sparkles"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Q. 비용은 얼마인가요?",
    answer: "장기요양등급이 있으면 나라에서 85%를 내 줍니다. 하루 만 원 중후반대만 내시면 됩니다. 기초생활수급자 어르신은 무료입니다."
  },
  {
    id: "faq-2",
    question: "Q. 아직 등급이 없어요.",
    answer: "괜찮습니다. 등급 신청하는 방법부터 차근차근 도와드립니다."
  },
  {
    id: "faq-3",
    question: "Q. 어디까지 모시러 오나요?",
    answer: "태평동, 문화동, 선화동, 목동, 유천동, 은행동 등 중구 일대 전역으로 댁 앞까지 모시러 갑니다."
  },
  {
    id: "faq-4",
    question: "Q. 몇 시부터 몇 시까지 하나요?",
    answer: "월요일부터 토요일까지, 오전 8시부터 오후 7시까지 운영합니다."
  },
  {
    id: "faq-5",
    question: "Q. 치매나 파킨슨이 있으셔도 다닐 수 있나요?",
    answer: "네, 다니실 수 있습니다. 어르신 상태에 맞춰 운동과 활동을 따로 챙겨 드립니다."
  },
  {
    id: "faq-6",
    question: "Q. 미리 다녀볼 수 있나요?",
    answer: "네. 반나절 견학으로 어르신들이 지내시는 모습을 직접 보실 수 있습니다. 미리 예약해 주세요."
  }
];

export const CONTACT_INFO = {
  phone: "1588-4647",
  mapUrl: "https://map.naver.com/p/entry/place/1997867562",
  blogUrl: "https://blog.naver.com/marpedaycare/222629775545",
  blogLabel: "대전 주간보호센터, 모르면 손해 보는 업계 비밀 칼럼",
  logoPhoto: getAssetUrl('로고.png')
};

export const YOUTUBE_VIDEOS = [
  { id: "yt-1", title: "생신잔치 이야기", url: "https://www.youtube.com/watch?v=EspphLZL85E", tag: "행사" },
  { id: "yt-2", title: "가족보호자님과 함께한 하루", url: "https://www.youtube.com/watch?v=8v71F3GtXKU", tag: "일상" },
  { id: "yt-3", title: "즐거운 나들이", url: "https://www.youtube.com/watch?v=hj-m7g64XCE", tag: "야외활동" },
  { id: "yt-4", title: "쉬는시간 이야기", url: "https://www.youtube.com/watch?v=8tQvbNpuTHM", tag: "소통" },
  { id: "yt-5", title: "운동은 어떻게?", url: "https://www.youtube.com/watch?v=M89tXB5QSU0", tag: "재활" },
  { id: "yt-6", title: "요양보호사의 하루", url: "https://www.youtube.com/watch?v=v_Qv-TcjjLU", tag: "정성" }
];

export const ANSIM_MODAL_CONTENT = {
  triggerText: "“우리 부모님도 잘 적응하실 수 있을까요?” (감동 후기 보기)",
  title: "“낯선 곳인데, 우리 부모님이 잘 적응하실 수 있을까요?”",
  summary: "등록 전, 보호자님들의 무거운 세 가지 걱정(잘 적응할까 / 미리 체험해 볼까 / 강제 등록당하지 않을까)을 잘 알고 있습니다. 부담스러운 그 마음, 저희는 100% 이해합니다. 굿데이는 절대 그런 센터가 아닙니다.",
  miracleTitle: "한 뼘의 감동 스토리 (선생님의 '30일의 기적')",
  miracleStory: "치매를 앓고 계신 어르신들은 환경 변화에 무척 예민하십니다. 새로 오신 한 어르신의 보호자님도 “낯선 환경에 적응 못 하실까 봐 밤잠을 설치셨다”며 걱정하셨습니다. 그 마음을 알기에, 저희 선생님은 귀찮거나 번거로울 법도 한 일인데도 한 달 동안 매일 특별한 동행을 시작했습니다. “어머님, 강제로 계시지 않아도 돼요. 매일 딱 1시간만 놀다 가세요.” 선생님은 매일 보호자님과 어르신의 손을 잡고 센터 안을 거닐며, 이곳이 안전하고 즐거운 놀이터라는 것을 가슴으로 기억하실 수 있게 도와드렸습니다. 한 달이 지난 지금, 그 어르신은 아침마다 아들 손을 흔들며 가장 먼저 셔틀버스에 오르십니다. 보호자님께서는 “매일 1시간씩 함께 머물러 준 그 정성에 눈물이 났다”며 감동의 마음을 전해주셨습니다.",
  guardianReviews: [
    getAssetUrl('가족보호자후기.jpg'),
    getAssetUrl('가족보호자후기2.jpg'),
    getAssetUrl('가족보호자후기3.jpg')
  ],
  promises: [
    {
      title: "정말 편하게 둘러보고 상담받으세요.",
      desc: "상담이나 무료 체험을 한다고 해서 등록을 절대 강요하지 않습니다."
    },
    {
      title: "어르신의 속도에 맞추어 기다립니다.",
      desc: "적응이 어려운 분들을 위해 보호자님과 함께 공간을 익히는 '점진적 적응 프로그램'을 운영합니다."
    },
    {
      title: "우리는 오직 '가족 보호자님들의 평온한 일상'을 위해 존재합니다.",
      desc: "걱정 마시고 편하게 문을 두드려주세요."
    }
  ],
  closeButtonText: "닫고 무료 하루 체험 문의하기"
};

