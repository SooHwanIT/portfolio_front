// ─────────────────────────────────────────────────────────────────────────────
// Portfolio Data — 최수환
// contentId 는 blog/ 파일명과 1:1 매핑됩니다.
// ModalContentRenderer.tsx 에서 각 ID 에 해당하는 상세 내용을 수정할 수 있습니다.
// ─────────────────────────────────────────────────────────────────────────────

export type Category =
  | 'team-project'
  | 'solo-project'
  | 'award'
  | 'research'
  | 'activity'
  | 'education';

export type BentoSize = 'sm' | 'md' | 'lg' | 'xl';

export type LinkType = 'github' | 'website' | 'youtube';

export interface ProjectLink {
  type: LinkType;
  url: string;
  label: string;
}

export interface PortfolioItem {
  id: string;          // 파일 ID (예: '01_CodiN')
  title: string;
  subtitle: string;
  period?: string;
  award?: string;
  tags: string[];
  category: Category;
  description: string; // 카드 상단 한 줄 요약
  bullets?: string[];  // 카드 핵심 내용 리스트
  link?: string;       // 서비스/프로덕트 URL (하위 호환)
  github?: string;     // GitHub 레포 URL (하위 호환)
  links?: ProjectLink[]; // 링크 아이콘 목록
  size?: BentoSize;    // Bento Grid 크기
  accent: string;      // 카드 포인트 색상 (Tailwind 클래스 없이 hex)
}

// ─── 수상 내역 ────────────────────────────────────────────────────────────────
export const awards: PortfolioItem[] = [
  {
    id: '01_CodiN_award',
    title: '대상',
    subtitle: '2025 인천대 정보기술대학 SNS(CodiN) 개발 대회',
    period: '2025',
    tags: ['Frontend', 'React', 'Next.js'],
    category: 'award',
    description: '정보기술대학 공식 SNS 개발대회 프론트엔드 부문 대상 수상',
    accent: '#f59e0b',
  },
  {
    id: '17_코드페스티벌',
    title: '동상',
    subtitle: '2025 정보대 알고리즘 코딩 대회 INU CODE FESTIVAL',
    period: '2025',
    tags: ['Algorithm', 'C++'],
    category: 'award',
    description: '정보대 알고리즘 코딩 대회 동상 수상',
    accent: '#94a3b8',
  },
  {
    id: '10_학생설계공모전',
    title: '우수상',
    subtitle: '2024 인천대 학생설계융합전공 설계 공모전',
    period: '2024',
    tags: ['Curriculum Design', 'AI', 'Frontend'],
    category: 'award',
    description: '자기 주도 전공 설계 공모전 우수상 수상',
    accent: '#10b981',
  },
  {
    id: '11_AI버그대회',
    title: '우수상',
    subtitle: '2024 인천대 AI 학생지원 시스템 버그 찾기 대회',
    period: '2024',
    tags: ['QA', 'Bug Hunting', 'Security'],
    category: 'award',
    description: 'AI 학생지원 시스템 버그 헌팅 대회 우수상 수상',
    accent: '#ef4444',
  },
  {
    id: '02_한걸음_award',
    title: '우수상',
    subtitle: '2023 인천대 정보기술대학 소프트웨어 경진대회',
    period: '2023',
    tags: ['React Native', 'Team', 'COEX'],
    category: 'award',
    description: '코엑스 발표 · 14팀 현장 투표 2위 · 우수상',
    accent: '#8b5cf6',
  },
];

// ─── 프로젝트 ──────────────────────────────────────────────────────────────────
export const projects: PortfolioItem[] = [
  // 팀 프로젝트
  {
    id: '01_CodiN',
    title: 'CodiN',
    subtitle: '인천대 정보기술대학 공식 SNS',
    period: '2025.08 – 2026.06',
    award: '개발대회 대상',
    tags: ['React', 'Next.js', 'TypeScript', 'FCM'],
    category: 'team-project',
    description: '인천대 정보기술대학 학생들을 위한 공식 커뮤니티 SNS.',
    bullets: [
      '7인 팀 프론트엔드 — 피드·소모임·FCM 알림 구현',
      'Next.js SSR + TypeScript로 성능 및 타입 안정성 확보',
      '교내 SNS 개발대회 대상 수상',
    ],
    links: [
      { type: 'github', url: 'https://github.com/CodIN-INU', label: 'GitHub 저장소' },
      { type: 'website', url: 'https://codin-recruit.vercel.app/', label: '소개 페이지' },
      { type: 'website', url: 'https://codin.inu.ac.kr/login', label: '서비스 이용하기' },
    ],
    size: 'xl',
    accent: '#00e5ff',
  },
  {
    id: '02_한걸음',
    title: '한걸음',
    subtitle: '가족 친목 모바일 앱',
    period: '2023',
    award: 'SW경진대회 우수상',
    tags: ['React Native', 'GPT API', 'FCM'],
    category: 'team-project',
    description: '가족 간 일상을 공유하고 친목을 다지는 모바일 앱.',
    bullets: [
      '1학년 때 프론트엔드 단독 개발, COEX 발표',
      'GPT API로 매일 가족 대화 질문 자동 생성',
      'SW경진대회 우수상 수상 (14팀 중 현장 투표 2위)',
    ],
    links: [
      { type: 'github', url: 'https://github.com/ForOneStep', label: 'GitHub 저장소' },
    ],
    size: 'md',
    accent: '#f59e0b',
  },
  {
    id: '03_Attune',
    title: 'Attune',
    subtitle: '멀티모달 AI 심리 상담 시스템',
    period: '2025.07 – 2026.05',
    tags: ['React', 'Three.js', 'VRM', 'WebSocket', 'TypeScript'],
    category: 'team-project',
    description: '음성·텍스트·표정을 동시에 분석하는 AI 심리 상담 시스템.',
    bullets: [
      'Three.js + VRM으로 3D 아바타 실시간 감정 반응 구현',
      'FastAPI + WebSocket으로 AI 분석 결과 스트리밍 수신',
      '프론트 리드 & 실질적 PM으로 11개월 팀 운영 후 배포 완주',
    ],
    links: [
      { type: 'github', url: 'https://github.com/SooHwanIT/Attune', label: 'GitHub 저장소' },
      { type: 'website', url: 'https://attune-five.vercel.app/', label: '서비스 보기' },
    ],
    size: 'lg',
    accent: '#8b5cf6',
  },
  // 개인 & 출시
  {
    id: '04_인천대학식앱',
    title: '인천대 학식 앱',
    subtitle: '출시 완료',
    period: '2023',
    tags: ['React Native', 'Widget', 'Crawling'],
    category: 'solo-project',
    description: '교내 학식 메뉴를 크롤링해 제공하는 React Native 앱.',
    bullets: [
      '홈 화면 위젯 구현 — 잠금 해제 없이 오늘 메뉴 즉시 확인',
      '에브리타임 좋아요 200+, 앱 스토어 100명+ 다운로드',
    ],
    // github: 'https://github.com/...',
    size: 'md',
    accent: '#10b981',
  },
  {
    id: '05_도서관QR앱',
    title: '도서관 QR 앱',
    subtitle: '출시 완료',
    period: '2023',
    tags: ['React Native', 'Widget', 'Proxy'],
    category: 'solo-project',
    description: '도서관 자리 예약 QR 발급을 30초 → 5초로 단축한 앱.',
    bullets: [
      '에브리타임 수요조사 후 개발 (니즈 사전 검증)',
      '홈 화면 위젯에서 앱 실행 없이 QR 즉시 표시',
    ],
    // github: 'https://github.com/...',
    size: 'sm',
    accent: '#3b82f6',
  },
  {
    id: '06_Haluta',
    title: 'Haluta',
    subtitle: '하루 한 번 타자 연습 랭킹',
    period: '2024',
    tags: ['React', 'Ranking', 'Korean IME'],
    category: 'solo-project',
    description: '하루 한 번만 참여하는 타자 연습 랭킹 서비스.',
    bullets: [
      '한글 조합 중 정확한 타수 측정 로직 직접 구현',
      '하루 1회 제한 + 실시간 순위판으로 재방문 동기 부여',
    ],
    links: [
      { type: 'website', url: 'https://haluta.my', label: '서비스 보기' },
    ],
    size: 'sm',
    accent: '#ec4899',
  },
  {
    id: '07_etyvota',
    title: 'etyvota',
    subtitle: '토익 기반 영어 단어 학습',
    period: '2024',
    tags: ['Next.js', 'SSR', 'localStorage'],
    category: 'solo-project',
    description: '토익 빈출 단어 기반 퀴즈·오답 복습 영단어 학습 웹.',
    bullets: [
      'Next.js SSR(getStaticProps)로 초기 로딩 성능 개선',
      '오답 자동 복습 + localStorage 기반 학습 진도 저장',
    ],
    links: [
      { type: 'website', url: 'https://etyvoca.cloud/', label: '서비스 보기' },
      { type: 'github', url: 'https://github.com/SooHwanIT/VocaMaster_public', label: 'GitHub 저장소' },
    ],
    size: 'sm',
    accent: '#f97316',
  },
  {
    id: '08_Relia',
    title: 'Relia',
    subtitle: '블록체인 NFT 게임 스토어',
    period: '2024',
    tags: ['React', 'Web3', 'MetaMask', 'ethers.js'],
    category: 'solo-project',
    description: 'MetaMask 지갑 연동 NFT 게임 아이템 마켓플레이스.',
    bullets: [
      'MetaMask 서명 인증 + ethers.js 스마트 컨트랙트 연동',
      '트랜잭션 상태(pending → confirmed) UX 처리',
      'NFT 목록·상세·구매 전 과정 UI 직접 구현',
    ],
    links: [
      { type: 'website', url: 'https://relia-24qt.vercel.app/', label: '서비스 보기' },
      { type: 'youtube', url: 'https://www.youtube.com/watch?v=esTu323UvkA', label: '소개 영상' },
    ],
    size: 'md',
    accent: '#a78bfa',
  },
  {
    id: '09_기타개인프로젝트',
    title: '기타 개인 앱/웹',
    subtitle: '공지사항 앱, 멀티 타이머 외',
    period: '2023 – 현재',
    tags: ['React', 'React Native', 'Next.js', 'Three.js'],
    category: 'solo-project',
    description: '공지사항 앱·멀티 타이머 등 소규모 사이드 프로젝트 모음.',
    bullets: [
      '교내 공지 키워드 알림 앱 (React Native)',
      '무제한 독립 타이머 웹 (React)',
      'React Query · Zustand · PWA 기술 실험',
    ],
    size: 'sm',
    accent: '#94a3b8',
  },
];

// ─── 연구 & 대외활동 (Timeline) ───────────────────────────────────────────────
export const experiences: PortfolioItem[] = [
  {
    id: '12_KSC2025논문',
    title: 'KSC 2025 논문 투고',
    subtitle: '한국정보과학회',
    period: '2025',
    tags: ['MLOps', 'Blockchain', 'Research', 'AI 신뢰성'],
    category: 'research',
    description:
      '"MLOps 환경에서 AI 데이터 및 모델 신뢰성 향상을 위한 블록체인 기술" — 학부생 독립 연구',
    accent: '#00e5ff',
  },
  {
    id: '13_분산웹연구실',
    title: '분산 웹 연구실',
    subtitle: '인천대 정보기술대학',
    period: '2025.07 – 2025.12',
    tags: ['Blockchain', 'Distributed System', 'Paper Reading'],
    category: 'research',
    description: '6개월 학부 연구생 · 논문 리딩 → 연구 주제 탐색 → KSC 투고',
    accent: '#8b5cf6',
  },
  {
    id: '14_GDGoC',
    title: 'GDG on Campus INU',
    subtitle: '1·2기 프론트 코어 멤버',
    period: '2024 – 2025',
    tags: ['React', 'Mentoring', 'Session', 'Community'],
    category: 'activity',
    description:
      '10인 멘토 · "React Onboarding Session" 3회 발표 · 유니톤 참여',
    accent: '#10b981',
  },
  {
    id: '15_구름톤유니브',
    title: '구름톤 유니브 4기',
    subtitle: "'미르미' 프론트 팀원",
    period: '2025',
    tags: ['Hackathon', 'React', 'Team'],
    category: 'activity',
    description: '구름(goorm) 주관 대학생 연합 해커톤 · 기간 내 서비스 완성 및 발표',
    accent: '#3b82f6',
  },
  {
    id: '16_교내스터디튜터링',
    title: '교내 스터디 & 튜터링 리드',
    subtitle: '5개 팀 · 팀장 3회',
    period: '2023 – 2025',
    tags: ['Leadership', 'Mentoring', 'Algorithm', 'Network', 'Web Dev'],
    category: 'activity',
    description:
      '백발백준(팀장) · DevWeb(팀장) · LAN드마크(튜터) · ROOT(멘토) · 공공데이터 분석',
    accent: '#f59e0b',
  },
  {
    id: '17_해커톤기타활동',
    title: '해커톤 & 기타 활동',
    subtitle: '럭키톤 · 유니톤 · CODE FESTIVAL',
    period: '2023 – 2025',
    tags: ['Hackathon', 'Algorithm', 'Data Analysis'],
    category: 'activity',
    description: '럭키톤 1기(2023) · 유니톤 1기(2024) · 공공데이터 분석(2024)',
    accent: '#ec4899',
  },
];

// ─── 교육 & 멘토링 ────────────────────────────────────────────────────────────
export const educationMentoring: PortfolioItem[] = [
  {
    id: '18_컴세바강사',
    title: '컴세바 프로그래밍 학원',
    subtitle: '프로그래밍 강사',
    period: '2026.04 – 2026.06',
    tags: ['Teaching', 'Programming', '초·중·고'],
    category: 'education',
    description: '초·중·고 대상 프로그래밍 강의 · 반복 강의로 성장 곡선 관리',
    accent: '#10b981',
  },
  {
    id: '19_멘토링캠프',
    title: '한국장학재단 재능봉사 캠프',
    subtitle: '인천대 COHO 팀 · 4회 참여',
    period: '2024 하계 – 2025 동계',
    tags: ['Python', 'AI 기초', 'Mentoring', '한국장학재단'],
    category: 'education',
    description:
      '팀장 3회 · 선린인고(모교) · 부천부곡중(2회) · 경주예일고 · 中高생 파이썬·AI 교육',
    accent: '#8b5cf6',
  },
  {
    id: '20_진로특강',
    title: '인천 지역 중·고교 진로 특강',
    subtitle: '8개교 컴퓨터공학 멘토',
    period: '2024 – 2025',
    tags: ['Career', 'Lecture', 'GPT API', 'AWS S3'],
    category: 'education',
    description:
      '효성고·작전고·예일고·계양중·북인천여중·북인천중·용현중·제물포여중 · AI 명함 배포 체험 시스템 직접 제작',
    accent: '#f59e0b',
  },
];

// ─── 포토 갤러리 ──────────────────────────────────────────────────────────────
export const photoGalleryItem: PortfolioItem = {
  id: '21_포토갤러리',
  title: 'Photo Gallery',
  subtitle: '활동 사진첩',
  tags: ['Projects', 'Awards', 'Activities', 'Mentoring'],
  category: 'activity',
  description: '그간의 프로젝트·수상·발표·멘토링 활동 사진 모음',
  accent: '#00e5ff',
};

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  // 수상
  { src: '/awards/정보기술대학 공식 SNS 개발대회 상장.jpg', alt: 'SNS 개발대회 대상 상장', caption: '2025 정보기술대학 SNS 개발대회 대상', category: '수상' },
  { src: '/awards/학생설계융합전공대회 상장.jpg', alt: '학생설계융합전공 공모전 우수상 상장', caption: '2024 학생설계융합전공 설계 공모전 우수상', category: '수상' },
  { src: '/awards/AI 교육지원시스템버그찾기대회 수상판넬.jpg', alt: 'AI 버그 대회 우수상', caption: '2024 AI 학생지원 시스템 버그 찾기 대회 우수상', category: '수상' },
  // 한걸음
  { src: '/projects/hangeoleum/한걸음 단체사진.jpg', alt: '한걸음 팀 단체사진', caption: '2023 SW경진대회 — 한걸음 팀', category: '한걸음' },
  { src: '/projects/hangeoleum/한걸음 투표 사진.jpg', alt: '코엑스 현장 투표', caption: '코엑스 현장 투표 현장', category: '한걸음' },
  { src: '/projects/hangeoleum/한걸음 수상 사진.jpg', alt: '한걸음 수상 사진', caption: '2023 SW경진대회 우수상 수상', category: '한걸음' },
  { src: '/projects/hangeoleum/한걸음 프론트 사진.png', alt: '한걸음 앱 프론트엔드 화면', caption: '한걸음 앱 프론트엔드 화면', category: '한걸음' },
  // Attune
  { src: '/projects/attune/어튠 메인페이지.png', alt: 'Attune 메인 페이지', caption: 'Attune — 메인 페이지', category: 'Attune' },
  { src: '/projects/attune/어튠 상담 페이지.png', alt: 'Attune 상담 페이지', caption: 'Attune — 3D 아바타 상담 화면', category: 'Attune' },
  { src: '/projects/attune/어튠 상담대기페이지.png', alt: 'Attune 상담 대기 화면', caption: 'Attune — 상담 대기 화면', category: 'Attune' },
  { src: '/projects/attune/어튠 마이페이지.png', alt: 'Attune 마이페이지', caption: 'Attune — 마이페이지', category: 'Attune' },
  { src: '/projects/attune/어튠 기록페이지.png', alt: 'Attune 기록 페이지', caption: 'Attune — 상담 기록 페이지', category: 'Attune' },
  { src: '/projects/attune/어튠  컨텐츠페이지.png', alt: 'Attune 컨텐츠 페이지', caption: 'Attune — 콘텐츠 페이지', category: 'Attune' },
  // 도서관 QR
  { src: '/projects/library-qr/학산 원터치 QR 위젯 위젯 사진.png', alt: '도서관 QR 홈 화면 위젯', caption: '도서관 QR 앱 — 홈 화면 위젯', category: '도서관 QR' },
  { src: '/projects/library-qr/학산 원터치 QR 위젯 플레이스토어 사진.png', alt: '도서관 QR 플레이스토어', caption: '도서관 QR 앱 — 플레이스토어', category: '도서관 QR' },
  { src: '/projects/library-qr/학산 원터치 QR 위젯 에타 좋아요 받은 사진 .png', alt: '에브리타임 반응', caption: '도서관 QR 앱 — 에브리타임 반응', category: '도서관 QR' },
  // Relia
  { src: '/projects/relia/릴리아 메인화면.png', alt: 'Relia 메인화면', caption: 'Relia — NFT 게임 마켓플레이스 메인', category: 'Relia' },
  { src: '/projects/relia/릴리아 앱 스토어 사진.png', alt: 'Relia 앱 스토어', caption: 'Relia — 앱 스토어 페이지', category: 'Relia' },
  { src: '/projects/relia/릴리아 S3 이용해서 설치하는 모습 사진.png', alt: 'Relia S3 배포', caption: 'Relia — S3 배포 과정', category: 'Relia' },
  // Haluta
  { src: '/projects/haluta/하루타 메인 사진.png', alt: 'Haluta 메인 화면', caption: 'Haluta — 타자 연습 메인 화면', category: 'Haluta' },
  { src: '/projects/haluta/하루타 결과화면.png', alt: 'Haluta 결과 화면', caption: 'Haluta — 결과 및 랭킹 화면', category: 'Haluta' },
  // etyvota
  { src: '/projects/etyvoca/에타이보카 메인화면.png', alt: 'etyvota 메인화면', caption: 'etyvota — 메인 화면', category: 'etyvota' },
  { src: '/projects/etyvoca/etyvoca-dashboard.png', alt: 'etyvota 대시보드', caption: 'etyvota — 학습 대시보드', category: 'etyvota' },
  { src: '/projects/etyvoca/etyvoca-quiz-choice (1).png', alt: 'etyvota 퀴즈 화면', caption: 'etyvota — 퀴즈 화면', category: 'etyvota' },
  { src: '/projects/etyvoca/etyvoca-word-study-grid (1).png', alt: 'etyvota 단어 학습', caption: 'etyvota — 단어 학습 그리드', category: 'etyvota' },
  { src: '/projects/etyvoca/etyvoca-stats (1).png', alt: 'etyvota 통계', caption: 'etyvota — 학습 통계', category: 'etyvota' },
  // GDG
  { src: '/activities/gdg/GDG 세션 발표 줌 사진.jpg', alt: 'GDG 온라인 세션 발표', caption: 'GDG on Campus INU — 온라인 세션 발표', category: 'GDG' },
  { src: '/activities/gdg/GDG 세션 발표 다른 사람 찍은거.png', alt: 'GDG 오프라인 세션 발표', caption: 'GDG on Campus INU — 오프라인 세션', category: 'GDG' },
  // 멘토링
  { src: '/activities/mentoring/재능봉사캠프 30기 사진.png', alt: '재능봉사캠프 30기', caption: '한국장학재단 재능봉사 캠프 30기', category: '멘토링' },
  { src: '/activities/mentoring/재능봉사 캠프 30기 사진2.png', alt: '재능봉사캠프 30기 2', caption: '재능봉사 캠프 — 학생들과 함께', category: '멘토링' },
  { src: '/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.jpg', alt: '멘토단 위촉장', caption: '미추홀구 진로교육지원센터 대학생 멘토단 위촉', category: '멘토링' },
  // 학회
  { src: '/activities/conference/학회 포스터 이미지.png', alt: 'KSC 2025 논문 포스터', caption: 'KSC 2025 — 학술 논문 포스터', category: '학회' },
  { src: '/activities/conference/학회 참가 사진 1.jpg', alt: 'KSC 2025 학회 참가', caption: 'KSC 2025 학회 참가', category: '학회' },
  { src: '/activities/conference/학회 참가 사진 2.jpg', alt: 'KSC 2025 학회 현장', caption: 'KSC 2025 학회 현장', category: '학회' },
];

// ─── Tech Stack ───────────────────────────────────────────────────────────────
export type StackGroup = {
  label: string;
  items: string[];
  accent: string;
};

export const techStacks: StackGroup[] = [
  {
    label: 'Front-end',
    items: ['React', 'React Native', 'Next.js', 'HTML/CSS', 'JavaScript'],
    accent: '#00e5ff',
  },
  {
    label: 'Back-end',
    items: ['Node.js', 'Express', 'Django', 'ejs'],
    accent: '#10b981',
  },
  {
    label: 'Languages',
    items: ['C', 'C++', 'C#', 'Python', 'Java'],
    accent: '#8b5cf6',
  },
  {
    label: 'Infra & Tools',
    items: ['AWS', 'Docker'],
    accent: '#f59e0b',
  },
  {
    label: 'Engines',
    items: ['Unity', 'Unreal'],
    accent: '#ec4899',
  },
];

// ─── Profile ──────────────────────────────────────────────────────────────────
export const profile = {
  name: '최수환',
  nameEn: 'Choi Suhwan',
  role: 'Front-end Developer',
  tagline: '사용자 경험을 개선하고, 지식을 나누며 함께 성장하는 개발자입니다.',
  email: 'ghks36912@naver.com',
  tel: '010-8220-0423',
  location: '인천광역시 연수구',
  education: [
    {
      school: '인천대학교 컴퓨터공학부',
      status: '재학 중',
      gpa: '4.08 / 4.5 (6학기 기준)',
    },
    {
      school: '선린인터넷고등학교 소프트웨어과',
      status: '졸업',
    },
  ],
} as const;
