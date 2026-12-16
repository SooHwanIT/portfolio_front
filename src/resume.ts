// ─────────────────────────────────────────────────────────────
// 이력서 — 대기업 IT 풀스택 + AX 지원용. A4 두 쪽.
// 문장 규칙: 개조식 · 명사형 끝맺음 · 숫자 먼저. "~했습니다 / ~를 통해 / 다양한" 같은 서술어 금지.
// 근거: capstone_team1 · yappa · 하루타 · voca-halu · Attune 저장소, 마스터문서 v3.
// ─────────────────────────────────────────────────────────────

export type ResumeProject = {
  name: string;
  period: string;
  team: string; // 인원 · 역할
  stack: string;
  bullets: string[];
  link?: string;
  ai?: string; // AI 가 한 일과 직접 판단한 일 — SK AX · KT 가 따로 묻는 항목
};

export const resume = {
  name: '최수환',
  role: '풀스택 · AX 개발자',
  // 한 줄 소개: 캡스톤(LLM 은 두 곳만)과 야파(규칙은 서버)에 공통된 판단
  line: 'AI와 코드의 역할을 나누는 풀스택 개발자',
  // 공개 사이트라 전화번호는 넣지 않는다 — PDF 를 낼 때만 직접 추가
  contact: ['ghks36912@naver.com', 'github.com/SooHwanIT'],
  education: {
    school: '인천대학교 컴퓨터공학부',
    status: '재학',
    gpa: '4.08 / 4.5',
  },
  summary: [
    'LLM 상담 에이전트 정답률 10% → 86% · 진로캠프 캡스톤 1등',
    '서버 · 앱 · 출시 1인 운영: 야파(AI 다인 대화 서버), 하루타(Express · Postgres · CI)',
    '팀 리더: SafeScan 7인(해커톤 인기상) · Attune 4인(인기상) / 프론트엔드 리드: CodiN 전교 배포(대상)',
  ],
  projects: [
    {
      name: '상담 AI 에이전트',
      period: '2026.11',
      team: '3인 · 설계 · 개발 전반 담당 · 업무 분배 · 진로캠프 캡스톤 1등',
      stack: 'Python · qwen2.5-14b · BM25 · bge-m3 · Streamlit',
      bullets: [
        '공개 평가 30문항 정답률 10% → 83–86%: 26개 버전 실측',
        'LLM 역할을 의도 분류 · 문장 작성으로 축소, 판단 · 검색 · 검증 · 보안은 코드로 이관',
        'BM25 형태소 + bge-m3 하이브리드 검색(RRF): 구어체 질문 정답 문서 R@3 77 → 87%',
        '입력 · 문서 · 출력 보안 가드: 보안 · 예외 질문 19/19, 미승인 문서 노출 0건',
        '평균 응답 11.2초 → 5–6초, 토큰 34% 절감',
        '평가 러너 · 점수판 자동 갱신 · 실패 자동 분류, 효과 없던 실험 2건(v15 · v20) 기각 사유 기록',
      ],
      ai: '구현은 AI 코딩 에이전트, 실험 채택 · 기각은 측정값으로 직접 판단',
      link: 'github.com/SooHwanIT/capstone_team1',
    },
    {
      name: '야파 Yappa · AI 친구들과 영어 회화',
      period: '2026.11 –',
      team: '1인',
      stack: 'Node.js · Gemini · Capacitor · Cloudflare Workers',
      bullets: [
        'AI 3명과 마피아 · 단톡: 규칙 · 차례 · 점수는 서버, AI 는 턴별 지시만 → 투표 단계 멈춤 해결',
        '기능별 모델 분리(텍스트 · 음성 합성 · 실시간 음성 · 임베딩), 지연 시 다음 모델 동시 호출',
        '틀린 문장 교정 · 간격 복습, 캐릭터별 장기 기억(임베딩 검색)',
        '사용자 · 기능별 AI 비용 관리 화면, Play 비공개 테스트 제출',
      ],
      ai: '구현은 AI 코딩 에이전트, 게임 진행 구조 · 모델 배치는 직접 설계',
    },
    {
      name: 'SafeScan · AI 연동 웹 보안 자동 검사 도구',
      period: '2026.10',
      team: '7인 · 팀 리더 · 기획 · 핵심 개발 · 해커톤 인기상',
      stack: 'Node.js · React · MCP · Claude',
      bullets: [
        '팀원이 검사 기능을 나눠 만들 수 있는 공통 모듈 구조 · 실행기 · 명령줄 도구 개발',
        '검사 실행 · 문제 관리 · 기록 비교 대시보드, Claude 연결(MCP)로 AI 수정안 제출',
        '결과: 1박 2일에 완성, 예제 쇼핑몰에서 검사 7종으로 문제 85건을 38초에 발견',
      ],
      link: 'github.com/2026-team-p/safescan',
    },
    {
      name: 'CodiN · 인천대 정보기술대학 공식 SNS',
      period: '2025.08 – 2026.06',
      team: '7인 · 프론트엔드 리드',
      stack: 'Next.js · TypeScript · FCM',
      bullets: [
        '프론트엔드 프로젝트 초기 구성 · 폴더 구조 정리 · 팀원 PR 병합',
        '메인 · 게시판 · 글쓰기 · 댓글 · 신고 · 마이페이지 화면 개발',
        '푸시 알림(FCM) 연동, 게시글 로딩 1.5–2초 구간 체감 속도 개선',
        '결과: 실사용자 50명 피드백 반영 후 정보기술대학 전교 배포, SNS 개발대회 대상',
      ],
      link: 'codin.inu.ac.kr',
    },
    {
      name: 'Attune · 3D 아바타 AI 심리 상담 (졸업작품)',
      period: '2025.07 – 2026.05',
      team: '4인(AI 1 · 백엔드 2 · 프론트엔드 1) · 팀 리더 · 프론트엔드 전담',
      stack: 'React · TypeScript · Three.js(VRM) · WebSocket',
      bullets: [
        '감정 분석 결과로 3D 아바타 표정 · 시선 실시간 제어',
        '상담 WebSocket 연결 · 재연결 · 세션 관리, 인증 · 상담 API 연동, 단위 테스트 13개(vitest)',
        '팀 리더: 사용자 흐름 정리 · TDD 도입 · 역할 분배 · 11개월 일정 관리',
        '결과: 11개월 만에 배포 완료, 창의적 종합설계 인기상',
      ],
      link: 'github.com/SooHwanIT/Attune',
    },
    {
      name: '하루 스튜디오 · 1인 앱 스튜디오',
      period: '2025.08 –',
      team: '1인 · AI 에이전트 운용',
      stack: 'Express · TypeScript · Postgres · Cloudflare Workers · Capacitor',
      bullets: [
        '하루타 백엔드: JWT · refresh 토큰 · rate limit, 단위 + e2e 테스트, CI(타입 검사 → 린트 → 테스트 → 빌드)',
        '포카보카: Workers AI 음성 합성 3단계 대체 호출 · 엣지 캐시 30일, 예문 그림 17,524장 자동 생성',
        '검사 → 빌드 → 서명 → Play 업로드 출시 도구 · 하루타 실계정 41 · Play 비공개 테스트 4',
      ],
      ai: '구현은 AI 코딩 에이전트, 테스트 · CI 통과를 출시 조건으로 고정',
    },
  ] as ResumeProject[],
  others: [
    { name: '인천대 학식 앱', note: '1인 기획 · 개발 · 출시 · React Native · 안드로이드 홈 위젯 · 다운로드 100+ · 에브리타임 좋아요 190' },
    { name: '도서관 QR 위젯', note: '기획 · 앱 개발 · 출시 담당 · React Native · 입장 QR 발급 30초 → 5초' },
    { name: '한걸음', note: 'React Native · GPT API · COEX 14팀 현장 투표 2위 · 콘테SW트 우수상' },
  ],
  awards: [
    { year: '2026', name: '인천대 IT 개발 진로캠프 캡스톤', prize: '1등', scope: '교내' },
    { year: '2026', name: 'AI와 맞짱뜨는 밤 해커톤 (한국공학대 · 인천대)', prize: '인기상', scope: '교외' },
    { year: '2026', name: '창의적 종합설계 대회 · Attune', prize: '인기상', scope: '교내' },
    { year: '2025', name: '정보기술대학 SNS(CodiN) 개발대회', prize: '대상', scope: '교내' },
    { year: '2025', name: 'INU CODE FESTIVAL', prize: '동상', scope: '교내' },
    { year: '2024', name: '학생설계융합전공 설계 공모전', prize: '우수상', scope: '교내' },
    { year: '2024', name: 'AI 학생지원 시스템 버그 찾기 대회', prize: '우수상', scope: '교내' },
    { year: '2023', name: '정보기술대학 SW 경진대회(콘테SW트) · 한걸음', prize: '우수상', scope: '교내' },
  ],
  research: [
    'KSC 2025(한국정보과학회) 학술대회 논문 · 제1저자 · DBpia 등록: MLOps 환경 AI 데이터 · 모델 신뢰성 향상을 위한 블록체인',
    '분산 웹 연구실 학부 연구생 · 2025.07 – 2025.12',
  ],
  activities: [
    'GDG on Campus INU 1 · 2기 프론트엔드 코어: React 멘토링 10명 · 온보딩 세션 발표',
    '구름톤 유니브 4기(미르미): 프론트엔드 담당',
    '교내 스터디 팀장: 백발백준(2023) · DevWeb(2024)',
  ],
  teaching: [
    '한국장학재단 재능봉사 캠프 4회 · 팀장 3회: 중 · 고교 파이썬 기초 · AI 개론',
    '인천 중 · 고교 진로 특강 8개교: AI 명함 생성 · S3 배포 체험 도구, 5분 진로 검사 웹 직접 개발',
    '컴세바 프로그래밍 학원 강사 · 2026.04 – 06: 파이썬 · C언어 · 엔트리 · 정보처리기능사, 누적 약 30명',
  ],
  skills: [
    { k: '백엔드', v: 'Node.js · Express · Python · Postgres · MongoDB · WebSocket · SSE' },
    { k: 'AI', v: 'LLM 워크플로 · RAG(BM25 · 임베딩) · 평가 자동화 · Gemini · Workers AI' },
    { k: '프론트', v: 'React · Next.js · TypeScript · Three.js' },
    { k: '모바일', v: 'React Native · 안드로이드 위젯(Java · Kotlin) · Capacitor' },
    { k: '인프라', v: 'Cloudflare Workers · Docker · GitHub Actions · Vercel' },
  ],
};
