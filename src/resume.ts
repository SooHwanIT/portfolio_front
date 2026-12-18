// ─────────────────────────────────────────────────────────────
// 이력서 — 특정 직무를 정하지 않은, 개발자 최수환을 알리는 기본 이력서. 순서는 사이트와 같다. A4 두 쪽.
// 특정 직무에 지원할 때는 이 파일을 바탕으로 그 직무 전용 이력서를 따로 만든다.
// 규칙: 제목은 프로젝트 이름이 아니라 해낸 일. 문제 → 한 일(최대 3줄) → 결과. 한 줄에 한 가지만.
// 근거: capstone_team1 · yappa · 하루타 · Attune · safescan 저장소, KSC 2025 포스터.
// ─────────────────────────────────────────────────────────────

export type ResumeProject = {
  title: string; // 해낸 일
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
    '최근에는 로컬 LLM 상담 에이전트를 평가 결과에 따라 개선하는 일과 MLOps 위변조 탐지 연구를 했습니다.',
  ],
  projects: [
    {
      title: '학생 50명이 먼저 써 본 단과대 공식 커뮤니티, 정보기술대학 전체 배포',
      name: 'CodiN',
      period: '2025.08 – 2026.06',
      role: '7인 팀 · 프론트엔드 리드',
      problem: '게시판 · 댓글 · 알림을 웹과 앱(WebView)에서 한 화면으로 제공해야 하는 과제',
      bullets: [
        '프론트엔드 초기 세팅과 프로젝트 구조 설계, 팀원 PR 병합 관리',
        '메인 · 게시판 · 댓글 · 신고 · 마이페이지 UI 개발, 웹 화면을 앱 WebView에서 그대로 사용',
        'FCM 푸시 알림 연동, 1.5–2초 걸리던 게시글 로딩의 UX 개선',
      ],
      result: '실사용자 50명 피드백 반영 후 전체 배포 · 정보기술대학 SNS 개발대회 대상',
      stack: 'Next.js · TypeScript · React Query · FCM',
      link: 'github.com/CodIN-INU',
    },
    {
      title: '말에 실시간으로 반응하는 3D 아바타 상담 서비스, 11개월 팀 리드',
      name: 'Attune · 졸업작품',
      period: '2025.07 – 2026.05',
      role: '4인 팀 · 리더, 프론트엔드 전담',
      problem: '얼굴 · 음성 · 텍스트 감정을 함께 읽고, 3초 안에 답해야 하는 실시간 상담',
      bullets: [
        '일정 · 업무 분배를 맡고, 목표를 TDD 항목으로 나눠 기능마다 검증',
        'Three.js(VRM)로 3D 아바타의 표정 · 립싱크 · 애니메이션 구현',
        'WebSocket 한 연결로 음성 · 영상 전송과 단계별 응답 처리, 연결 · 응답 시간 초과 대응',
      ],
      result: '서비스 배포 완료 · 창의적 종합설계 대회 인기상',
      stack: 'React · TypeScript · Three.js · WebSocket',
      link: 'github.com/SooHwanIT/Attune',
    },
    {
      title: '작은 로컬 LLM 하나로 상담 정답률 10% → 86%',
      name: '이커머스 상담 에이전트',
      period: '2026.11',
      role: '3인 팀 · 설계 · 개발 전반',
      problem: 'Qwen2.5 14B 베이스라인(Naive RAG) 정답률 10% · 평가셋 30문항 기준',
      bullets: [
        '도구 호출 · 환불 정책 판단은 코드로 옮기고, LLM은 의도 분류 · 답변 생성만 맡도록 분리',
        '자동 평가 파이프라인으로 26개 버전의 정답률 · 실패 유형을 기록하고, 다음 개선을 결정',
        'BM25 + bge-m3 하이브리드 검색으로 Recall@3 77% → 87%',
      ],
      result: '정답률 83–86% · 평균 응답 시간 최대 11.2초 → 5–6초 · 캡스톤 1등',
      stack: 'Python · qwen2.5-14b · BM25 · bge-m3 · Streamlit',
      link: 'github.com/SooHwanIT/capstone_team1',
      ai: '구현에 AI 코딩 에이전트 활용, 기술 채택은 평가 결과를 기준으로 직접 결정',
    },
    {
      title: '바뀐 모델은 등록되지 않게, 블록체인 기반 MLOps 위변조 탐지',
      name: 'MLOps 연구 · KSC 2025',
      period: '2025.07 – 2025.12',
      role: '학부 연구생 · 제1저자',
      problem: '데이터 · 코드 · 파라미터가 바뀌어도 모델 등록 단계에서 알아챌 수단이 없음',
      bullets: [
        'MLflow 파이프라인 단계마다 데이터 · 코드 · 파라미터 해시를 블록체인에 기록',
        '스마트 컨트랙트가 기준 실행(Base Run)과 비교해, 다르면 모델 등록을 차단',
        '정상 재현 · 파라미터 변경 · 코드 변경 3개 시나리오로 동작 검증',
      ],
      result: '변경된 모델의 등록 차단 확인 · 한국정보과학회 학술대회 제1저자 논문',
      stack: 'Python · MLflow · 스마트 컨트랙트(Sepolia)',
    },
    {
      title: '보안 도구 7종을 플러그인 하나의 규격으로, 7인 팀 1박 2일 완성',
      name: 'SafeScan',
      period: '2026.10',
      role: '7인 팀 · 팀 리더, 핵심 개발',
      bullets: [
        '7명이 동시에 개발할 수 있도록 플러그인 규격 · 점검 실행 엔진 · CLI 설계',
        '점검 · 이슈 관리 대시보드 개발, MCP 서버로 Claude가 수정안을 쓰도록 연동',
      ],
      result: '테스트용 쇼핑몰에서 보안 이슈 85건 탐지 (38초) · 해커톤 인기상',
      stack: 'Node.js · React · MCP',
      link: 'github.com/2026-team-p/safescan',
    },
    {
      title: '혼자서 앱 4개를 Play 비공개 테스트까지, 빌드 · 배포 자동화',
      name: '하루 스튜디오 · 야파',
      period: '2025.08 – 현재',
      role: '1인 · 기획, 설계, 운영',
      problem: 'LLM이 게임 진행까지 맡아 투표 단계에서 게임이 멈추는 문제',
      bullets: [
        '게임 진행은 서버 코드가, LLM은 대사만 맡도록 구조 변경, 응답 지연 시 다음 모델 호출',
        '타입 검사 · 테스트 · 빌드 CI와 서명 확인 · Play 업로드 자동화 스크립트 구축',
        '사용자 · 기능별 LLM 비용 모니터링 대시보드 구축',
      ],
      result: '진행 중단 오류 해결 · 하루타 실사용 계정 41개 · 앱 4개 Play 비공개 테스트',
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
    { year: '2026', prize: '인기상', name: '창의적 종합설계 대회' },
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
