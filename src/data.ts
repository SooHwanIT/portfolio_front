// ─────────────────────────────────────────────────────────────
// Portfolio data — 최수환
// 프로젝트는 "역할 → 직접 한 일(duties) → 결과(result)" 순서로 읽힌다.
// duties 에는 본인이 책임진 일만 적는다. 팀 전체가 한 일 · 확인 안 된 일은 적지 않는다.
// 활동은 지우지 않고, 설명만 줄인다.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: '최수환',
  nameEn: 'Choi Suhwan',
  // 2026-12: 직무를 한정하지 않는 개발자 소개로 변경. 근거는 capabilities 의 각 줄에 프로젝트로 붙어 있다.
  role: 'Software Developer',
  // 관통선: 한걸음(GPT) → Attune(감정→3D) → AI 명함 체험 → 야파(AI 다인 대화 서버) → AI 신뢰성 논문.
  // taglineEm 은 tagline 끝에서 강조색으로 보일 부분.
  // 캡스톤(26개 버전 측정) · 논문(실험) · 하루 스튜디오(출시)에 공통된 일하는 방식
  tagline: '끝낼 때까지가 아니라,',
  taglineEm: '될 때까지 합니다',
  // 소개 탭에는 두 줄짜리만. 긴 소개(intro)는 한 장 보기에 남는다.
  // ** 사이는 강조색, \n 은 줄바꿈
  introShort: '**LLM 에이전트**, **MLOps 연구**, **웹 · 앱 서비스**를\n직접 개발하고 배포합니다.\n인천대학교 컴퓨터공학부 · 학점 4.08 / 4.5',
  intro: '팀 프로젝트: 팀 리더(SafeScan 7인 · Attune 4인), 프론트엔드 리드(CodiN 7인). 개인 프로젝트: 상담 AI 에이전트(정답률 10% → 86%), 야파(AI 다인 대화 서버), 하루타 백엔드(Express · Postgres · CI). 연구: MLOps × 블록체인(KSC 2025 제1저자). 인천대 컴퓨터공학부 · 학점 4.08 / 4.5',
  email: 'ghks36912@naver.com',
  location: '인천광역시 연수구',
  github: 'https://github.com/SooHwanIT',
  since: 2023, // 개발 활동 시작 연도 (스펙시트 "Uptime" 등에 사용)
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
export const capabilities: { key: string; tech: string; refs: CapRef[] }[] = [
  {
    key: 'Frontend',
    tech: 'React · Next.js · TypeScript · Three.js',
    refs: [
      { label: 'CodiN', section: 'projects', project: 'codin' },
      { label: 'Attune', section: 'projects', project: 'attune' },
      { label: 'SafeScan', section: 'projects', project: 'safescan' },
    ],
  },
  {
    key: 'Backend',
    tech: 'Node.js · Express · PostgreSQL · WebSocket',
    refs: [
      { label: '하루 스튜디오', section: 'projects', project: 'halu' },
      { label: 'Yappa', section: 'projects', project: 'yappa' },
    ],
  },
  {
    key: 'AI · MLOps',
    tech: 'Python · RAG · LLM Evaluation · MLflow',
    refs: [
      { label: '상담 AI 에이전트', section: 'projects', project: 'agent' },
      { label: 'MLOps 논문', section: 'activities' },
    ],
  },
  {
    key: 'Mobile',
    tech: 'React Native · Kotlin · Capacitor',
    refs: [
      { label: '학식 앱', section: 'projects', project: 'meal' },
      { label: '도서관 QR 앱', section: 'projects', project: 'libqr' },
    ],
  },
  {
    key: 'DevOps',
    tech: 'Docker · GitHub Actions · Cloudflare Workers',
    refs: [
      { label: '하루 스튜디오', section: 'projects', project: 'halu' },
      { label: 'Yappa', section: 'projects', project: 'yappa' },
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
  stack: string[];
  points: string[]; // 결과 1줄 + 기술 1줄
  links?: Link[];
  shots?: Shot[]; // 없으면 화면 틀 자체를 그리지 않는다
  diagram?: string; // public/projects/<이 폴더>/arch.webp · flow.webp 가 있다 (tools/diagrams.mjs 로 만든다)
  portrait?: boolean; // 세로(모바일) 화면 — 큰 틀에 전부 나란히 세운다
  featured?: boolean; // 먼저 보여줄 프로젝트 — 라벨 없이 목록 앞쪽 그룹 + 큰 글자로만 구분
  layers: Layer[]; // 직접 맡은 범위 — 팀 프로젝트는 실제 맡은 칸만 켠다
  ai?: string; // AI 활용 한 줄 — 제품 안의 AI와 개발 도구로서의 AI를 숨기지 않고 적는다
  goal?: string; // 목표 — 왜 만들었고 무엇을 해내야 했는지 2–3줄. ** 사이는 강조색
  duties?: string[]; // 직접 한 일 2–3개. 있으면 points 대신 보인다. 한 줄 40자 안팎, 동사형 명사로 끝낸다
  result?: string; // 그 일로 나온 결과 한 줄
};

/** 아키텍처 · 유저 플로우 그림 두 장 */
export const diagramShots = (p: Project): Shot[] => p.diagram ? [
  { src: `/projects/${p.diagram}/arch.webp`, label: '아키텍처', fit: 'contain' },
  { src: `/projects/${p.diagram}/flow.webp`, label: '유저 플로우', fit: 'contain' },
] : [];

export const projects: Project[] = [
  {
    // 근거: github.com/SooHwanIT/capstone_team1 — README(인천대 IT 개발 진로캠프 캡스톤 1조), runs/scoreboard.md(v0–v25),
    // docs/최종보고서.md · 아키텍처_설계.md. 그림 두 장은 tools/capstone-figures.mjs 가 scoreboard.md 에서 만든다.
    id: 'agent',
    diagram: 'agent',
    name: '상담 AI 에이전트',
    summary: '이커머스 고객 상담 LLM 에이전트',
    period: '2026.11',
    kind: '팀',
    role: '아키텍처 설계 · 개발 전반, 업무 분배 · 3인 팀',
    layers: ['화면', '서버', 'AI'],
    featured: true,
    stack: ['Python', 'qwen2.5-14b', 'BM25 · bge-m3', 'Streamlit'],
    goal: '**작은 로컬 LLM**(Qwen2.5 14B) 하나로 실제 상담원 수준의 이커머스 고객 상담을 해내는 것이 목표였습니다. 모델을 키우는 대신 판단은 코드에 맡기고 검색 · 사실 검증을 붙여, 같은 모델로 **정답률 10% → 83–86%**를 만들었습니다.',
    duties: [
      'LLM은 의도 분류 · 답변 생성만, 조회 · 정책 판단은 코드로 처리하는 워크플로 설계',
      'BM25 + bge-m3 하이브리드 검색 기반 RAG 파이프라인 구축',
      '자동 평가 파이프라인 구축, 26개 버전 성능 비교',
    ],
    result: '정답률 10% → 83–86% · 보안 · 예외 테스트 19건 통과 · 평균 응답 5–6초',
    points: [
      '같은 LLM으로 정답률 10% → 83–86% · 보안 · 예외 질문 19/19 통과',
      '한 번에 한 가지씩 바꾸고 30문항 자동 평가 · 26개 버전 기록',
    ],
    ai: '구현에 AI 코딩 에이전트 활용, 기술 채택은 평가 결과를 기준으로 직접 결정',
    links: [{ label: 'GitHub', url: 'https://github.com/SooHwanIT/capstone_team1' }],
    shots: [
      { src: '/projects/agent/score.svg', label: '버전별 정답률', fit: 'contain' },
    ],
  },
  {
    id: 'safescan',
    diagram: 'safescan',
    name: 'SafeScan',
    summary: '오픈소스 보안 도구를 통합한 웹 취약점 점검 프레임워크',
    period: '2026.10',
    kind: '팀',
    role: '팀 리더 · 기획 · 핵심 개발 · 7인 팀',
    layers: ['화면', '서버', 'AI'],
    featured: true,
    stack: ['Node.js', 'React', 'MCP', 'Claude'],
    goal: '흩어져 있는 오픈소스 보안 도구(Semgrep · ZAP · Trivy 등)를 **하나의 플러그인 규격**으로 묶어, 명령 한 번으로 웹 서비스를 점검하는 도구를 만드는 과제였습니다. 1박 2일 안에 7명이 동시에 개발할 수 있는 구조가 필요했고, 찾은 이슈는 **Claude가 수정안**까지 제안하게 했습니다.',
    duties: [
      '플러그인 구조 설계, 점검 실행 엔진 · CLI 개발',
      '점검 실행 · 이슈 관리 대시보드 개발',
      'MCP 서버 개발로 Claude 연동, AI 코드 수정안 제안 기능 구현',
    ],
    result: '1박 2일 개발 · 테스트용 쇼핑몰에서 보안 이슈 85건 탐지 (38초)',
    points: [
      '보안 도구 7종을 한 화면에서 실행 · 이슈 관리 · AI 수정안',
      '1박 2일 해커톤 인기상(Techeer 멘토 평가)',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/2026-team-p/safescan' }],
    shots: [
      { src: '/projects/safescan/issues.webp', label: '이슈 관리' },
      { src: '/projects/safescan/result.webp', label: '점검 결과' },
      { src: '/projects/safescan/setup.webp', label: '점검 설정' },
    ],
  },
  {
    id: 'codin',
    diagram: 'codin',
    name: 'CodiN',
    summary: '인천대 정보기술대학 공식 커뮤니티 서비스',
    period: '2024.07 – 2025.09',
    kind: '팀',
    role: '프론트엔드 리드 · 7인 팀',
    layers: ['화면'],
    featured: true,
    stack: ['Next.js', 'TypeScript', 'FCM'],
    goal: '인천대 정보기술대학 학생들이 실제로 쓸 **공식 커뮤니티(SNS)**를 만드는 과제였습니다. 게시판 · 댓글 · 알림처럼 매일 쓰는 기능을 웹과 앱(WebView)에서 함께 제공해야 했고, 실사용자 50명의 피드백을 거쳐 **정보기술대학 전체에 배포**했습니다.',
    duties: [
      '프론트엔드 초기 세팅 · 프로젝트 구조 설계, PR 병합 관리',
      '메인 · 게시판 · 댓글 · 신고 · 마이페이지 UI 개발',
      'FCM 푸시 알림 연동, 게시글 로딩 UX 개선',
    ],
    result: '실사용자 50명 피드백 반영 후 정보기술대학 전체 배포',
    points: [
      '실사용자 50명 피드백 반영 후 정보기술대학 전체 배포',
      '메인 · 게시판 · 댓글 · 신고 · 마이페이지 · 알림 화면 담당',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/CodIN-INU' },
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
    diagram: 'attune',
    name: 'Attune',
    summary: '3D 아바타 기반 AI 심리 상담 서비스 · 졸업작품',
    period: '2025.07 – 2026.05',
    kind: '팀',
    // 원본: 4인(백엔드 2 · 프론트 1 · AI/ML 1). AI 모델은 AI/ML 팀원 담당 → 맡은 범위에서 AI 를 끈다
    role: '팀 리더 · 프론트엔드 전담 · 4인 팀',
    layers: ['화면'],
    featured: true,
    stack: ['React', 'Three.js', 'VRM', 'WebSocket'],
    goal: '말하면 표정과 목소리로 반응하는 **3D 아바타 심리 상담** 서비스입니다. 얼굴 · 음성 · 텍스트 감정을 함께 읽어 답에 반영하고, **CBT 5단계** 순서로 상담을 이어 가며, 답은 **3초 안에** 돌아와야 한다는 목표를 TDD 항목으로 세워 하나씩 검증했습니다.',
    duties: [
      '일정 · 업무 분배 관리, 유저 플로우 설계, TDD 도입',
      'Three.js(VRM) 기반 3D 아바타 표정 · 립싱크 · 애니메이션 구현',
      'WebSocket 실시간 음성 · 영상 전송, 연결 · 응답 시간 초과 처리',
    ],
    result: '11개월간 개발 · 서비스 배포 완료',
    points: [
      '말하면 3D 아바타가 자막 · 음성 · 립싱크로 실시간 응답',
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
    diagram: 'hangeoleum',
    name: '한걸음',
    summary: '가족 친목 모바일 앱',
    period: '2023',
    kind: '팀',
    role: '프론트엔드 개발 · 4인 팀',
    layers: ['화면', '앱'],
    stack: ['React Native', 'Axios'],
    goal: '대화가 줄어든 가족이 **매일 하나의 질문**에 답하며 서로를 알아 가게 하는 앱입니다. 서버가 GPT로 가족 맞춤 질문을 만들면, 앱에서 답을 나누고 편지 · 퀴즈 · 앨범으로 이어지도록 화면을 만들었습니다.',
    duties: [
      '메인 · Q&A · 편지 · 앨범 · 퀴즈 UI 개발',
      'API 계층 구성, 서버 GPT가 만든 오늘의 질문 · 가족 답변 화면 연동',
      '팀원 면담을 통한 발표 · 홍보 업무 재분배',
    ],
    result: 'COEX 최종 발표 14팀 중 현장 투표 2위',
    points: [
      '서버 GPT가 매일 만드는 가족 질문 · 답변 화면 개발',
      'COEX 14팀 최종 발표 · 현장 투표 2위 · 우수상',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/ForOneStep' }],
    // 2026.11 재정비 컷(remake/flat-ui, 서버가 죽어 mock 데이터) + 2023 현장 사진
    shots: [
      { src: '/projects/hangeoleum/한걸음 프론트 사진.webp', label: '2023 출품 화면', focus: '50% 50%' },
      { src: '/projects/hangeoleum/app-home.webp', label: '홈 · 오늘의 질문 (2026 재정비)', fit: 'contain' },
      { src: '/projects/hangeoleum/app-answers.webp', label: '가족 답 피드', fit: 'contain' },
      { src: '/projects/hangeoleum/app-quiz.webp', label: '가족 퀴즈 결과', fit: 'contain' },
      { src: '/projects/hangeoleum/한걸음 투표 사진.webp', label: 'COEX 현장 투표', focus: '50% 50%' },
      { src: '/projects/hangeoleum/한걸음 수상 사진.webp', label: '우수상 수상', focus: '50% 50%' },
      { src: '/projects/hangeoleum/한걸음 단체사진.webp', label: '팀', focus: '50% 50%' },
    ],
  },
  {
    id: 'meal',
    diagram: 'meal',
    name: '인천대 학식 앱',
    summary: '학식 메뉴 조회 앱 · 홈 화면 위젯',
    period: '2023 – 2026',
    kind: '개인',
    role: '1인 개발 · 기획부터 출시까지',
    layers: ['화면', '앱', '운영'],
    stack: ['React Native', 'Android Widget', 'Next.js'],
    goal: '학식 메뉴를 보려고 매번 학교 홈페이지를 여는 불편을 없애려고 만든 앱입니다. **홈 화면 위젯**만 봐도 오늘 메뉴가 보이는 것이 목표였고, 학교 사이트가 서버 크롤링을 막은 뒤에는 **기기가 직접 식단을 가져오는** 방식으로 바꿨습니다.',
    duties: [
      'Android 홈 화면 위젯 개발',
      '서버 크롤링 차단 이후 클라이언트 수집 방식으로 전환',
      '로컬 캐싱 적용으로 위젯 로딩 속도 개선',
    ],
    result: '앱 출시 · 다운로드 100+ · 에브리타임 좋아요 190',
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
    diagram: 'library-qr',
    name: '도서관 QR 앱',
    summary: '도서관 출입 QR 앱 · 홈 화면 위젯',
    period: '2024 – 2026',
    kind: '개인',
    role: '기획 · 앱 개발 · 출시 담당',
    layers: ['앱', '운영'],
    stack: ['React Native', 'Android Widget'],
    goal: '도서관에 들어갈 때마다 앱을 열고 로그인해 QR을 띄우던 **30초**를 줄이는 것이 목표였습니다. 에브리타임 수요조사로 필요를 확인한 뒤 **위젯을 누르면 바로 QR**이 뜨게 만들었고, QR API가 끊긴 뒤에는 기기에서 직접 만들도록 바꿨습니다.',
    duties: [
      '에브리타임 수요조사로 사용자 니즈 검증',
      'QR 생성 모듈(선배 개발)을 앱 · 홈 화면 위젯에 연동',
      'QR API 중단 이후 온디바이스 생성 방식으로 전환 (2026)',
    ],
    result: '출입 QR 준비 시간 30초 → 5초',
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
    diagram: 'halu',
    name: '하루 스튜디오',
    summary: '앱 7개를 개발하는 1인 앱 스튜디오',
    period: '2025.08 – 운영 중',
    kind: '개인',
    role: '1인 개발 · 기획부터 배포까지',
    layers: ['화면', '서버', '앱', '운영'],
    ai: '구현에 AI 코딩 에이전트 활용, 테스트 통과를 배포 조건으로 적용',
    // 하루타 백엔드 — Express+TS · Postgres · JWT/refresh · rate-limit · vitest+e2e · ci.yml,
    //       voca-halu src/worker.js — Workers AI TTS 3단계 대체 호출 · 엣지 캐시 30일 · Actions 배포
    stack: ['Express · TS', 'Cloudflare Workers', 'PostgreSQL', 'Capacitor'],
    goal: '혼자서 여러 앱을 **기획부터 출시 · 운영까지** 꾸준히 돌릴 수 있는 체계를 만드는 것이 목표였습니다. 앱마다 같은 백엔드 구조를 쓰고 테스트 · 빌드 · 서명 · Play 업로드까지 **자동화**해, 1인으로 앱 4개를 Play 비공개 테스트까지 올렸습니다.',
    duties: [
      '서비스 기획, 백엔드 API · DB 설계 (Express · PostgreSQL)',
      'CI 파이프라인 구축: 타입 검사 · 린트 · 테스트 · 빌드 자동화',
      '빌드 · 서명 · Play 업로드 배포 자동화 스크립트 개발',
    ],
    result: '하루타 가입 계정 41개 · 앱 4개 Play 비공개 테스트 · 자동 테스트 5,000+',
    points: [
      '하루타 웹 운영(가입 계정 41개) · 하루이 Windows 배포 · Play 비공개 테스트 4',
      '검사 → 빌드 → 서명 → Play 업로드 한 줄 출시 도구 제작 · 테스트 5,000+',
    ],
    links: [
      { label: '하루타', url: 'https://haluta.suhwanit.workers.dev' },
      { label: '포카보카', url: 'https://voca-halu.suhwanit.workers.dev' },
      { label: '포카보카 코드', url: 'https://github.com/SooHwanIT/voca-halu' },
    ],
    shots: [
      { src: '/projects/halu/10-widget-week.webp', label: '하루이 · 주간', fit: 'contain' },
      { src: '/projects/haluta/하루타 메인 사진.webp', label: '하루타 · 타자 연습' },
      { src: '/projects/halu/12-plate.webp', label: '하루이 · 위젯 모음', focus: '50% 50%' },
      { src: '/projects/halu/1-daily.webp', label: '하루이 · 오늘', fit: 'contain' },
      { src: '/projects/haluta/하루타 결과화면.webp', label: '하루타 · 결과 · 랭킹' },
    ],
  },
  {
    // 근거: 야파 저장소 README · docs/AI_RESEARCH.md · android-app/PIPELINE.md · docs/BACKUP.md (2026-11 기준).
    id: 'yappa',
    diagram: 'yappa',
    name: '야파 Yappa',
    summary: 'AI 캐릭터와 대화하는 영어 회화 앱',
    period: '2026.11 – 운영 중',
    kind: '개인',
    role: '1인 개발 · 기획부터 배포까지',
    layers: ['화면', '서버', 'AI', '앱', '운영'],
    ai: '구현에 AI 코딩 에이전트 활용, 게임 진행 구조와 모델 구성은 직접 설계',
    featured: true,
    stack: ['Gemini', 'Cloudflare Workers', 'Capacitor'],
    goal: 'AI 캐릭터 친구들과 **놀면서 영어 회화를 익히는** 앱입니다. 마피아 같은 다인 대화 게임에서 LLM이 진행까지 맡으면 게임이 멈춰 버려서, **진행은 서버 코드가, 대사만 LLM이** 맡는 구조로 바꾸는 것이 핵심 과제였습니다.',
    duties: [
      '게임 상태는 서버가 관리하고 LLM은 대사 생성만 담당하는 구조 설계',
      '기능별 LLM 모델 분리, 응답 지연 시 Fallback 모델 호출 구현',
      '사용자 · 기능별 LLM 비용 모니터링 대시보드 구축',
    ],
    result: '게임 진행 중단 오류 해결 · 게임 10종 · Play 비공개 테스트 제출',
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

/** 대표 프로젝트는 5개까지만(평가자는 적게, 깊게 본다). 이 순서로 맨 앞에 선다. */
const FEATURED_ORDER = ['codin', 'attune', 'agent', 'safescan', 'yappa'];
export const featuredProjects: Project[] = FEATURED_ORDER.map((id) => projects.find((x) => x.id === id)!).filter((x) => x?.featured);
export const otherProjects: Project[] = projects.filter((x) => !featuredProjects.includes(x));
// 탭에는 정체성(AI · 서버 · 출시)과 가까운 것만. Relia · 멀티 타이머 · 기타는 한 장 보기에만 남긴다.
const TAB_HIDDEN = ['relia', 'timer', 'etc'];
export const otherProjectsInTab: Project[] = otherProjects.filter((x) => !TAB_HIDDEN.includes(x.id));

export type Award = {
  prize: string;
  title: string;
  short: string; // 짧은 대회명
  year: string;
  note: string; // 한 줄 비고 (목록·상세 공통)
  host?: string; // 주최
  role?: string; // 내가 맡은 일. 확인된 것만 — 없으면 화면에 note 를 대신 보여준다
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
    note: '이커머스 상담 AI 에이전트 · 3인 팀',
    role: '설계 · 개발 전반 담당, 업무 분배 (3인 팀)',
    desc: [
      '모든 팀이 같은 AI 모델을 쓰는 조건에서 멘토 투표 1등',
      '정답률 10% → 83–86%, 26개 버전의 측정 기록을 모두 공개',
    ],
    image: '/projects/agent/score.svg',
    imageCaption: '정답률 변화(실측)',
  },
  {
    prize: '인기상',
    title: 'AI와 맞짱뜨는 밤 해커톤',
    short: 'AI와 맞짱뜨는 밤',
    year: '2026',
    note: '보안 자동 검사 도구 SafeScan',
    role: '팀 리더 · 기획 · 핵심 개발 (7인 팀)',
    host: '한국공학대 창업교육센터 · 인천대 대학일자리플러스센터',
    desc: [
      'Claude와 연결해 프로젝트의 보안 문제를 찾고 관리하는 SafeScan 개발',
      '전국 대학생 · 청년 대상 1박 2일 해커톤 · Techeer 멘토 평가로 수상',
    ],
    image: '/awards/AI와 맞짱뜨는 밤 인기상.webp',
    imageCaption: '시상 사진',
  },
  {
    prize: '인기상',
    title: '인천대학교 창의적 종합설계 경진대회',
    short: '창의적 종합설계 경진대회',
    year: '2026',
    note: '졸업작품 Attune',
    role: '팀 리더 · 프론트엔드 전담 (4인 팀)',
    host: '인천대학교',
    desc: [
      '말에 실시간으로 반응하는 3D 아바타 상담 화면 개발 · 현장 시연',
      '11개월간 팀 일정과 역할 분배 관리 · 관람객 투표로 수상',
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
    role: '프론트엔드 리드 · 메인, 게시판, 알림 담당 (7인 팀)',
    host: '인천대학교 정보기술대학',
    desc: [
      '메인 · 게시판 · 마이페이지 화면, FCM 푸시 알림 개발, 프론트엔드 초기 구성',
      '실사용자 50명 피드백을 반영해 정보기술대학 전체 배포',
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
    role: '개인 참가 · C++ 문제 풀이',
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
    role: '전공 교육과정 설계안 작성',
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
    role: '버그 탐색 · 재현 절차 보고서 작성',
    host: '인천대학교',
    desc: [
      '네트워크 요청을 분석하고 예외 값을 넣어 입력 검증 누락 · 계산 오류 발견',
      '버그마다 재현 방법 · 실제 동작과 기대 동작 · 심각도를 정리해 제출',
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
    role: '프론트엔드 담당 (4인 팀 · 1학년)',
    host: '인천대학교 정보기술대학',
    desc: [
      '가족 친목 앱 "한걸음"의 메인 · Q&A · 편지 · 앨범 · 퀴즈 화면 개발',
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
  venue: 'KSC 2025 학술대회 논문 · 제1저자',
  title: 'MLOps 환경에서 AI 데이터 및 모델 신뢰성 향상을 위한 블록체인 기술',
  lab: { name: '분산 웹 연구실 학부 연구생', org: '인천대 정보기술대학', period: '2025.07 – 2025.12' },
  points: [
    '연구 주제 선정, 시스템 설계 · 구현 · 실험, 논문 작성, 포스터 발표',
    '코드 · 파라미터 위변조를 탐지해 모델 등록을 차단하는 MLflow 연동 시스템 구현',
    '한국정보과학회 학술대회 논문 · DBpia 등록',
    '6개월간 주 2–3편 논문 읽기 · 매주 발표',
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
    sub: '1·2기 프론트엔드 운영진 · 멘토',
    period: '2024 – 2025',
    points: ['React 입문 세션 3회 구성 · 발표, 멘티 10명의 미니 프로젝트 코드 리뷰'],
  },
  {
    title: '교내 스터디 · 튜터링 리드',
    sub: '팀장 2회 · 튜터 · 멘토',
    period: '2023 – 2025',
    points: ['알고리즘(백발백준) · 웹(DevWeb) 스터디 개설과 운영, 네트워크 과목 주 1회 보충 수업'],
  },
  {
    title: '구름톤 유니브 4기',
    sub: '대학생 연합 해커톤 · 프론트엔드 담당',
    period: '2025',
    points: ['서버 완성 전 임시 데이터로 화면을 먼저 만들고 이후 API 연결'],
  },
];

export const teaching: Entry[] = [
  {
    title: '컴세바 프로그래밍 학원 강사',
    sub: '초 · 중 · 고 학생 누적 약 30명',
    period: '2026.04 – 2026.06',
    points: ['파이썬 · C언어 · 엔트리 · 정보처리기능사 수업', '학생별 이해 속도에 맞춰 수업 내용 조정'],
  },
  {
    title: '한국장학재단 재능봉사 캠프',
    sub: '인천대 COHO 팀 · 4회 참여 · 팀장 3회',
    period: '2024 하계 – 2025 동계',
    points: ['파이썬 · AI 기초 수업, 팀장으로 수업 준비 · 진행 업무를 멘토별로 분배', '선린인고 · 부천부곡중 · 경주예일고'],
  },
  {
    title: '인천 중·고교 진로 특강 멘토',
    sub: '8개교 컴퓨터공학 멘토',
    period: '2024 – 2025',
    points: ['자기 명함 웹페이지를 만들고 배포해 보는 수업 도구 개발', '5분 진로 검사 웹(45문항) 개발'],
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
