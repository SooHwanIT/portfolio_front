// ─────────────────────────────────────────────────────────────
// 이력서 — 특정 직무를 정하지 않은, 개발자 최수환을 알리는 기본 이력서. 순서는 사이트와 같다. A4 두 쪽.
// 특정 직무에 지원할 때는 이 파일을 바탕으로 그 직무 전용 이력서를 따로 만든다.
// 규칙: 제목은 개발자가 아니어도 무엇을 만들었는지 알 수 있게, 기술 용어는 그 아래 줄이나 괄호에. 문제 → 한 일(최대 3줄) → 결과. 한 줄에 한 가지만.
// 근거: capstone_team1 · yappa · 하루타 · Attune · safescan 저장소, KSC 2025 포스터.
// ─────────────────────────────────────────────────────────────

export type ResumeProject = {
  title: string; // 무엇을 만들었나 — 누구나 알 수 있는 말로
  name: string;
  period: string;
  role: string;
  problem?: string;
  bullets: string[];
  result: string;
  stack: string;
  link?: string;
  ai?: string; // AI 코딩 도구 사용을 숨기지 않는다
};

export const resume = {
  name: '최수환',
  role: '소프트웨어 개발자',
  // 공개 사이트라 전화번호 · 사진은 넣지 않는다 — 제출용 PDF 는 tools/resume-pdf.mjs 가
  // docs/private.json 의 번호와 docs/photo.jpg 를 넣어 만든다
  email: 'ghks36912@naver.com',
  links: ['suhwan.me', 'github.com/SooHwanIT'],
  education: '인천대학교 컴퓨터공학부 · 2027.02 졸업 예정 · 학점 4.08 / 4.5',
  // 소개 — 꾸미는 말 없이, 해 온 일만 담담하게
  profile: [
    '웹 · 앱 서비스를 기획부터 배포 · 운영까지 맡아 왔습니다.',
    '팀에서는 프론트엔드 리드와 팀 리더를 맡아 구조와 일정을 정했고, 혼자서는 앱 4개의 빌드 · 배포를 자동화해 운영하고 있습니다.',
    '최근에는 쇼핑몰 상담 AI를 만들어 정답률을 높이는 일과, AI 모델이 몰래 바뀌었는지 찾아내는 연구를 했습니다.',
  ],
  projects: [
    {
      title: '학생 50명이 먼저 써 본 단과대 공식 커뮤니티, 정보기술대학 전체 배포',
      name: 'CodiN',
      period: '2024.07 – 2025.09',
      role: '7인 팀 · 프론트엔드 리드',
      problem: '게시판 · 댓글 · 알림을 웹과 앱에서 똑같이 제공해야 하는 과제',
      bullets: [
        '프론트엔드 기본 구조 설계, 팀원 코드 병합(PR) 관리',
        '메인 · 게시판 · 댓글 · 신고 · 마이페이지 화면 개발, 앱에서도 같은 웹 화면 사용(WebView)',
        '휴대폰 푸시 알림(FCM) 연동, 1.5–2초 걸리던 게시글 로딩의 UX 개선',
      ],
      result: '실사용자 50명 피드백 반영 후 전체 배포 · 정보기술대학 SNS 개발대회 대상',
      stack: 'Next.js · TypeScript · React Query · FCM',
      link: 'github.com/CodIN-INU',
    },
    {
      title: '3D 캐릭터와 말로 대화하는 AI 심리 상담 웹, 11개월 팀 리드',
      name: 'Attune · 졸업작품',
      period: '2025.07 – 2026.05',
      role: '4인 팀 · 리더, 프론트엔드 전담',
      problem: '표정 · 목소리 · 말의 감정을 함께 읽고, 3초 안에 답해야 하는 과제',
      bullets: [
        '일정과 업무 분배, 기능마다 목표를 테스트로 정해 두고 확인하는 방식(TDD) 도입',
        '3D 캐릭터의 표정 · 입 모양 · 움직임 구현 (Three.js)',
        '음성 · 영상을 실시간으로 주고받는 화면 개발(WebSocket), 연결이 끊기거나 늦을 때의 처리',
      ],
      result: '개발 · 배포 (현재 운영 종료) · 창의적 종합설계 경진대회 인기상',
      stack: 'React · TypeScript · Three.js · WebSocket',
      link: 'github.com/SooHwanIT/Attune',
    },
    {
      title: '쇼핑몰 고객 문의에 답하는 상담 AI, 정답률 10% → 86%',
      name: '상담 AI 에이전트',
      period: '2026.11',
      role: '3인 팀 · AI 설계와 개발 담당',
      problem: '작은 AI 모델(Qwen2.5 14B)에 그대로 맡기면 30문항 중 10%만 맞히는 문제',
      bullets: [
        '주문 조회 · 환불 판단은 코드가, 문의 이해 · 답변 작성은 AI가 맡도록 구조 설계',
        '팀원이 만든 시험 문장과 QA 결과를 반영하며, 자동 평가 도구로 26개 버전 비교',
        '알맞은 안내 문서를 찾아내는 비율 77% → 87%로 개선 (BM25 + bge-m3 검색)',
      ],
      result: '정답률 83–86% · 평균 응답 시간 최대 11.2초 → 5–6초 · 캡스톤 1등',
      stack: 'Python · qwen2.5-14b · BM25 · bge-m3 · Streamlit',
      link: 'github.com/SooHwanIT/capstone_team1',
      ai: '구현에 AI 코딩 에이전트 활용, 기술 채택은 평가 결과를 기준으로 직접 결정',
    },
    {
      title: 'AI 모델이 몰래 바뀌었는지 찾아내는 연구',
      name: 'MLOps 연구 · KSC 2025',
      period: '2025.07 – 2025.12',
      role: '학부 연구생 · 제1저자',
      problem: '학습 데이터나 코드가 바뀌어도, 모델을 등록할 때 알아챌 방법이 없는 문제',
      bullets: [
        '모델을 만드는 단계(MLflow)마다 데이터 · 코드 · 설정값의 해시를 블록체인에 기록',
        '처음 기록과 비교해 하나라도 다르면 모델 등록을 자동으로 차단 (스마트 컨트랙트)',
        '그대로 재현 · 설정값 변경 · 코드 변경, 세 가지 상황으로 동작 검증',
      ],
      result: '변경된 모델의 등록 차단 확인 · 한국정보과학회 학술대회 제1저자 논문',
      stack: 'Python · MLflow · 스마트 컨트랙트(Sepolia)',
    },
    {
      title: '웹사이트의 보안 문제를 한 번에 찾아 주는 도구',
      name: 'SafeScan',
      period: '2026.10',
      role: '7인 팀 · 팀 리더, 핵심 구조 개발',
      problem: '보안 도구마다 실행 방법과 결과 형식이 달라, 함께 쓰기 어려운 문제',
      bullets: [
        '어떤 보안 도구든 모듈로 붙일 수 있는 핵심 구조 개발 (모듈 규격 · 실행 엔진 · CLI)',
        '팀원들이 이 구조 위에서 각자 모듈을 개발해, 1박 2일 만에 점검 모듈 7종 완성',
        '점검 결과를 관리하는 대시보드, Claude가 수정안을 쓰는 기능(MCP) 개발',
      ],
      result: '테스트용 쇼핑몰에서 보안 이슈 85건 탐지 (38초) · 해커톤 인기상',
      stack: 'Node.js · React · MCP',
      link: 'github.com/2026-team-p/safescan',
    },
    {
      title: '혼자 만드는 앱 4개, 검사부터 스토어 업로드까지 자동화',
      name: '하루 스튜디오 · 야파',
      period: '2025.08 – 현재',
      role: '1인 · 기획, 설계, 운영',
      problem: '영어 회화 앱 야파에서, AI가 게임 진행까지 맡자 게임이 중간에 멈추는 문제',
      bullets: [
        '게임 진행은 서버 코드가, AI는 대사만 맡도록 변경, 응답이 늦으면 다음 모델 호출',
        '타입 검사 · 테스트 · 빌드 CI와 Google Play 업로드까지 이어지는 배포 스크립트 개발',
        '누가 어떤 기능에서 얼마를 썼는지 보는 AI 비용 대시보드 구축',
      ],
      result: '게임 멈춤 해결 · 타자 웹 하루타 가입 계정 41개 · 앱 4개 Play 비공개 테스트',
      stack: 'Node.js · TypeScript · PostgreSQL · Docker · GitHub Actions · Cloudflare Workers',
      ai: '구현에 AI 코딩 에이전트 활용, 테스트 통과를 배포 조건으로 적용',
    },
  ] as ResumeProject[],
  others: [
    { name: '도서관 QR 앱', note: '출입 QR 준비 시간 30초 → 5초 · 기획, 앱 개발, 출시' },
    { name: '인천대 학식 앱', note: '다운로드 100+ · 에브리타임 좋아요 190 · 1인 개발, 출시' },
    { name: '한걸음', note: '가족 친목 앱 · COEX 14팀 중 현장 투표 2위 · 1학년 때 프론트엔드 담당' },
  ],
  awards: [
    { year: '2026', prize: '1등', name: 'IT 개발 진로캠프 캡스톤' },
    { year: '2026', prize: '인기상', name: 'AI와 맞짱뜨는 밤 해커톤 (교외)' },
    { year: '2026', prize: '인기상', name: '창의적 종합설계 경진대회' },
    { year: '2025', prize: '대상', name: '정보기술대학 SNS 개발대회' },
    { year: '2025', prize: '동상', name: 'INU CODE FESTIVAL' },
    { year: '2024', prize: '우수상', name: '학생설계융합전공 공모전' },
    { year: '2024', prize: '우수상', name: 'AI 학생지원 시스템 버그 찾기' },
    { year: '2023', prize: '우수상', name: '정보기술대학 SW 경진대회' },
  ],
  activities: [
    { period: '2026', name: '컴세바 프로그래밍 학원 강사', note: '파이썬 · C언어 · 정보처리기능사 등, 누적 약 30명' },
    { period: '2024 – 2025', name: 'GDG on Campus INU 운영진', note: 'React 세션 3회 발표, 멘티 10명 코드 리뷰' },
    { period: '2024 – 2025', name: '재능봉사 캠프 · 진로 특강', note: '캠프 4회 중 팀장 3회, 중 · 고교 8곳 특강' },
    { period: '2025', name: '구름톤 유니브 4기', note: '프론트엔드 담당' },
  ],
  skills: [
    { k: 'Language', v: 'Python · TypeScript · JavaScript · C++' },
    { k: 'AI · MLOps', v: 'MLflow · RAG · LLM Evaluation · Smart Contract' },
    { k: 'Backend', v: 'Node.js · Express · PostgreSQL · WebSocket' },
    { k: 'DevOps', v: 'Docker · GitHub Actions · Cloudflare Workers · Vercel' },
    { k: 'Frontend · App', v: 'React · Next.js · Three.js · React Native' },
  ],
};
