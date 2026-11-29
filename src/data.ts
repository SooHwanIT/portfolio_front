// ─────────────────────────────────────────────────────────────
// Portfolio data — 최수환
// 항목마다 "결과(수치·수상·역할) 1줄 + 핵심 기술 1줄"만 남긴다.
// 활동은 지우지 않고, 설명만 줄인다.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: '최수환',
  nameEn: 'Choi Suhwan',
  // 2026-11 방향 전환: 프론트 → 풀스택 + AI. 근거는 capabilities 의 각 줄에 프로젝트로 붙어 있다.
  role: 'Full-stack · AX Developer',
  // 관통선: 한걸음(GPT) → Attune(감정→3D) → AI 명함 체험 → 야파(AI 다인 대화 서버) → AI 신뢰성 논문.
  // taglineEm 은 tagline 끝에서 강조색으로 보일 부분.
  // 캡스톤(LLM 은 두 곳만)과 야파(규칙은 서버)에 공통된 판단 — "AI 시대에 왜 이 사람인가"의 답
  tagline: 'AI와 코드의 역할을 나누는',
  taglineEm: '풀스택 개발자',
  // 소개 탭에는 두 줄짜리만. 긴 소개(intro)는 한 장 보기에 남는다.
  introShort: '팀 프로젝트는 프론트엔드 리드, 개인 프로젝트는 서버 · AI · 출시까지. 인천대 컴퓨터공학부 · 학점 4.08 / 4.5',
  intro: '팀 프로젝트: 프론트엔드 리드(CodiN 7인 · Attune 4인). 개인 프로젝트: 상담 AI 에이전트(정답률 10% → 86%), 야파(AI 다인 대화 서버), 하루타 백엔드(Express · Postgres · CI). 연구: MLOps × 블록체인(KSC 2025 투고). 인천대 컴퓨터공학부 · 학점 4.08 / 4.5',
  email: 'ghks36912@naver.com',
  location: '인천광역시 연수구',
  github: 'https://github.com/SooHwanIT',
  since: 2023, // 개발 활동 시작 연도 (스펙시트 "Uptime" 등에 사용)
  // 첫 화면에서 인사 담당자가 바로 읽을 세 줄 (소개 탭 하단 HIGHLIGHTS)
  highlights: [
    // ' — ' 앞은 큰 글자, 뒤는 작은 글자(화면에 대시는 나오지 않는다)
    '정답률 10% → 86% — 상담 AI 에이전트 · 진로캠프 캡스톤 1등',
    '1인 풀스택 운영 — 야파(AI 다인 대화 서버) · 하루타(Express · Postgres · CI)',
    '수상 8회 — 1등 1 · 대상 1 · 우수상 3 · 인기상 2 · 동상 1',
  ],
  timezone: 'Asia/Seoul',
  city: 'Incheon',
  education: [
    { school: '인천대학교 컴퓨터공학부', status: '재학 중', note: 'GPA 4.08 / 4.5' },
    { school: '선린인터넷고등학교 소프트웨어과', status: '졸업' },
  ],
  stacks: [
    { label: 'Front-end', items: ['React', 'React Native', 'Next.js', 'TypeScript', 'Three.js'] },
    { label: 'Back-end', items: ['Node.js', 'Express', 'Django'] },
    { label: 'Languages', items: ['JavaScript', 'C / C++', 'C#', 'Python', 'Java'] },
    { label: 'Infra', items: ['AWS', 'Docker', 'Vercel'] },
    { label: 'Engines', items: ['Unity', 'Unreal'] },
  ],
};

export type Link = { label: string; url: string };

/** 프로젝트에서 직접 맡은 범위. 프로젝트 화면에 다섯 칸으로 켜고 끈다. */
export type Layer = '화면' | '서버' | 'AI' | '앱' | '운영';
export const LAYERS: Layer[] = ['화면', '서버', 'AI', '앱', '운영'];

/**
 * 역량 지도 — 소개 탭 오른쪽 표. 기술 이름만 늘어놓지 않고, 줄마다 근거 프로젝트를 붙인다.
 * 근거(refs)를 누르면 그 탭(프로젝트면 그 프로젝트)으로 이동한다. 근거가 없는 기술은 적지 않는다.
 */
export type CapRef = { label: string; section: SectionId; project?: string };
export const capabilities: { key: Layer; tech: string; refs: CapRef[] }[] = [
  {
    key: '화면',
    tech: 'React · Next.js · TypeScript · Three.js',
    refs: [
      { label: 'CodiN', section: 'projects', project: 'codin' },
      { label: 'Attune', section: 'projects', project: 'attune' },
      { label: 'etyvoca', section: 'projects', project: 'etyvoca' },
    ],
  },
  {
    key: '서버',
    tech: 'Node.js · Express · Postgres · Python · Cloudflare Workers',
    refs: [
      { label: '상담 에이전트', section: 'projects', project: 'agent' },
      { label: '야파 대화 엔진', section: 'projects', project: 'yappa' },
      { label: '하루타 백엔드', section: 'projects', project: 'halu' },
    ],
  },
  {
    // 제품 안의 AI(야파 · Attune)와 개발 도구로서의 AI(하루 스튜디오 에이전트 운용)를 한 줄에
    key: 'AI',
    tech: 'Gemini · GPT API · 기능별 모델 나눠 쓰기 · 에이전트 운용',
    refs: [
      { label: '상담 에이전트', section: 'projects', project: 'agent' },
      { label: '야파', section: 'projects', project: 'yappa' },
      { label: '하루 스튜디오', section: 'projects', project: 'halu' },
    ],
  },
  {
    key: '앱',
    tech: 'React Native · Kotlin · Capacitor · 홈 위젯',
    refs: [
      { label: '학식 앱', section: 'projects', project: 'meal' },
      { label: '도서관 QR', section: 'projects', project: 'libqr' },
      { label: '야파', section: 'projects', project: 'yappa' },
    ],
  },
  {
    key: '운영',
    tech: 'Play 출시 자동화 · AI 비용 관리 · 실사용자',
    refs: [
      { label: '출시 도구', section: 'projects', project: 'halu' },
      { label: '야파 비용 화면', section: 'projects', project: 'yappa' },
      { label: '학식 앱', section: 'projects', project: 'meal' },
    ],
  },
];

/** 스크린샷 한 컷. focus 는 object-position 값(초점), 기본 '50% 0%'. */
export type Shot = { src: string; label: string; focus?: string; fit?: 'contain' }; // fit: 'contain' — 틀이 사진 비율을 따라가고 잘라내지 않는다(정사각형·세로 캡처용)

export type Project = {
  id: string;
  name: string;
  summary: string;
  period: string;
  kind: '팀' | '개인';
  role: string;
  award?: string;
  stack: string[];
  points: string[]; // 결과 1줄 + 기술 1줄
  links?: Link[];
  shots?: Shot[]; // 없으면 화면 틀 자체를 그리지 않는다
  portrait?: boolean; // 세로(모바일) 화면 — 큰 틀에 전부 나란히 세운다
  featured?: boolean; // 먼저 보여줄 프로젝트 — 라벨 없이 목록 앞쪽 그룹 + 큰 글자로만 구분
  layers: Layer[]; // 직접 맡은 범위 — 팀 프로젝트는 실제 맡은 칸만 켠다
  ai?: string; // AI 활용 한 줄 — 제품 안의 AI와 개발 도구로서의 AI를 숨기지 않고 적는다
  // 대표 프로젝트용 과정 세 줄. 있으면 points 대신 보인다(한 장 보기에는 둘 다).
  story?: { problem: string; solution: string; result: string };
};

export const projects: Project[] = [
  {
    // 근거: github.com/SooHwanIT/capstone_team1 — README(인천대 IT 개발 진로캠프 캡스톤 1조), runs/scoreboard.md(v0–v25),
    // docs/최종보고서.md · 아키텍처_설계.md. 그림 두 장은 tools/capstone-figures.mjs 가 scoreboard.md 에서 만든다.
    id: 'agent',
    name: '상담 AI 에이전트',
    summary: '이커머스 고객 상담 에이전트 · 진로캠프 캡스톤',
    period: '2026.11',
    kind: '팀',
    role: '1조 · 구조 설계 · 평가 자동화 · 데모',
    layers: ['화면', '서버', 'AI'],
    award: '캡스톤 1등',
    featured: true,
    stack: ['Python', 'qwen2.5-14b', 'BM25 · bge-m3', 'Streamlit'],
    points: [
      '같은 LLM으로 정답률 10% → 83–86% · 보안 · 예외 질문 19/19 통과',
      '한 번에 한 가지씩 바꾸고 30문항 자동 평가 · 26개 버전 기록',
    ],
    story: {
      problem: '첫 RAG · 에이전트 상담봇 정답률 10% · 0%, 주문번호 추측 · 폐기 정책 인용',
      solution: 'LLM 은 의도 분류 · 문장 작성만, 판단 · 검색 · 검증 · 보안은 코드로 옮긴 워크플로',
      result: '정답률 83–86% · 미승인 문서 노출 0건 · 평균 응답 11.2초 → 5–6초',
    },
    ai: '구현은 AI 코딩 에이전트, 실험 채택 · 기각은 측정값으로 직접 판단 · 기각 2건(v15 · v20) 기록',
    links: [{ label: 'GitHub', url: 'https://github.com/SooHwanIT/capstone_team1' }],
    shots: [
      { src: '/projects/agent/score.svg', label: '정답률 변화 · 실측 기록', fit: 'contain' },
      { src: '/projects/agent/arch.svg', label: '구조 · LLM 은 두 곳만', fit: 'contain' },
    ],
  },
  {
    id: 'codin',
    name: 'CodiN',
    summary: '인천대 정보기술대학 공식 SNS',
    period: '2025.08 – 2026.06',
    kind: '팀',
    role: '프론트엔드 리드 · 7인 팀',
    layers: ['화면'],
    // 근거: 수상 항목 desc("로딩 지연을 스켈레톤 UI로 풀어 체감 속도를 개선") · points
    story: {
      problem: '게시글 로딩 1.5–2초 동안 빈 화면',
      solution: '피드 · 게시판 담당, 로딩 구간 스켈레톤 UI',
      result: '실사용자 50인 피드백 반영 후 전교 배포 · 개발대회 대상',
    },
    award: '개발대회 대상',
    featured: true,
    stack: ['Next.js', 'TypeScript', 'FCM'],
    points: [
      '실사용자 50인 피드백 반영 후 전교 배포',
      '피드 · 소모임 · 게시판 · 알림 담당 · 스켈레톤 UI로 체감 로딩 개선',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/CodIN-INU' },
      { label: '서비스', url: 'https://codin.inu.ac.kr/login' },
      { label: '소개', url: 'https://codin-recruit.vercel.app/' },
    ],
    portrait: true,
    shots: [
      { src: '/projects/codin/codin-screen2.webp', label: '홈 · 학과 캘린더' },
      { src: '/projects/codin/codin-screen4.webp', label: '소통해요 게시판' },
      { src: '/projects/codin/codin-screen3.webp', label: '강의실 현황' },
      { src: '/projects/codin/codin-screen1.webp', label: '로그인' },
    ],
  },
  {
    id: 'attune',
    name: 'Attune',
    summary: '멀티모달 AI 심리 상담 · 졸업작품',
    period: '2025.07 – 2026.05',
    kind: '팀',
    // 원본: 4인(백엔드 2 · 프론트 1 · AI/ML 1). AI 모델은 AI/ML 팀원 담당 → 맡은 범위에서 AI 를 끈다
    role: '프론트 전담 · 프로젝트 리드 · 4인 팀',
    layers: ['화면'],
    award: '창의적 종합설계 인기상',
    featured: true,
    stack: ['React', 'Three.js', 'VRM', 'WebSocket'],
    points: [
      '감정 분석 결과에 따라 3D 아바타 표정 · 시선이 실시간 반응',
      '11개월 팀 운영 · 배포 완료',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/SooHwanIT/Attune' },
      { label: '서비스', url: 'https://attune-five.vercel.app/' },
    ],
    shots: [
      { src: '/projects/attune/어튠 상담 페이지.webp', label: '3D 아바타 상담' },
      { src: '/projects/attune/어튠 메인페이지.webp', label: '메인' },
      { src: '/projects/attune/어튠 상담대기페이지.webp', label: '상담 대기' },
      { src: '/projects/attune/어튠 기록페이지.webp', label: '상담 기록' },
      { src: '/projects/attune/어튠 마이페이지.webp', label: '마이페이지' },
      { src: '/projects/attune/어튠  컨텐츠페이지.webp', label: '콘텐츠' },
    ],
  },
  {
    id: 'hangeoleum',
    name: '한걸음',
    summary: '가족 친목 모바일 앱',
    period: '2023',
    kind: '팀',
    // 원본: 4인(프론트 2 · 백엔드 2), 다른 프론트 팀원이 환경 설정을 못 마쳐 사실상 전담
    role: '프론트엔드 사실상 전담 · 4인 팀 · 1학년',
    layers: ['화면', '앱'],
    award: '콘테SW트 우수상',
    stack: ['React Native', 'GPT API'],
    points: [
      'GPT API로 가족 맞춤 대화 질문 생성 (일부 구현)',
      'COEX 14팀 최종 발표 · 현장 투표 2위 · 우수상',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/ForOneStep' }],
    // 2026.11 재정비 컷(remake/flat-ui, 서버가 죽어 mock 데이터) + 2023 현장 사진
    shots: [
      { src: '/projects/hangeoleum/app-home.webp', label: '홈 · 오늘의 질문 (2026 재정비)', fit: 'contain' },
      { src: '/projects/hangeoleum/app-answers.webp', label: '가족 답 피드', fit: 'contain' },
      { src: '/projects/hangeoleum/app-quiz.webp', label: '가족 퀴즈 결과', fit: 'contain' },
      { src: '/projects/hangeoleum/한걸음 프론트 사진.webp', label: '2023 출품 화면', focus: '50% 50%' },
      { src: '/projects/hangeoleum/한걸음 투표 사진.webp', label: 'COEX 현장 투표', focus: '50% 50%' },
      { src: '/projects/hangeoleum/한걸음 수상 사진.webp', label: '우수상 수상', focus: '50% 50%' },
      { src: '/projects/hangeoleum/한걸음 단체사진.webp', label: '팀', focus: '50% 50%' },
    ],
  },
  {
    id: 'meal',
    name: '인천대 학식 앱',
    summary: '학식 메뉴 위젯 앱 · 웹',
    period: '2023 – 2026',
    kind: '개인',
    role: '기획 · 개발 · 출시 (2인 저장소)',
    layers: ['화면', '앱', '운영'],
    stack: ['React Native', 'Widget', 'Web'],
    points: [
      '에브리타임 좋아요 190 · 다운로드 100+ · 2026.11 앱 · 위젯 · 웹 재정비',
      '홈 위젯으로 잠금 해제 없이 메뉴 확인 · 식당 5곳 주간 식단을 API 하나로',
    ],
    // 2026.11 재정비 컷(remake/flat-ui 브랜치) + 2023 에브리타임 반응
    portrait: true,
    shots: [
      { src: '/projects/meal/web-mobile.webp', label: '웹 · 학생식당' },
      { src: '/projects/meal/android-main.webp', label: '앱 · 메인' },
      { src: '/projects/meal/android-widget.webp', label: '앱 · 홈 위젯' },
      { src: '/projects/library-qr/학산 원터치 QR 위젯 에타 좋아요 받은 사진 .webp', label: '에브리타임 반응 · 좋아요 190' },
    ],
  },
  {
    id: 'libqr',
    name: '도서관 QR 앱',
    summary: '도서관 입장 QR 위젯 앱',
    period: '2024 – 2026',
    kind: '개인',
    role: '2인 공동 개발 · 출시',
    layers: ['앱', '운영'],
    stack: ['React Native', 'Kotlin', 'Widget'],
    points: [
      '위젯에서 QR 즉시 표시, 발급 30초 → 5초 · 에브리타임 수요조사로 검증 후 착수',
      '2026.11 재정비: 끊긴 QR API 를 기기 내 생성으로 교체 · 토큰 캐시로 재로그인 제거',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/SooHwanIT/irum_qr_enter_widget' }],
    portrait: true,
    shots: [
      { src: '/projects/library-qr/app-main.webp', label: '메인 · QR' },
      { src: '/projects/library-qr/app-widget.webp', label: '홈 위젯' },
      { src: '/projects/library-qr/app-login.webp', label: '로그인' },
      { src: '/projects/library-qr/학산 원터치 QR 위젯 플레이스토어 사진.webp', label: '플레이스토어' },
    ],
  },
  {
    // 역할에 "AI 에이전트 운용"을 명시한다 — 면접에서 코드 질문이 와도 서술과 어긋나지 않게.
    id: 'halu',
    name: '하루 스튜디오',
    summary: '하루 단위 앱을 만드는 1인 스튜디오 · 앱 7 + 원샷 15',
    period: '2025.08 – 운영 중',
    kind: '개인',
    role: '1인 · AI 에이전트 운용',
    layers: ['화면', '서버', '앱', '운영'],
    story: {
      problem: '앱이 늘수록 검사 · 빌드 · 서명 · 업로드 수작업 반복',
      solution: '한 줄 출시 도구 · AI 에이전트 작업은 테스트 · CI 통과가 조건',
      result: '하루타 백엔드(Express · Postgres · JWT) CI 운영 · 실계정 41 · Play 비공개 테스트 4',
    },
    featured: true,
    // 하루타 백엔드 — Express+TS · Postgres · JWT/refresh · rate-limit · vitest+e2e · ci.yml,
    //       voca-halu src/worker.js — Workers AI TTS 3단계 대체 호출 · 엣지 캐시 30일 · Actions 배포
    stack: ['Express · TS', 'Postgres', 'Cloudflare Workers', 'Capacitor'],
    points: [
      '하루타 웹 운영(실계정 41) · 하루이 Windows 배포 · Play 비공개 테스트 4',
      '검사 → 빌드 → 서명 → Play 업로드 한 줄 출시 도구 제작 · 테스트 5,000+',
    ],
    links: [
      { label: '하루타', url: 'https://haluta.suhwanit.workers.dev' },
      { label: '포카보카', url: 'https://voca-halu.suhwanit.workers.dev' },
      { label: '포카보카 코드', url: 'https://github.com/SooHwanIT/voca-halu' },
    ],
    shots: [
      { src: '/projects/halu/12-plate.webp', label: '하루이 · 위젯 모음', focus: '50% 50%' },
      { src: '/projects/haluta/하루타 메인 사진.webp', label: '하루타 · 타자 연습' },
      { src: '/projects/halu/1-daily.webp', label: '하루이 · 오늘', fit: 'contain' },
      { src: '/projects/halu/10-widget-week.webp', label: '하루이 · 주간', fit: 'contain' },
      { src: '/projects/haluta/하루타 결과화면.webp', label: '하루타 · 결과 · 랭킹' },
    ],
  },
  {
    // 근거: 야파 저장소 README · docs/AI_RESEARCH.md · android-app/PIPELINE.md · docs/BACKUP.md (2026-11 기준).
    id: 'yappa',
    name: '야파 Yappa',
    summary: 'AI 친구들과 영어로 수다 · 게임하는 회화 앱',
    period: '2026.11 – 운영 중',
    kind: '개인',
    role: '1인 · AI 에이전트 운용',
    layers: ['화면', '서버', 'AI', '앱', '운영'],
    // 근거: 야파 docs/AI_RESEARCH.md(director 구조), README(게임 10종)
    story: {
      problem: 'AI 단독 진행 시 투표 단계에서 멈춤',
      solution: '규칙 · 차례 · 점수는 서버 코드, AI 는 턴별 지시만',
      result: 'AI 셋과 마피아 등 게임 10종 · 틀린 문장 교정 → 간격 복습 · Play 비공개 테스트 제출',
    },
    ai: '기능별 Gemini 모델 · 지연 시 다음 모델 동시 호출 · 구현은 AI 코딩 에이전트, 진행 구조는 직접 설계',
    featured: true,
    stack: ['Gemini', 'Capacitor'],
    points: [
      'AI 셋과 마피아 · 단톡, 진행 규칙은 서버 · AI 는 턴별 지시만',
      '틀린 문장 즉시 교정 → 간격 복습 · Play 비공개 테스트 제출',
    ],
    links: [{ label: '서비스', url: 'https://yappa.suhwanit.workers.dev' }],
    portrait: true,
    shots: [
      { src: '/projects/yappa/party.webp', label: '마피아 · AI 친구 셋과 토론' },
      { src: '/projects/yappa/fix.webp', label: '1:1 톡 · 문장 교정' },
      { src: '/projects/yappa/home.webp', label: '홈 · 친구가 먼저 말 걸기' },
    ],
  },
  {
    id: 'etyvoca',
    name: 'etyvoca',
    summary: '토익 영단어 학습 웹',
    period: '2024',
    kind: '개인',
    role: '단독 개발 · 운영',
    layers: ['화면', '운영'],
    stack: ['Next.js'],
    points: [
      '정적 생성으로 SEO · 초기 진입 속도 확보',
      '오답 자동 누적 · 복습 큐',
    ],
    links: [
      { label: '서비스', url: 'https://etyvoca.cloud/' },
      { label: 'GitHub', url: 'https://github.com/SooHwanIT/VocaMaster_public' },
    ],
    shots: [
      { src: '/projects/etyvoca/etyvoca-dashboard.webp', label: '대시보드' },
      { src: '/projects/etyvoca/에타이보카 메인화면.webp', label: '메인' },
      { src: '/projects/etyvoca/etyvoca-word-study-grid (1).webp', label: '단어 학습' },
      { src: '/projects/etyvoca/etyvoca-quiz-choice (1).webp', label: '퀴즈' },
      { src: '/projects/etyvoca/etyvoca-test-mode (1).webp', label: '테스트 모드' },
      { src: '/projects/etyvoca/etyvoca-player-mode (1).webp', label: '플레이어 모드' },
      { src: '/projects/etyvoca/etyvoca-stats (1).webp', label: '통계' },
      { src: '/projects/etyvoca/etyvoca-bookmarks (1).webp', label: '북마크' },
    ],
  },
  {
    id: 'relia',
    name: 'Relia',
    summary: 'NFT 게임 아이템 스토어',
    period: '2024',
    kind: '개인',
    role: '단독 개발 · 배포',
    layers: ['화면'],
    stack: ['React', 'ethers.js', 'MetaMask'],
    points: [
      'MetaMask 서명 인증 · 테스트넷 컨트랙트 연동',
      '트랜잭션 대기 → 확정 → 실패 상태별 UX',
    ],
    links: [
      { label: '서비스', url: 'https://relia-24qt.vercel.app/' },
      { label: 'YouTube', url: 'https://www.youtube.com/watch?v=esTu323UvkA' },
    ],
    shots: [
      { src: '/projects/relia/릴리아 메인화면.webp', label: '메인' },
      { src: '/projects/relia/릴리아 앱 스토어 사진.webp', label: '아이템 스토어' },
      { src: '/projects/relia/릴리아 S3 이용해서 설치하는 모습 사진.webp', label: 'S3 배포' },
    ],
  },
  {
    // 2024 RN 앱(EasyMultiGroupTimer)을 2026.11 에 웹으로 다시 만듦. remake/flat-ui 브랜치, 아직 미배포.
    id: 'timer',
    name: '멀티 타이머',
    summary: '그룹 단위로 한 번에 돌리는 멀티 타이머 웹',
    period: '2024 – 2026',
    kind: '개인',
    role: '단독 개발',
    layers: ['화면'],
    stack: ['React', 'Vite'],
    points: [
      '2024 RN 앱을 설치 없는 웹으로 다시 제작 · 그룹 동시 실행 · 새로고침 후에도 이어짐',
      '끝나는 시각을 localStorage 에 저장 · 키보드 조작(Space · R · E) · 탭 제목에 남은 시간',
    ],
    shots: [
      { src: '/projects/timer/desktop-running.webp', label: '그룹 · 3개 동시 진행' },
      { src: '/projects/timer/desktop-done.webp', label: '끝난 타이머' },
      { src: '/projects/timer/mobile-running.webp', label: '모바일', fit: 'contain' },
    ],
  },
  {
    id: 'etc',
    name: '기타 개인 앱 · 웹',
    summary: '공지 알림 앱 외 실험작',
    period: '2023 – 현재',
    kind: '개인',
    role: '실험 · 학습',
    layers: ['화면', '앱'],
    stack: ['React', 'React Native', 'PWA'],
    points: [
      '교내 공지 모아보기 · 키워드 표시 앱(INUNoticeApp, 알림은 미완성)',
      'React Query · Zustand vs Redux · PWA 오프라인 실험',
    ],
    // 공지 앱 2026.11 정리 컷(remake/flat-ui). 크롤링·목록·키워드 저장은 실제 동작, 알림은 원본부터 미완성.
    portrait: true,
    shots: [
      { src: '/projects/notice/list.webp', label: '공지 목록 · 키워드 표시' },
      { src: '/projects/notice/keywords.webp', label: '키워드 설정' },
    ],
  },
];

/** 대표 프로젝트는 2–4개만(평가자는 적게, 깊게 본다). 이 순서로 맨 앞에 선다. */
const FEATURED_ORDER = ['agent', 'yappa', 'codin', 'attune'];
export const featuredProjects: Project[] = FEATURED_ORDER.map((id) => projects.find((x) => x.id === id)!).filter((x) => x?.featured);
export const otherProjects: Project[] = projects.filter((x) => !featuredProjects.includes(x));
// 탭에는 정체성(풀스택 · AI · 출시)과 가까운 것만. Relia · 멀티 타이머 · 기타는 한 장 보기에만 남긴다.
const TAB_HIDDEN = ['relia', 'timer', 'etc'];
export const otherProjectsInTab: Project[] = otherProjects.filter((x) => !TAB_HIDDEN.includes(x.id));

export type Award = {
  prize: string;
  title: string;
  short: string; // 짧은 대회명
  year: string;
  note: string; // 한 줄 비고 (목록·상세 공통)
  host?: string; // 주최
  desc: string[]; // 상세 설명 2–3줄
  image?: string; // 상장 · 관련 사진
  imageCaption?: string;
  draft?: boolean; // 확인 전 표시. draftAwards 배열에 있는 동안은 개발 서버에서만 보인다
};

const confirmedAwards: Award[] = [
  {
    prize: '1등',
    title: '인천대 IT 개발 진로캠프 캡스톤',
    short: '진로캠프 캡스톤',
    year: '2026',
    note: '이커머스 상담 AI 에이전트 · 1조',
    desc: [
      '전 팀 같은 LLM(qwen2.5-14b) · 멘토 투표 순위 1등',
      '정답률 10% → 83–86% · 보안 · 예외 질문 19/19 · 26개 버전 측정 기록 공개',
    ],
    image: '/projects/agent/score.svg',
    imageCaption: '정답률 변화(실측)',
  },
  {
    prize: '인기상',
    title: 'AI와 맞짱뜨는 밤 해커톤',
    short: 'AI와 맞짱뜨는 밤',
    year: '2026',
    note: '취창업 해커톤 · 2026.10',
    host: '한국공학대 창업교육센터 · 인천대 대학일자리플러스센터',
    desc: [
      '전국 대학생·청년 대상 1박 2일 취창업 해커톤 (시흥 WAVE M HOTEL)',
      "People's Choice Award · 실리콘밸리 개발자·인사담당 임원 초청 심사",
    ],
    image: '/awards/AI와 맞짱뜨는 밤 인기상.webp',
    imageCaption: '시상 사진',
  },
  {
    prize: '인기상',
    title: '인천대학교 창의적 종합설계 대회',
    short: '창의적 종합설계 대회',
    year: '2026',
    note: '졸업작품 Attune',
    host: '인천대학교',
    desc: [
      '졸업작품 Attune(멀티모달 AI 심리 상담) · 전시회 관람객 투표 인기상',
      '감정에 반응하는 3D VRM 아바타 상담 화면 현장 시연',
    ],
    image: '/projects/attune/어튠 상담 페이지.webp',
    imageCaption: 'Attune 상담 화면',
  },
  {
    prize: '대상',
    title: '인천대 정보기술대학 SNS(CodiN) 개발 대회',
    short: 'CodiN 개발 대회',
    year: '2025',
    note: '프론트엔드 부문 · 7인 팀',
    host: '인천대학교 정보기술대학',
    desc: [
      '정보기술대학 공식 SNS CodiN · 7인 팀 · 프론트엔드 리드',
      '실사용자 50인 피드백 공모전 통과 후 정보기술대학 전교 배포',
      '게시글 로딩 1.5–2초 구간 스켈레톤 UI 처리',
    ],
    image: '/awards/정보기술대학 공식 SNS 개발대회 상장.webp',
    imageCaption: '상장',
  },
  {
    prize: '동상',
    title: 'INU CODE FESTIVAL 알고리즘 코딩 대회',
    short: 'INU CODE FESTIVAL',
    year: '2025',
    note: 'C++',
    host: '인천대학교 정보기술대학',
    desc: [
      '정보대 알고리즘 코딩 대회 C++ 부문 동상',
      '백준 스터디 "백발백준" 팀장',
    ],
  },
  {
    prize: '우수상',
    title: '인천대 학생설계융합전공 설계 공모전',
    short: '학생설계융합전공 공모전',
    year: '2024',
    note: 'AI · 프론트엔드 융합 커리큘럼 설계',
    host: '인천대학교',
    desc: [
      'AI · 프론트엔드 융합 전공 커리큘럼 직접 설계',
      '웹 프론트 심화 → 머신러닝 기초 → AI 서비스 통합 → 캡스톤(Attune)',
    ],
    image: '/awards/학생설계융합전공대회 상장.webp',
    imageCaption: '상장',
  },
  {
    prize: '우수상',
    title: '인천대 AI 학생지원 시스템 버그 찾기 대회',
    short: 'AI 시스템 버그 찾기 대회',
    year: '2024',
    note: '네트워크 분석 · STR 보고서',
    host: '인천대학교',
    desc: [
      '네트워크 요청 분석 · 경계값 입력으로 검증 누락 · 상태 초기화 · 로직 버그 발굴',
      '버그별 재현 절차(STR) · 실제/기대 동작 · 심각도 보고서',
    ],
    image: '/awards/AI 교육지원시스템버그찾기대회 수상판넬.webp',
    imageCaption: '수상 판넬',
  },
  {
    prize: '우수상',
    title: '인천대 정보기술대학 소프트웨어 경진대회',
    short: 'SW 경진대회',
    year: '2023',
    note: '한걸음 팀 · 현장 투표 2위',
    host: '인천대학교 정보기술대학',
    desc: [
      '가족 친목 앱 "한걸음"으로 1학년 때 4인 팀 프론트엔드를 사실상 전담',
      'COEX 현장 14팀 최종 발표 · 현장 투표 2위',
    ],
    image: '/projects/hangeoleum/한걸음 수상 사진.webp',
    imageCaption: '수상 사진',
  },
];

// draft 항목은 개발 중에만 보인다 — 확인 안 된 내용이 배포 사이트에 나가지 않게.
export const awards: Award[] = confirmedAwards;

export type Entry = { title: string; sub: string; period: string; points: string[] };

/** 04 연구·활동 — 논문 1건 + 연구실 한 줄. 허위 메타(Accepted 등)는 넣지 않는다. */
export const paper = {
  venue: 'KSC 2025 · 한국정보과학회 · 투고',
  title: 'MLOps 환경에서 AI 데이터 및 모델 신뢰성 향상을 위한 블록체인 기술',
  lab: { name: '분산 웹 연구실 학부 연구생', org: '인천대 정보기술대학', period: '2025.07 – 2025.12' },
  points: [
    '6개월간 주 2–3편 논문 리딩 · 매주 발표',
    'MLOps × 블록체인 주제 선정 · 설계 · 투고',
    '데이터 · 모델 출처와 변경 이력의 블록체인 기록 구조',
  ],
  figures: [
    { src: '/activities/conference/학회 포스터 이미지.webp', caption: 'KSC 2025 포스터' },
    { src: '/activities/conference/학회 참가 사진 1.webp', caption: '학회 현장' },
    { src: '/activities/gdg/GDG 세션 발표 다른 사람 찍은거.webp', caption: 'GDG 세션 발표' },
  ],
};

export const activities: Entry[] = [
  {
    title: 'GDG on Campus INU',
    sub: '1·2기 프론트 코어 멤버',
    period: '2024 – 2025',
    points: ['React 멘토링 10인 · 온보딩 세션 3회 발표'],
  },
  {
    title: '교내 스터디 · 튜터링 리드',
    sub: '5개 팀 · 팀장 3회',
    period: '2023 – 2025',
    points: ['백발백준 · DevWeb 팀장 / LAN드마크 튜터 / ROOT 멘토 / 공공데이터 분석'],
  },
  {
    title: '해커톤',
    sub: '럭키톤 1기 · 유니톤 1기 · 구름톤 유니브 4기',
    period: '2023 – 2025',
    points: ['구름톤: Mock 데이터 선제작으로 기간 내 완성 · 발표'],
  },
];

export const teaching: Entry[] = [
  {
    title: '컴세바 프로그래밍 학원 강사',
    sub: '초 · 중 · 고 프로그래밍',
    period: '2026.04 – 2026.06',
    points: ['학생별 성장 속도에 맞춰 커리큘럼 조정'],
  },
  {
    title: '한국장학재단 재능봉사 캠프',
    sub: '인천대 COHO 팀 · 4회 참여 · 팀장 3회',
    period: '2024 하계 – 2025 동계',
    points: ['파이썬 기초 · AI 개론, 하루 4–5시간 · 5일', '선린인고 · 부천부곡중 · 경주예일고'],
  },
  {
    title: '인천 중·고교 진로 특강 멘토',
    sub: '8개교 컴퓨터공학 멘토',
    period: '2024 – 2025',
    points: ['AI 명함 생성 · S3 배포 체험 도구 직접 개발', '5분 진로 검사 웹(45문항) 직접 개발'],
  },
];

/** 05 교육·멘토링 — "수업 계획서" 조판용 보조 데이터 (블로그 원문 기반) */
export const teachingExtra = {
  camps: [
    { no: 1, when: '2024 하계', school: '부천부곡중학교', role: '팀원', team: 7 },
    { no: 2, when: '2024 동계', school: '경주예일고등학교', role: '팀장', team: 8 },
    { no: 3, when: '2025 동계', school: '부천부곡중학교', role: '팀장', team: 9 },
    { no: 4, when: '2025 동계', school: '선린인터넷고등학교 (모교)', role: '팀장', team: 10 },
  ],
  lectureSchools: {
    high: ['효성고', '작전고', '예일고'],
    middle: ['계양중', '북인천여중', '북인천중', '용현중', '제물포여중'],
    host: '계양구 · 미추홀구 교육지원센터',
  },
  tally: [
    { label: '진로 특강', count: 8, unit: '개교' },
    { label: '재능봉사 캠프', count: 4, unit: '회' },
    { label: '캠프 팀장', count: 3, unit: '회' },
  ],
  photos: [
    { src: '/activities/mentoring/재능봉사캠프 30기 사진.webp', caption: '재능봉사 캠프 30기' },
    { src: '/activities/mentoring/재능봉사 캠프 30기 사진2.webp', caption: '학생들과' },
    { src: '/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.webp', caption: '대학생 멘토단 위촉장' },
  ],
  // "오늘의 한 줄" — 실제 수업에서 얻은 문장만 (블로그 원문에서 발췌)
  lines: [
    '코드 한 줄 썼더니 화면에 뭔가 나왔다. 처음 배우는 사람에게는 이 순간이 전부다.',
    '"코딩이 어렵다"는 선입견은 처음 5분 안에 바꿔야 한다. 그다음부터 수업이 시작된다.',
    '같은 수업인데 학교마다, 반마다 반응이 다르다. 누구에게 말하느냐에 따라 다르게 전달해야 한다.',
    '작동하는 코드를 먼저 보여주고, 왜 그런지는 나중에 이해해도 된다.',
    '개념을 설명하다 막히면, 내 이해에 구멍이 있다는 신호다.',
    '"저도 이런 거 만들 수 있어요?" 이 질문이 나오면 특강은 성공이다.',
    '단발성 수업은 한 번에 잘 전달하기, 반복 수업은 성장 곡선을 보며 다음 주를 설계하기.',
    '"그때 선생님 덕분에 코딩이 재밌어졌어요." 첫 캠프에서 가르친 학생이 성인이 되어 보낸 말.',
  ],
};

export type SectionId ='intro' | 'projects' | 'awards' | 'activities' | 'teaching';

export const sections: { id: SectionId; no: string; label: string; en: string }[] = [
  { id: 'intro', no: '01', label: '소개', en: 'About' },
  { id: 'projects', no: '02', label: '프로젝트', en: 'Projects' },
  { id: 'awards', no: '03', label: '수상', en: 'Awards' },
  { id: 'activities', no: '04', label: '연구 · 활동', en: 'Research & Activities' },
  { id: 'teaching', no: '05', label: '교육 · 멘토링', en: 'Teaching' },
];
