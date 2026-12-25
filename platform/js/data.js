// 모아루트 (MOA ROUTE) — 통합 데이터 모듈 (간결·직관 중심)

window.MOA_DATA = (() => {
  const LANGUAGES = [
    { code: 'ko', label: '한국어', native: '한국어', flag: '🇰🇷', hasVideo: false, hasSheet: true },
    { code: 'vi', label: '베트남어', native: 'Tiếng Việt', flag: '🇻🇳', hasVideo: true, hasSheet: true },
    { code: 'zh', label: '중국어', native: '中文', flag: '🇨🇳', hasVideo: true, hasSheet: true },
    { code: 'ru', label: '러시아어', native: 'Русский', flag: '🇷🇺', hasVideo: true, hasSheet: false },
    { code: 'en', label: '영어', native: 'English', flag: '🇺🇸', hasVideo: true, hasSheet: false },
    { code: 'my', label: '미얀마어', native: 'မြန်မာ', flag: '🇲🇲', hasVideo: false, hasSheet: true },
    { code: 'km', label: '크메르어', native: 'ខ្មែរ', flag: '🇰🇭', hasVideo: false, hasSheet: true }
  ];

  // 짧고 직관적인 다국어 안내 텍스트
  const I18N = {
    ko: {
      navHome: '탐험 본부',
      navVideo: '영상',
      navStudy: '게임·학습지',
      navMind: '마음',
      navDoctor: '정광조 박사',
      navTeacher: '리포트',
      navAbout: '소개',
      heroGreeting: '오늘도 출발해 볼까?',
      heroSub: '하루 15분, 나만의 속도로 한글 퀘스트!',
      todayQuestTitle: '오늘의 미션',
      parentBannerTitle: '부모 상담 · 1:1 개인 교습',
      parentBannerDesc: '서울대학교 특수교육학 박사 정광조 선생님과 아이의 성장을 함께 설계해요.',
      parentBannerBtn: '자세히 보기'
    },
    vi: {
      navHome: 'Trang chủ',
      navVideo: 'Video',
      navStudy: 'Chơi & Học',
      navMind: 'Cảm xúc',
      navDoctor: 'TS. Jeong',
      navTeacher: 'Báo cáo',
      navAbout: 'Giới thiệu',
      heroGreeting: 'Hôm nay cùng bắt đầu nhé!',
      heroSub: '15 phút mỗi ngày, học tiếng Hàn theo tốc độ của bạn!',
      todayQuestTitle: 'Nhiệm vụ hôm nay',
      parentBannerTitle: 'Tư vấn phụ huynh · Gia sư 1:1',
      parentBannerDesc: 'Cùng Tiến sĩ Giáo dục Đặc biệt ĐH Seoul Jeong Gwang-jo đồng hành cùng bé.',
      parentBannerBtn: 'Xem chi tiết'
    },
    zh: {
      navHome: '主页',
      navVideo: '视频',
      navStudy: '游戏·练习',
      navMind: '心情',
      navDoctor: '郑光祖博士',
      navTeacher: '报告',
      navAbout: '介绍',
      heroGreeting: '今天也一起出发吧！',
      heroSub: '每天15分钟，按自己的节奏玩转韩语！',
      todayQuestTitle: '今日任务',
      parentBannerTitle: '家长咨询 · 1对1辅导',
      parentBannerDesc: '首尔大学特殊教育学博士郑光祖老师为孩子定制成长方案。',
      parentBannerBtn: '查看详情'
    },
    ru: {
      navHome: 'Главная',
      navVideo: 'Видео',
      navStudy: 'Игры',
      navMind: 'Эмоции',
      navDoctor: 'Д-р Чон',
      navTeacher: 'Отчет',
      navAbout: 'О нас',
      heroGreeting: 'Поехали в новое приключение!',
      heroSub: '15 минут в день в твоем собственном ритме!',
      todayQuestTitle: 'Миссии на сегодня',
      parentBannerTitle: 'Консультации · Уроки 1:1',
      parentBannerDesc: 'Доктор наук Сеульского ун-та Чон Кван Чжо поможет вашему ребенку.',
      parentBannerBtn: 'Подробнее'
    },
    en: {
      navHome: 'Home',
      navVideo: 'Videos',
      navStudy: 'Play & Learn',
      navMind: 'Mind',
      navDoctor: 'Dr. Jeong',
      navTeacher: 'Report',
      navAbout: 'About',
      heroGreeting: 'Ready to start today?',
      heroSub: '15 fun minutes a day at your own pace!',
      todayQuestTitle: "Today's Missions",
      parentBannerTitle: 'Parent Counseling · 1:1 Tutoring',
      parentBannerDesc: 'Plan your child’s growth with Dr. Jeong Gwang-jo (Ph.D., SNU).',
      parentBannerBtn: 'Explore'
    },
    my: {
      navHome: 'ပင်မ',
      navVideo: 'ဗီဒီယို',
      navStudy: 'ဂိမ်း·စာ',
      navMind: 'စိတ်ခံစားမှု',
      navDoctor: 'ဒေါက်တာဂျောင်',
      navTeacher: 'အစီရင်ခံစာ',
      navAbout: 'အကြောင်း',
      heroGreeting: 'ဒီနေ့လည်း စတင်ကြမယ်!',
      heroSub: 'တစ်နေ့ ၁၅ မိနစ် ကိုယ်ပိုင်အရှိန်ဖြင့် ကိုရီးယားစာ!',
      todayQuestTitle: 'ယနေ့ မစ်ရှင်',
      parentBannerTitle: 'မိဘတိုင်ပင်မှု · ၁:၁ သင်ကြားမှု',
      parentBannerDesc: 'ဆိုးလ်အမျိုးသားတက္ကသိုလ် အထူးပညာရေးပါရဂူ ဒေါက်တာဂျောင်ဂွမ်ဂျို',
      parentBannerBtn: 'ကြည့်ရန်'
    },
    km: {
      navHome: 'ទំព័រដើម',
      navVideo: 'វីដេអូ',
      navStudy: 'ហ្គេម·សន្លឹក',
      navMind: 'អារម្មណ៍',
      navDoctor: 'បណ្ឌិត Jeong',
      navTeacher: 'របាយការណ៍',
      navAbout: 'អំពី',
      heroGreeting: 'តោះចាប់ផ្តើមថ្ងៃនេះ!',
      heroSub: '១៥នាទីក្នុងមួយថ្ងៃ តាមល្បឿនផ្ទាល់ខ្លួន!',
      todayQuestTitle: 'បេសកកម្មថ្ងៃនេះ',
      parentBannerTitle: 'ប្រឹក្សាឪពុកម្តាយ · បង្រៀន 1:1',
      parentBannerDesc: 'រៀបចំផែនការសិក្សាជាមួយបណ្ឌិត Jeong Gwang-jo (សាកលវិទ្យាល័យសេអ៊ូល)។',
      parentBannerBtn: 'មើលបន្ថែម'
    }
  };

  // 보유 영상 16편 (4편 x 4개국어)
  const VIDEOS = [
    {
      id: 'ep1',
      epNum: '01',
      emoji: '🌱',
      format: 'landscape',
      formatLabel: '본편 16:9',
      title: '모아와 함께 출발!',
      subtitle: '첫 한글 탐험을 시작해요',
      xp: 50,
      files: {
        en: '../학습영상_최종/1편/Moa01_en_BGM.mp4',
        vi: '../학습영상_최종/1편/Moa01_vi_BGM.mp4',
        zh: '../학습영상_최종/1편/Moa01_zh_BGM.mp4',
        ru: '../학습영상_최종/1편/Moa01_ru_BGM.mp4'
      }
    },
    {
      id: 'ep2',
      epNum: '02',
      emoji: '🔊',
      format: 'landscape',
      formatLabel: '본편 16:9',
      title: '모아의 소리 탐험대',
      subtitle: '소리와 글자 연결하기',
      xp: 60,
      files: {
        en: '../학습영상_최종/2편/Moa02_en_Final.mp4',
        vi: '../학습영상_최종/2편/Moa02_vi_Final.mp4',
        zh: '../학습영상_최종/2편/Moa02_zh_Final.mp4',
        ru: '../학습영상_최종/2편/Moa02_ru_Final.mp4'
      }
    },
    {
      id: 'ep3',
      epNum: '03',
      emoji: '❓',
      format: 'shorts',
      formatLabel: '쇼츠 9:16',
      title: '모아야, 이게 뭐야?',
      subtitle: '1분 단어 퀴즈 쇼츠',
      xp: 40,
      files: {
        en: '../학습영상_최종/3편/Moa03_en_Short.mp4',
        vi: '../학습영상_최종/3편/Moa03_vi_Short.mp4',
        zh: '../학습영상_최종/3편/Moa03_zh_Short.mp4',
        ru: '../학습영상_최종/3편/Moa03_ru_Short.mp4'
      }
    },
    {
      id: 'ep4',
      epNum: '04',
      emoji: '👏',
      format: 'shorts',
      formatLabel: '쇼츠 9:16',
      title: '모아랑 짝짝짝!',
      subtitle: '리듬으로 글자 익히기',
      xp: 40,
      files: {
        en: '../학습영상_최종/4편/Moa04_en_Short.mp4',
        vi: '../학습영상_최종/4편/Moa04_vi_Short.mp4',
        zh: '../학습영상_최종/4편/Moa04_zh_Short.mp4',
        ru: '../학습영상_최종/4편/Moa04_ru_Short.mp4'
      }
    }
  ];

  // 보유 학습지 61종 전체 실제 파일 인덱싱
  const RAW_SHEETS = [
    ['공통활동지', 'ko', '공통 활동지', '어휘이해', '상', '어휘이해 활동지', '어휘이해_활동지_상수준(공개용).pdf'],
    ['공통활동지', 'ko', '공통 활동지', '어휘이해', '중', '어휘이해 활동지', '어휘이해_활동지_중수준(공개용).pdf'],
    ['공통활동지', 'ko', '공통 활동지', '어휘이해', '하', '어휘이해 활동지', '어휘이해_활동지_하수준(공개용).pdf'],
    ['공통활동지', 'ko', '공통 활동지', '음운인식', '상', '음운인식 활동지', '음운인식_활동지_상수준(공개용).pdf'],
    ['공통활동지', 'ko', '공통 활동지', '음운인식', '중', '음운인식 활동지', '음운인식_활동지_중수준(공개용).pdf'],
    ['공통활동지', 'ko', '공통 활동지', '음운인식', '하', '음운인식 활동지', '음운인식_활동지_하수준(공개용).pdf'],

    ['베트남어', 'vi', '2단원 읽기', '해독', '상', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_베트남어_해독_상수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '해독', '중', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_베트남어_해독_중수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '해독', '하', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_베트남어_해독_하수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '어휘이해', '상', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지공개형_베트남어_어휘이해_상수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '어휘이해', '중', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지공개형_베트남어_어휘이해_중수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '어휘이해', '하', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지공개형_베트남어_어휘이해_하수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '음운인식', '상', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지공개형_베트남어_음운인식_상수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '음운인식', '중', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지공개형_베트남어_음운인식_중수준.pdf'],
    ['베트남어', 'vi', '2단원 읽기', '음운인식', '하', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지공개형_베트남어_음운인식_하수준.pdf'],
    ['베트남어', 'vi', '받침(종성) 1', '어휘이해', '중', '받침 학습 1 · 어휘', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 베트남어_어휘이해_중수준.pdf'],
    ['베트남어', 'vi', '받침(종성) 1', '어휘이해', '하', '받침 학습 1 · 어휘', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 베트남어_어휘이해_하수준.pdf'],
    ['베트남어', 'vi', '받침(종성) 1', '해독', '중', '받침 학습 1 · 해독', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 베트남어_해독_중수준.pdf'],
    ['베트남어', 'vi', '받침(종성) 1', '해독', '하', '받침 학습 1 · 해독', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 베트남어_해독_하수준.pdf'],
    ['베트남어', 'vi', '연음법칙 2', '해독', '중·하', '연음법칙 · 읽기 원리', '초등 3학년 국어 읽기 학습지(공개형)_연음법칙2(읽기원리)_베트남어_해독_중·하수준.pdf'],
    ['베트남어', 'vi', '생활 읽기', '해독', '상', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지공개형_종이비행기·손씻기_베트남어_해독_상수준 (1).pdf'],
    ['베트남어', 'vi', '생활 읽기', '해독', '중', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지공개형_종이비행기·손씻기_베트남어_해독_중수준 (1).pdf'],
    ['베트남어', 'vi', '생활 읽기', '해독', '하', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지공개형_종이비행기·손씻기_베트남어_해독_하수준 (1).pdf'],

    ['중국어', 'zh', '2단원 읽기', '어휘이해', '상', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_어휘이해_상수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '어휘이해', '중', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_어휘이해_중수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '어휘이해', '하', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_어휘이해_하수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '음운인식', '상', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_음운인식_상수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '음운인식', '중', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_음운인식_중수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '음운인식', '하', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_음운인식_하수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '해독', '상', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_해독_상수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '해독', '중', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_해독_중수준.pdf'],
    ['중국어', 'zh', '2단원 읽기', '해독', '하', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_중국어_해독_하수준.pdf'],
    ['중국어', 'zh', '받침(종성) 1', '어휘이해', '중', '받침 학습 1 · 어휘', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 중국어_어휘이해_중수준.pdf'],
    ['중국어', 'zh', '받침(종성) 1', '어휘이해', '하', '받침 학습 1 · 어휘', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 중국어_어휘이해_하수준.pdf'],
    ['중국어', 'zh', '받침(종성) 1', '해독', '중', '받침 학습 1 · 해독', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 중국어_해독_중수준.pdf'],
    ['중국어', 'zh', '받침(종성) 1', '해독', '하', '받침 학습 1 · 해독', '초등 3학년 국어 읽기 학습지(공개형) 종성학습 1 중국어_해독_하수준.pdf'],
    ['중국어', 'zh', '연음법칙 2', '해독', '중·하', '연음법칙 · 읽기 원리', '초등 3학년 국어 읽기 학습지(공개형)_연음법칙2(읽기원리)_중국어_해독_중·하수준.pdf'],
    ['중국어', 'zh', '생활 읽기', '해독', '상', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지(공개형)_종이비행기·손씻기_중국어_해독_상수준.pdf'],
    ['중국어', 'zh', '생활 읽기', '해독', '중', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지(공개형)_종이비행기·손씻기_중국어_해독_중수준.pdf'],
    ['중국어', 'zh', '생활 읽기', '해독', '하', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지(공개형)_종이비행기·손씻기_중국어_해독_하수준.pdf'],

    ['미얀마어', 'my', '2단원 읽기', '어휘이해', '상', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_어휘이해_상수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '어휘이해', '중', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_어휘이해_중수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '음운인식', '상', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_음운인식_상수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '음운인식', '중', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_음운인식_중수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '음운인식', '하', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_음운인식_하수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '해독', '상', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_해독_상수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '해독', '중', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_해독_중수준.pdf'],
    ['미얀마어', 'my', '2단원 읽기', '해독', '하', '2단원 읽기 · 해독', '초등 3학년 국어 읽기 2단원 학습지(공개형)_미얀마어_해독_하수준.pdf'],
    ['미얀마어', 'my', '받침(종성) 1', '해독', '하', '받침 학습 1 · 해독', '초등 3학년 국어 읽기 학습지(공개형) 종성 학습 1 _미얀마어_해독_하수준.pdf'],
    ['미얀마어', 'my', '받침(종성) 1', '어휘이해', '하', '받침 학습 1 · 어휘', '초등 3학년 국어 읽기 학습지(공개형) 종성 학습 1 미얀마어_어휘이해_하수준.pdf'],
    ['미얀마어', 'my', '받침(종성) 1', '해독', '중', '받침 학습 1 · 해독', '초등 3학년 국어 읽기 학습지(공개형) 종성 학습 1 미얀마어_해독_중수준.pdf'],
    ['미얀마어', 'my', '연음법칙 2', '해독', '중·하', '연음법칙 · 읽기 원리', '초등 3학년 국어 읽기 학습지(공개형)_연음법칙2(읽기원리)_미얀마어_해독_중·하수준.pdf'],
    ['미얀마어', 'my', '받침(종성) 1', '어휘이해', '중', '받침 학습 1 · 어휘', '초등 3학년 국어 읽기 학습지(공개형)_종성 학습 1 미얀마어_어휘이해_중수준.pdf'],
    ['미얀마어', 'my', '생활 읽기', '해독', '상', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지(공개형)_종이비행기·손씻기_미얀마어_해독_상수준.pdf'],
    ['미얀마어', 'my', '생활 읽기', '해독', '중', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지(공개형)_종이비행기·손씻기_미얀마어_해독_중수준.pdf'],
    ['미얀마어', 'my', '생활 읽기', '해독', '하', '종이비행기 · 손씻기', '초등 3학년 국어 읽기 학습지(공개형)_종이비행기·손씻기_미얀마어_해독_하수준.pdf'],

    ['크메르어', 'km', '2단원 읽기', '어휘이해', '상', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_크메르어_어휘이해_상수준.pdf'],
    ['크메르어', 'km', '2단원 읽기', '어휘이해', '중', '2단원 읽기 · 어휘', '초등 3학년 국어 읽기 2단원 학습지(공개형)_크메르어_어휘이해_중수준.pdf'],
    ['크메르어', 'km', '2단원 읽기', '음운인식', '상', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_크메르어_음운인식_상수준.pdf'],
    ['크메르어', 'km', '2단원 읽기', '음운인식', '중', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_크메르어_음운인식_중수준.pdf'],
    ['크메르어', 'km', '2단원 읽기', '음운인식', '하', '2단원 읽기 · 음운', '초등 3학년 국어 읽기 2단원 학습지(공개형)_크메르어_음운인식_하수준.pdf']
  ];

  const WORKSHEETS = RAW_SHEETS.map(([folder, lang, topic, area, level, title, filename], idx) => ({
    id: `ws-${idx + 1}`,
    folder,
    lang,
    topic,
    area,
    level,
    title,
    filename,
    xp: 80,
    path: `../학습지모음/02_학습지모음/${folder}/${filename}`
  }));

  // 어드벤처 4개 챕터 (짧고 시각적인 카드 구성)
  const CHAPTERS = [
    {
      id: 'school',
      num: '01',
      title: '학교 · 교실',
      icon: '🏫',
      badge: '교실 배지',
      color: 'from-emerald-500 to-teal-500',
      softBg: 'bg-emerald-50/70 border-emerald-200/80',
      targetTab: 'video'
    },
    {
      id: 'home',
      num: '02',
      title: '집 · 시장',
      icon: '🏠',
      badge: '받침 배지',
      color: 'from-amber-400 to-orange-500',
      softBg: 'bg-amber-50/70 border-amber-200/80',
      targetTab: 'study'
    },
    {
      id: 'weather',
      num: '03',
      title: '거리 · 날씨',
      icon: '🌤️',
      badge: '연음 배지',
      color: 'from-sky-400 to-indigo-500',
      softBg: 'bg-sky-50/70 border-sky-200/80',
      targetTab: 'study'
    },
    {
      id: 'mind',
      num: '04',
      title: '마음 광장',
      icon: '💛',
      badge: '마음 배지',
      color: 'from-violet-400 to-fuchsia-500',
      softBg: 'bg-violet-50/70 border-violet-200/80',
      targetTab: 'mind'
    }
  ];

  // 직관적인 고학년 스피드 퀴즈
  const QUICK_QUIZZES = [
    {
      id: 'q1',
      emoji: '🔊',
      category: '연음 읽기',
      prompt: '어떻게 소리 날까요?',
      word: '한국어',
      speakText: '한국어',
      hints: {
        vi: 'Tiếng Hàn',
        zh: '韩国语',
        ru: 'Корейский язык',
        en: 'Korean language'
      },
      options: ['[한구거]', '[한국어]', '[한구어]', '[한꾹어]'],
      answer: 0,
      explain: 'ㄱ 받침이 이어져서 [한구거]로 소리 나요!'
    },
    {
      id: 'q2',
      emoji: '🎤',
      category: '받침 고르기',
      prompt: '알맞은 단어를 골라요!',
      word: 'ㅁ ㅏ ㄹ ㅎ ㅏ ㄱ ㅣ',
      speakText: '말하기',
      hints: {
        vi: 'Nói chuyện / Phát biểu',
        zh: '说话 / 发言',
        ru: 'Говорить',
        en: 'Speaking'
      },
      options: ['말하기', '만하기', '맑하기', '맘하기'],
      answer: 0,
      explain: 'ㄹ 받침이 들어간 "말하기"예요!'
    },
    {
      id: 'q3',
      emoji: '🧼',
      category: '연음 읽기',
      prompt: '"손을"은 어떻게 읽을까요?',
      word: '손을 씻어요',
      speakText: '손을 씻어요',
      hints: {
        vi: 'Rửa tay',
        zh: '洗手',
        ru: 'Мыть руки',
        en: 'Wash hands'
      },
      options: ['[소을]', '[소늘]', '[손늘]', '[소들]'],
      answer: 1,
      explain: 'ㄴ 받침이 넘어가서 [소늘]로 읽어요!'
    },
    {
      id: 'q4',
      emoji: '🏆',
      category: '마음 단어',
      prompt: '칭찬받았을 때의 기분은?',
      word: '선생님이 내 글을 칭찬했어요!',
      speakText: '뿌듯해요',
      hints: {
        vi: 'Tự hào',
        zh: '自豪 / 很有成就感',
        ru: 'Гордость',
        en: 'Proud'
      },
      options: ['억울해요', '뿌듯해요', '서운해요', '당황스러워요'],
      answer: 1,
      explain: '노력해서 기분 좋을 때 "뿌듯해요"라고 해요!'
    },
    {
      id: 'q5',
      emoji: '🙋',
      category: '학교 표현',
      prompt: '빈칸에 알맞은 말은?',
      word: '“______ 한 번 더 알려 주세요.”',
      speakText: '예를 들어 한 번 더 알려 주세요.',
      hints: {
        vi: 'Cho ví dụ',
        zh: '举个例子',
        ru: 'Например',
        en: 'For example'
      },
      options: ['예를 들어', '어쩔 수 없이', '아무튼', '혼자서'],
      answer: 0,
      explain: '어려울 땐 "예를 들어"라고 물어보면 좋아요!'
    }
  ];

  // 정광조 박사님 교육·상담 센터
  const DOCTOR_PROFILE = {
    name: '정광조 박사',
    title: '서울대학교 특수교육학 박사 · 현직 청담고등학교 특수학급 교사',
    role: '모아루트(MOA ROUTE) 교육 총괄',
    quote: '“느린 것은 부족함이 아니라, 나만의 속도가 필요하다는 신호입니다. 아이가 한글로 자신감을 찾고, 부모님도 안심할 수 있도록 현장과 연구를 잇겠습니다.”',
    credentials: [
      '서울대학교 대학원 특수교육학 박사',
      '현직 서울 청담고등학교 특수학급 교사',
      '이주 배경 느린학습자 한글·정서 지원 프로그램 교육 총괄',
      '느린학습자(경계선 지능)·다문화 학생 읽기 중재 및 부모 상담 전문'
    ]
  };

  const SERVICES = [
    {
      id: 'parent-counseling',
      badge: '부모 지원',
      icon: '💬',
      title: '부모 1:1 심층 상담',
      target: '초등 4~6학년 · 중등 학부모',
      duration: '50분 · 화상(Zoom) 또는 대면',
      highlights: [
        '모아루트 학습·마음 리포트 사전 분석',
        '가정 복습 지도법 & 학교 소통 가이드',
        '다국어 상담 안내서 제공'
      ]
    },
    {
      id: 'private-tutoring',
      badge: '집중 코칭',
      icon: '🎯',
      title: '느린학습자 1:1 개인 교습',
      target: '기초 해독 · 어휘 · 정서 통합 지원',
      duration: '주 1~2회 · 50분 맞춤 수업',
      highlights: [
        '서울대 특수교육학 박사 맞춤 커리큘럼',
        '음운인식 → 받침·연음 → 교과 어휘 완성',
        '가정 복습 퀘스트 주간 처방 연동'
      ]
    },
    {
      id: 'org-partnership',
      badge: '기관 확산',
      icon: '🏛️',
      title: '공부방 · 학교 기관 도입',
      target: '지역아동센터 · 학교 · 다문화센터',
      duration: '학기 단위 도입 & 교사 연수',
      highlights: [
        '학생별 학습·정서 리포트 대시보드',
        '다국어 영상·학습지 61종 패키지 제공',
        '담당 교사 중재 역량 워크숍'
      ]
    }
  ];

  const ROADMAP = [
    {
      phase: 'STAGE 1 · 2026',
      title: '현장 실증 & 콘텐츠 고도화',
      status: '진행 중',
      color: 'emerald',
      items: [
        '공부방·가정 연계 복습 실증',
        '고학년 맞춤형 모아루트 UX 고도화',
        '다국어 학습지·숏폼 콘텐츠 확충'
      ]
    },
    {
      phase: 'STAGE 2 · 2027',
      title: '클라우드 전환 & 상담 프로토콜',
      status: '확장 준비',
      color: 'amber',
      items: [
        '학생·학부모 계정 및 클라우드 DB 연동',
        '학습·마음 리포트 기반 상담 체계 정립',
        '다문화가족지원센터·학교 시범 확대'
      ]
    },
    {
      phase: 'STAGE 3 · 2028~',
      title: '정광조 박사 전문 센터 본격 운영',
      status: '핵심 비전',
      color: 'indigo',
      items: [
        '정광조 특수교육·상담 센터 정식 오픈',
        '부모 1:1 상담 · 개인 교습 모델 본격화',
        '지속가능한 느린학습자 에듀테크 생태계'
      ]
    }
  ];

  const DEMO_COHORT = [
    {
      id: 'demo-minjun',
      name: '민준 (초5)',
      origin: '🇻🇳 베트남',
      level: 4,
      xp: 480,
      videosDone: 3,
      sheetsDone: 4,
      latestMood: '🌤️ 뿌듯해요',
      moodTone: 'positive',
      doctorNote: '받침 읽기 향상 · 다음 주 연음 중수준 추천'
    },
    {
      id: 'demo-anna',
      name: '안나 (초4)',
      origin: '🇷🇺 러시아',
      level: 3,
      xp: 310,
      videosDone: 4,
      sheetsDone: 2,
      latestMood: '🌧️ 발표 긴장',
      moodTone: 'watch',
      doctorNote: '영상 몰입도 우수 · 학부모 사전 상담 연계 권장'
    },
    {
      id: 'demo-lina',
      name: '리나 (초6)',
      origin: '🇨🇳 중국',
      level: 5,
      xp: 640,
      videosDone: 4,
      sheetsDone: 6,
      latestMood: '🚀 기대돼요',
      moodTone: 'positive',
      doctorNote: '어휘 상수준 진입 · 중학교 대비 1:1 코칭 적합'
    },
    {
      id: 'demo-tun',
      name: '툰 (초5)',
      origin: '🇲🇲 미얀마',
      level: 2,
      xp: 190,
      videosDone: 2,
      sheetsDone: 3,
      latestMood: '🌀 도움 필요',
      moodTone: 'watch',
      doctorNote: '미얀마어 해독 하수준 집중 복습 중'
    }
  ];

  const QUICK_MOODS = [
    { id: 'light', emoji: '😊', short: '가벼워요', label: '마음이 가벼워요', feedback: '신나게 출발해 볼까?' },
    { id: 'excited', emoji: '🚀', short: '기대돼요', label: '무언가 기대돼요', feedback: '오늘 미션도 거뜬할 거야!' },
    { id: 'anxious', emoji: '😟', short: '불안해요', label: '조금 불안해요', feedback: '천천히, 쉬운 것 하나만 해 보자!' },
    { id: 'heavy', emoji: '😔', short: '무거워요', label: '마음이 무거워요', feedback: '말해 줘서 고마워. 잠깐 쉬어도 괜찮아.' },
    { id: 'mixed', emoji: '🌀', short: '복잡해요', label: '감정이 섞여 있어요', feedback: '모아랑 차근차근 정리해 보자!' }
  ];

  return {
    LANGUAGES,
    I18N,
    VIDEOS,
    WORKSHEETS,
    CHAPTERS,
    QUICK_QUIZZES,
    DOCTOR_PROFILE,
    SERVICES,
    ROADMAP,
    DEMO_COHORT,
    QUICK_MOODS
  };
})();
