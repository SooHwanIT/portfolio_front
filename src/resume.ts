// ─────────────────────────────────────────────────────────────
// 이력서 — 직무를 한정하지 않는 개발자 이력서. 첫 쪽은 MLOps 인턴 지원을 기준으로 배치한다. A4 두 쪽.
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
  headline: '끝낼 때까지가 아니라, 될 때까지 합니다',
  intro:
    '상담 LLM 에이전트의 판단을 코드로 옮기고, 26개 버전을 직접 측정하며 고쳤습니다. AI 모델 위변조를 탐지하는 MLOps 시스템으로 제1저자 논문을 썼고, 개인 서비스의 배포와 운영까지 혼자 맡고 있습니다.',
  // 공개 사이트라 전화번호는 넣지 않는다 — PDF 를 낼 때만 직접 추가
  contact: ['ghks36912@naver.com', 'suhwan.me', 'github.com/SooHwanIT'],
  education: '인천대학교 컴퓨터공학부 재학 · 학점 4.08 / 4.5',
  facts: [
    { n: '10 → 86%', t: 'AI 상담 정답률' },
    { n: '제1저자', t: 'MLOps 학술대회 논문' },
    { n: '팀 리더 2회', t: '7인 해커톤 · 4인 졸업작품' },
    { n: '수상 8회', t: '1등 1 · 대상 1 포함' },
  ],
  projects: [
    {
      title: 'LLM 상담 에이전트 정답률 10% → 86% 개선',
      name: '이커머스 상담 에이전트',
      period: '2026.11',
      role: '3인 팀 · 설계 · 개발 전반',
      problem: '베이스라인(Naive RAG) 정답률 10% · 평가셋 30문항 기준',
      bullets: [
        '도구 호출과 환불 정책 판단을 코드로 분리하고 LLM은 의도 분류 · 답변 생성만 담당',
        '자동 평가 파이프라인을 구축해 26개 버전의 성능과 실패 유형을 기록 · 비교',
        'BM25 + bge-m3 하이브리드 검색 적용, Recall@3 77% → 87%',
      ],
      result: '정답률 83–86% · 평균 응답 시간 최대 11.2초 → 5–6초 · 캡스톤 1등',
      stack: 'Python · qwen2.5-14b · BM25 · bge-m3 · Streamlit',
      link: 'github.com/SooHwanIT/capstone_team1',
      ai: '구현에 AI 코딩 에이전트 활용, 기술 채택은 평가 결과를 기준으로 직접 결정',
    },
    {
      title: 'AI 모델 위변조를 탐지하는 MLOps 파이프라인 구현',
      name: 'MLOps 연구 · KSC 2025',
      period: '2025.07 – 2025.12',
      role: '학부 연구생 · 제1저자',
      problem: '코드 · 파라미터가 변경돼도 모델 등록 단계에서 검증할 수단이 부족',
      bullets: [
        'MLflow 파이프라인 단계별 데이터 · 코드 · 파라미터 해시를 블록체인에 기록',
        '스마트 컨트랙트로 기준 실행(Base Run)과 비교, 불일치 시 모델 등록 차단',
        '정상 재현 · 파라미터 변경 · 코드 변경 3개 시나리오로 검증',
      ],
      result: '변경된 모델의 등록 차단 확인 · 한국정보과학회 학술대회 논문',
      stack: 'Python · MLflow · 스마트 컨트랙트(Sepolia)',
    },
    {
      title: '기획부터 CI/CD까지 1인 서비스 개발 · 운영',
      name: '하루 스튜디오 · 야파',
      period: '2025.08 – 현재',
      role: '1인 · 기획, 설계, 운영',
      problem: 'LLM이 게임 진행까지 담당해 투표 단계에서 진행이 중단되는 문제 발생',
      bullets: [
        '게임 상태는 서버가 관리하도록 구조 변경, 응답 지연 시 Fallback 모델 호출',
        '타입 검사 · 테스트 · 빌드 CI 파이프라인과 앱 배포 자동화 스크립트 구축',
        '사용자 · 기능별 LLM 비용 모니터링 대시보드 구축',
      ],
      result: '진행 중단 오류 해결 · 하루타 실사용 계정 41개 · 앱 4개 Play 비공개 테스트',
      stack: 'Node.js · TypeScript · PostgreSQL · Docker · GitHub Actions · Cloudflare Workers',
      ai: '구현에 AI 코딩 에이전트 활용, 테스트 통과를 배포 조건으로 적용',
    },
    {
      title: '7인 팀을 이끌고 1박 2일 만에 개발한 보안 점검 도구',
      name: 'SafeScan',
      period: '2026.10',
      role: '7인 팀 · 팀 리더, 핵심 개발',
      bullets: [
        '팀원별 병렬 개발이 가능한 플러그인 구조 설계, 점검 실행 엔진 · CLI 개발',
        '점검 실행 · 이슈 관리 대시보드 개발, MCP 서버로 Claude 연동',
      ],
      result: '테스트용 쇼핑몰에서 보안 이슈 85건 탐지 (38초) · 해커톤 인기상',
      stack: 'Node.js · React · MCP',
      link: 'github.com/2026-team-p/safescan',
    },
    {
      title: '정보기술대학 공식 커뮤니티 서비스 배포',
      name: 'CodiN',
      period: '2025.08 – 2026.06',
      role: '7인 팀 · 프론트엔드 리드',
      bullets: [
        '프론트엔드 초기 세팅과 PR 병합 관리, 게시판 · 댓글 · 마이페이지 UI 개발',
        'FCM 푸시 알림 연동, 1.5–2초 걸리던 게시글 로딩의 UX 개선',
      ],
      result: '실사용자 50명 피드백 반영 후 전체 배포 · 개발대회 대상',
      stack: 'Next.js · TypeScript · FCM',
      link: 'github.com/CodIN-INU',
    },
    {
      title: '실시간 3D 아바타 AI 상담 서비스 개발',
      name: 'Attune · 졸업작품',
      period: '2025.07 – 2026.05',
      role: '4인 팀 · 리더, 프론트 전담',
      bullets: [
        'Three.js(VRM) 기반 3D 아바타 표정 · 립싱크 · 애니메이션 구현',
        'WebSocket 음성 · 영상 실시간 전송 · 시간 초과 처리, 11개월간 일정 · 업무 분배 관리',
      ],
      result: '서비스 배포 완료 · 창의적 종합설계 대회 인기상',
      stack: 'React · TypeScript · Three.js · WebSocket',
      link: 'github.com/SooHwanIT/Attune',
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
