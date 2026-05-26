// ─────────────────────────────────────────────────────────────────────────────
// ModalContentRenderer — 모달 상세 내용 관리
//
// 📌 수정 방법:
//   1. 아래 MODAL_CONTENTS 객체에서 수정하고 싶은 ID를 찾으세요.
//   2. 해당 함수 내부의 JSX를 자유롭게 수정하세요.
//   3. MSection, MCode, MTable, MQuote, MTag, MImage, MImageRow 헬퍼를 활용하세요.
//
// 이미지 경로: /projects/attune/ · /projects/etyvoca/ · /projects/haluta/
//              /projects/relia/ · /projects/hangeoleum/ · /projects/library-qr/
//              /awards/ · /activities/gdg/ · /activities/mentoring/ · /activities/conference/
// ─────────────────────────────────────────────────────────────────────────────

import type { JSX } from 'react';
import { MSection, MCode, MTable, MQuote, MTag, MBadge, MImage, MImageRow } from './Modal';

type ContentMap = Record<string, () => JSX.Element>;

// ─── Helper: Modal Header ─────────────────────────────────────────────────────
function MHeader({
  title,
  subtitle,
  period,
  award,
  accent = '#00e5ff',
  tags = [],
}: {
  title: string;
  subtitle: string;
  period?: string;
  award?: string;
  accent?: string;
  tags?: string[];
}) {
  return (
    <div className="mb-8 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          {award && <MBadge accent="#f59e0b">{award}</MBadge>}
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: accent }}>
            {title}
          </h2>
          <p className="text-white/60 mt-2 max-w-[60ch]">{subtitle}</p>
        </div>
        {period && (
          <span className="font-mono text-xs text-white/30 mt-1 shrink-0">{period}</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map((t) => (
          <MTag key={t}>{t}</MTag>
        ))}
      </div>
    </div>
  );
}

// ─── MODAL_CONTENTS ───────────────────────────────────────────────────────────
const MODAL_CONTENTS: ContentMap = {

  // ──────────────────────────────────────────────────────────────────────────
  '01_CodiN': () => (
    <article>
      <MHeader
        title="CodiN"
        subtitle="인천대 정보기술대학 공식 SNS"
        period="2025.08 – 2026.06"
        award="SNS 개발대회 대상"
        accent="#00e5ff"
        tags={['React', 'Next.js', 'TypeScript', 'FCM', 'SSR']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        공지 하나를 확인하려고 에브리타임, 학교 홈페이지, 카카오톡 단체방을 순서대로 켰다.
        세 개 다 확인하고 나서야 "아, 오늘 휴강이구나"를 알게 되는 날들이 반복됐다.
        이걸 묶는 서비스를 누가 만들지 않을까 기다리다가, 직접 만들기로 했다.
      </p>

      <MSection title="내가 맡은 부분">
        <MTable
          rows={[
            ['프론트엔드', '2인 (본인 포함)'],
            ['백엔드', '3인'],
            ['디자인', '1인'],
            ['PM', '1인'],
          ]}
        />
        <p className="mt-2">
          메인 피드, 게시판, 알림 화면을 담당했다. 디자이너 산출물을 컴포넌트 단위로 번역하는
          시스템을 초기에 잡아두지 않으면 7인 팀이 동시에 작업할 때 충돌이 일어난다.
          이 구조를 먼저 설계하고, 타 파트와의 API 연동 협의도 직접 챙겼다.
        </p>
      </MSection>

      <MSection title="Next.js를 고른 이유는 하나였다">
        <p>
          SNS 게시글 URL은 외부에 공유된다. 공유된 링크를 클릭했을 때 빈 화면이 먼저 뜨면 안 된다.
          <strong className="text-white/80"> SEO와 초기 렌더링 속도</strong> — 이 두 조건이 Next.js SSR을 선택하게 했다.
          TypeScript는 7인이 동시에 컴포넌트를 작성하는 환경에서 타입 불일치 버그를 사전에 차단하기 위해 도입했다.
          실제로 팀 작업 중반쯤 TypeScript가 잡아준 인터페이스 불일치가 세 건 있었다.
        </p>
      </MSection>

      <MSection title="2년 전에 실패했던 그 기능">
        <p>
          한걸음 프로젝트(2023)에서 FCM 연동을 끝내 완성하지 못했다.
          서비스 워커 등록 순서와 Firebase 초기화 타이밍을 잘못 이해한 게 원인이었는데,
          당시에는 그걸 몰랐다. 2년이 지나 CodiN에서 같은 기능을 구현할 때,
          과거의 실패 원인을 정확히 알고 있었기에 같은 자리에서 막히지 않았다.
        </p>
        <MCode>{`// 서비스 워커 등록 → Firebase 초기화 → getToken 순서 보장
// 이 순서를 놓쳤던 게 2년 전 실패의 원인이었다`}</MCode>
      </MSection>

      <MSection title="1.5초 딜레이, 코드 말고 UX로 풀었다">
        <p>
          실사용자 50인 피드백 세션에서 게시글 로딩 지연이 반복적으로 지적됐다.
          CSR 전환이나 캐싱 레이어 추가는 배포 일정상 불가능했다.
          선택한 방향은 <strong className="text-white/80">스켈레톤 UI + 페이드 애니메이션</strong>이었다.
          실제 데이터가 오는 시간은 그대로지만, 사용자가 체감하는 대기감은 달라진다.
        </p>
        <MQuote>
          "딜레이 관련 부정 피드백이 줄었다"는 수치가 수상 발표 자리에서 직접 언급됐다.
        </MQuote>
      </MSection>

      <MSection title="대상 수상, 전체 배포">
        <p>2025 인천대 정보기술대학 SNS 개발대회 대상 수상. 정보기술대학 학생 전체 대상으로 배포 완료.</p>
      </MSection>

      <MImage
        src="/awards/정보기술대학 공식 SNS 개발대회 상장.jpg"
        alt="정보기술대학 SNS 개발대회 대상 상장"
        caption="2025 인천대 정보기술대학 공식 SNS 개발대회 대상"
      />
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '02_한걸음': () => (
    <article>
      <MHeader
        title="한걸음"
        subtitle="가족 친목 모바일 앱"
        period="2023"
        award="SW 경진대회 우수상"
        accent="#f59e0b"
        tags={['React Native', 'GPT API', 'FCM', 'COEX 발표']}
      />

      <MSection title="앱 소개">
        <p>
          가족이 하나의 세션에 참가해 모바일 속 공유 공간을 함께 꾸미는 앱이다.
          매일 AI가 제공하는 가족 공통 질문에 익명 또는 실명으로 답하고, 그 결과를 공유하면서
          자연스럽게 대화를 만들어낸다. "오늘 가장 기뻤던 순간은?"처럼 평소에 꺼내기 어려운
          질문들을 AI가 대신 던져준다.
        </p>
      </MSection>

      <MImage
        src="/projects/hangeoleum/한걸음 프론트 사진.png"
        alt="한걸음 앱 프론트엔드 화면"
        caption="한걸음 앱 메인 화면"
      />

      <MSection title="1학년의 당당함">
        <p>
          팀원 3명이 모두 4학년이었다. 프로젝트 킥오프 미팅에서 내가 먼저 프론트엔드를 맡겠다고 손을 들었다.
          1학년이었지만 React Native를 혼자 공부하고 있었고, 학교 밥 앱을 이미 만든 경험이 있었다.
          결과적으로 프론트엔드는 거의 혼자 소화했다.
        </p>
      </MSection>

      <MSection title="GPT API 연동 — 가족 질문 생성">
        <MCode>{`// 매일 자정 질문 생성 → 가족 세션에 push
const prompt = \`
  가족 구성: \${familyContext}
  이전 질문들: \${recentQuestions}
  오늘의 따뜻한 가족 대화 질문 1개를 만들어줘.
\`;`}</MCode>
      </MSection>

      <MSection title="4개월간 환경설정을 못 한 팀원">
        <p>
          6개월 프로젝트 기간 중 4개월이 지났을 때, 프론트 팀원이 아직 React Native 개발 환경 설정조차
          완료하지 못한 상황이었다. 1학년이었지만 직접 1:1로 조용히 대화를 청했다.
        </p>
        <MQuote>
          "지금 프론트 구현이 저 혼자 다 가고 있어요. 같이 가야 하는데,
          환경설정에서 막힌 게 있으면 같이 보겠습니다."
        </MQuote>
        <p>
          이후 그 팀원은 <strong className="text-white/80">자료 조사, 발표 준비, 대외 소통</strong>을
          맡아 적극적으로 기여했다. 코엑스에서 지나가는 사람들에게 먼저 말을 걸고 투표를 이끌어낸 것도
          그 팀원이었다.
        </p>
      </MSection>

      <MSection title="코엑스 부스, 행인을 붙잡아야 했다">
        <p>
          14팀이 코엑스에 부스를 펼치고 현장 행인들의 투표로 순위를 겨루는 방식이었다.
          지나가는 사람에게 직접 말을 걸어서 앱을 보여주고 투표를 받아야 했다.
          한 명이라도 더 붙잡는 게 순위를 결정했다. 환경설정 못 하던 그 팀원이
          사람들에게 먼저 다가가서 가장 많은 투표를 이끌어냈다.
          결과: <strong className="text-white/80">14팀 중 현장 투표 2위, 우수상 수상.</strong>
        </p>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/hangeoleum/한걸음 단체사진.jpg', alt: '한걸음 팀 단체사진', caption: '팀원들과 함께' },
          { src: '/projects/hangeoleum/한걸음 투표 사진.jpg', alt: '코엑스 현장 투표', caption: '코엑스 현장 투표' },
        ]}
      />

      <MImage
        src="/projects/hangeoleum/한걸음 수상 사진.jpg"
        alt="한걸음 우수상 수상"
        caption="2023 인천대 정보기술대학 SW 경진대회 우수상"
      />
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '03_Attune': () => (
    <article>
      <MHeader
        title="Attune"
        subtitle="멀티모달 AI 심리 상담 시스템"
        period="2025.07 – 2026.05"
        accent="#8b5cf6"
        tags={['React', 'Three.js', 'VRM', 'WebSocket', 'TypeScript', 'FastAPI']}
      />

      <MSection title="말하지 못한 감정까지 읽는다">
        <p>
          텍스트 기반 AI 챗봇은 사용자의 감정 중 <strong className="text-white/80">93%를 놓친다.</strong>
          인간이 감정을 전달하는 채널은 말의 내용(7%), 목소리 톤(38%), 표정·몸짓(55%)으로 구성된다.
          Attune은 웹캠으로 표정을, 마이크로 음성을, 텍스트 입력으로 내용을 동시에 분석해
          진짜 감정 상태를 추론한다.
        </p>
      </MSection>

      <MImage
        src="/projects/attune/어튠 메인페이지.png"
        alt="Attune 메인 페이지"
        caption="Attune 서비스 메인 화면"
      />

      <MSection title="시스템 아키텍처">
        <MCode>{`사용자 입력 (웹캠 + 마이크 + 텍스트)
       ↓
[AI 서버 - FastAPI]
  ├── DeepFace      → 표정 감정 분류
  ├── SpeechBrain   → 음성 감정 분류
  └── KLUE-BERT     → 텍스트 감정 분류
       ↓
  앙상블 → 최종 감정 상태 도출
       ↓
  LoRA 파인튜닝 LLM → 동적 페르소나 조절 → CBT 5단계 응답
       ↓
[Frontend - React]
  └── WebSocket 수신 → VRM 아바타 제어 → 실시간 렌더링`}</MCode>
        <MTable
          rows={[
            ['Frontend', 'React + TypeScript + Vite (Vercel 배포)'],
            ['API Server', 'Spring Boot + MySQL'],
            ['AI Server', 'FastAPI + Redis + PyTorch (GPU 인스턴스)'],
            ['Infra', 'AWS EC2 + Docker + GitHub Actions + Nginx'],
          ]}
        />
      </MSection>

      <MSection title="살아있는 아바타 — Three.js + VRM">
        <p>
          Three.js와 @pixiv/three-vrm 라이브러리를 조합해 아바타를 구현했다.
          감정 타입별로 표정만 바꾸는 게 아니라
          <strong className="text-white/80"> 눈동자 방향, 호흡 리듬, 고개 기울기</strong>까지
          종합적으로 제어해 아바타가 살아있는 것처럼 보이게 했다.
        </p>
        <MCode>{`// AI 서버에서 감정 결과 수신
socket.on('emotion', ({ type, intensity }) => {
  vrm.expressionManager.setValue(type, intensity);
  updateBodyLanguage(type, intensity); // 눈 깜빡임, 고개 방향
});`}</MCode>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/attune/어튠 상담 페이지.png', alt: 'Attune 상담 페이지', caption: '3D 아바타 상담 화면' },
          { src: '/projects/attune/어튠 상담대기페이지.png', alt: 'Attune 상담 대기', caption: '상담 대기 화면' },
        ]}
      />

      <MSection title="WebSocket 실시간 연동">
        <MCode>{`// 재연결 로직 (지수 백오프)
function reconnect(attempt = 0) {
  const delay = Math.min(1000 * 2 ** attempt, 30000);
  setTimeout(() => {
    ws = new WebSocket(WS_URL);
    ws.onclose = () => reconnect(attempt + 1);
  }, delay);
}`}</MCode>
      </MSection>

      <MSection title="11개월, 팀을 이끈다는 것">
        <p>
          나머지 팀원 3명은 모두 협업 경험이 없었다. 첫 미팅에서 "이번 주까지 뭘 할지"
          아무도 말하지 못하는 상황을 보고 내가 주도권을 잡았다. 매 회의에서 구체적인 목표를 제시하고,
          역할을 분배했으며, TDD나 유저 플로우 같은 개발 절차를 팀원들에게 직접 설명했다.
        </p>
        <p>
          중간에 팀원 한 명이 번아웃으로 연락이 끊긴 적도 있었다. 개인적으로 연락해 상황을 듣고,
          담당 범위를 조정해 다시 합류시켰다. 11개월을 버텼고, 결과적으로
          <strong className="text-white/80"> 배포까지 완주했다.</strong>
        </p>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/attune/어튠 마이페이지.png', alt: 'Attune 마이페이지', caption: '마이페이지' },
          { src: '/projects/attune/어튠 기록페이지.png', alt: 'Attune 기록페이지', caption: '상담 기록 페이지' },
          { src: '/projects/attune/어튠  컨텐츠페이지.png', alt: 'Attune 컨텐츠', caption: '콘텐츠 페이지' },
        ]}
      />
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '04_인천대학식앱': () => (
    <article>
      <MHeader
        title="인천대 학식 앱"
        subtitle="오픈소스 최전선에서 혼자 만든 첫 출시 앱"
        period="2023 1학기 (현재 내림)"
        accent="#10b981"
        tags={['React Native', 'Widget', 'Crawling', '앱 스토어 출시']}
      />

      <MSection title="1학년 첫 날에 불편함을 느꼈다">
        <p>
          1학년 첫 날 학교에 갔을 때, 학식 메뉴를 확인하려면 학교 홈페이지에 들어가 여러 페이지를 탐색해야 했다.
          모바일에서 쓰기 불편한 구조였고, 위젯으로 바로 확인하는 방법은 없었다.
          이걸 앱으로 만들면 분명 쓰는 사람이 있겠다고 생각했다. 생각한 날 바로 개발을 시작했다.
        </p>
      </MSection>

      <MSection title="홈 화면 위젯 — 오픈소스 최전선">
        <p>
          당시 React Native에서 홈 화면 위젯을 구현하는 건 거의 전인미답의 영역이었다.
          Expo의 위젯 지원이 안정화되기 전이었고, 관련 자료는 극히 부족했다.
          위젯 라이브러리 이슈 트래커를 매일 들여다보며 해결책을 찾았다.
        </p>
        <p>
          약 1주일을 매달린 끝에 위젯 라이브러리 레포에서 해결 커밋을 발견했는데,
          올라온 지 불과 <strong className="text-white/80">몇십 분 전</strong>이었다.
          오픈소스의 최전선에 있던 느낌이었다.
        </p>
      </MSection>

      <MSection title="데이터 최적화 전략">
        <MCode>{`// 전체 데이터 파싱 후 당일 인덱스 추출
const todayMenu = allMenuData.filter(item =>
  isSameDay(item.date, new Date())
);
// 공유 스토리지에 저장 (앱 ↔ 위젯 공유)
await SharedStorage.setItem('todayMenu', JSON.stringify(todayMenu));`}</MCode>
        <p>위젯은 저장된 인덱스만 즉시 읽어오기 때문에 로딩이 거의 없다. 매일 밤 자동 갱신으로 항상 최신 데이터를 유지한다.</p>
      </MSection>

      <MSection title="서버 크롤링 → 클라이언트 크롤링으로 전환">
        <p>
          초기에는 서버에서 학교 홈페이지를 크롤링했다. 그런데 서버에서 접근하면
          <strong className="text-white/80"> 캡차가 발생</strong>했다.
          클라이언트 사이드 크롤링으로 전환했더니 캡차 문제가 해결됐고, 서버 운영 비용도 없앴다.
        </p>
      </MSection>

      <MSection title="결과">
        <MTable
          rows={[
            ['에브리타임 좋아요', '200+'],
            ['앱 스토어 다운로드', '100명+'],
          ]}
        />
        <p>
          혼자 기획하고, 혼자 개발하고, 혼자 출시하고, 실제 사람들이 쓰는 걸 확인하기까지 —
          그 전체 사이클을 1학년 1학기에 완주했다. 이후 모든 것의 출발점이 된 경험이다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '05_도서관QR앱': () => (
    <article>
      <MHeader
        title="인천대 도서관 QR 앱"
        subtitle="30초를 5초로 줄인 이야기"
        period="2023 (현재 내림)"
        accent="#3b82f6"
        tags={['React Native', 'Widget', 'Proxy', '앱 스토어 출시']}
      />

      <MSection title="도서관 계단 앞에서 문제를 발견했다">
        <p>
          도서관 지하로 내려가는 계단 앞. 반복적으로 보이는 장면이 있었다.
          핸드폰을 바라보며 멈춰 서있는 사람들.
          학교 앱을 열고 → 로그인 확인하고 → QR 메뉴를 찾고 →
          지하 인터넷이 느려 로딩이 끝나길 기다리는 과정이었다. 30초가 넘는 경우도 있었다.
        </p>
      </MSection>

      <MSection title="만들기 전에 수요조사 먼저">
        <p>
          개발 전에 에브리타임에 수요조사 게시글을 먼저 올렸다.
        </p>
        <MQuote>"도서관 QR을 홈 화면 위젯으로 바로 볼 수 있으면 쓰시겠어요?"</MQuote>
        <p>
          반응이 확실했다. 만들고 싶어서 만드는 게 아니라, 쓰는 사람이 있다는 확인을 먼저 하는
          습관을 이때 들였다.
        </p>
      </MSection>

      <MSection title="기술적 접근">
        <p>
          학교 도서관 앱을 분석했다. QR을 불러오는 API 요청 방식이 노출되어 있었다.
          프록시를 통해 QR 데이터를 직접 가져오는 방식으로 구현했다.
        </p>
        <MCode>{`// 학교 도서관 API 프록시 요청
const qrData = await fetch(PROXY_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ studentId, token })
});
return <QRCode value={qrData.qrString} size={200} />;`}</MCode>
      </MSection>

      <MSection title="개선 효과">
        <MTable
          rows={[
            ['기존', '앱 열기 → 메뉴 탐색 → 로딩 대기 → 30초+'],
            ['개선', '위젯 탭 → 즉시 QR 표시 → 5초 이내'],
          ]}
        />
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/library-qr/학산 원터치 QR 위젯 위젯 사진.png', alt: '도서관 QR 위젯', caption: '홈 화면 위젯' },
          { src: '/projects/library-qr/학산 원터치 QR 위젯 플레이스토어 사진.png', alt: '플레이스토어', caption: '플레이스토어 등록' },
        ]}
      />

      <MImage
        src="/projects/library-qr/학산 원터치 QR 위젯 에타 좋아요 받은 사진 .png"
        alt="에브리타임 반응"
        caption="에브리타임에서의 반응"
      />

      <MSection title="배운 것">
        <p>
          이 프로젝트에서 <strong className="text-white/80">문제 발견 → 수요 확인 → 개발 → 측정</strong> 사이클을
          혼자 완주한 첫 경험을 했다. 학교 도서관 시스템이 업데이트되면서 API 구조가 바뀌었고 앱은 내렸지만,
          이 경험에서 쌓은 습관은 이후 모든 프로젝트에 남아있다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '06_Haluta': () => (
    <article>
      <MHeader
        title="Haluta"
        subtitle="하루 한 번 타자 연습 랭킹 사이트"
        period="개발 완료"
        accent="#ec4899"
        tags={['React', 'Ranking', 'Korean IME', 'Real-time']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        타자 연습 사이트는 널려 있다. 그런데 전부 혼자 연습하는 구조다.
        "오늘 딱 한 번만 기회가 있고, 그 점수로 오늘의 랭킹이 결정된다"는 룰을 만들면 어떨까.
        횟수 제한이 오히려 매일 돌아오게 만드는 이유가 된다.
        제약이 기능이 되는 순간이었다.
      </p>

      <MImage
        src="/projects/haluta/하루타 메인 사진.png"
        alt="Haluta 메인 화면"
        caption="Haluta 타자 연습 메인 화면"
      />

      <MSection title="한글 타수, keydown으로는 못 잡는다">
        <p>
          처음에는 <code className="font-mono text-xs text-white/60">keydown</code> 이벤트로 타수를 세려 했다.
          영어는 된다. 한글은 안 된다. 자음과 모음이 조합되는 과정에서 이벤트가 중복 발생하기 때문이다.
          "ㄱ" + "ㅏ"를 눌러서 "가"가 완성되는 시점 — <code className="font-mono text-xs text-white/60">compositionend</code>
          이벤트에서만 정확한 글자 수를 잡을 수 있다는 걸 알아내는 데 하루가 걸렸다.
        </p>
        <MCode>{`// 한글 타수 측정 — 완성 글자 기준으로 카운트
input.addEventListener('compositionend', (e) => {
  completedChars += e.data.length;
  updateWPM(completedChars, elapsedTime);
});`}</MCode>
      </MSection>

      <MImage
        src="/projects/haluta/하루타 결과화면.png"
        alt="Haluta 결과 화면"
        caption="타자 연습 완료 후 결과 및 랭킹 화면"
      />

      <MSection title="작은 디테일이 경험을 결정한다">
        <MTable
          rows={[
            ['하루 1회 제한', '쿠키/세션 기반 당일 참여 여부 체크'],
            ['실시간 랭킹', '참여 완료 즉시 랭킹 테이블 반영'],
            ['동점 처리', '같은 점수면 참여 시간 기준 순위 결정'],
          ]}
        />
        <p>
          탭을 이탈하면 타이머가 멈춰야 한다. 새로고침으로 점수를 초기화하면 안 된다.
          이런 엣지 케이스들이 "쓸 만한 서비스"와 "허술한 서비스"를 가른다.
          단순해 보이는 프로젝트일수록 디테일에서 품질이 드러난다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '07_etyvota': () => (
    <article>
      <MHeader
        title="etyvota"
        subtitle="토익 기반 영어 단어 학습 웹사이트"
        period="개발 완료"
        accent="#f97316"
        tags={['Next.js', 'SSR', 'getStaticProps', 'localStorage']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        토익 단어장 앱을 서너 개 써봤다. 전부 비슷했다 — 단어 보여주고, 외우고, 테스트.
        오답 노트를 별도로 만들어야 했고, 진도가 어디까지 됐는지는 직접 기억해야 했다.
        "그냥 내가 필요한 기능을 내가 만들자"는 생각으로 시작했다.
        Next.js SSR을 제대로 써보고 싶었던 시기이기도 했다.
      </p>

      <MSection title="내가 원했던 기능들">
        <p>
          기존 앱에서 불편했던 것들을 그대로 스펙으로 뒤집었다.
        </p>
      </MSection>

      <MImage
        src="/projects/etyvoca/에타이보카 메인화면.png"
        alt="etyvota 메인화면"
        caption="etyvota 메인 화면"
      />

      <MSection title="핵심 기능">
        <MTable
          rows={[
            ['카테고리별 단어', 'TOEIC Part별 분류 · 품사 · 예문 · 난이도'],
            ['퀴즈 모드', '단어→뜻 / 뜻→단어 · 오답 자동 복습 리스트'],
            ['진도 트래킹', 'localStorage 기반 학습 진도 유지'],
          ]}
        />
        <MCode>{`// 오답 단어 로컬 저장
const wrongWords = JSON.parse(localStorage.getItem('wrong') || '[]');
if (!wrongWords.includes(wordId)) {
  wrongWords.push(wordId);
  localStorage.setItem('wrong', JSON.stringify(wrongWords));
}`}</MCode>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/etyvoca/etyvoca-dashboard.png', alt: 'etyvota 대시보드', caption: '학습 대시보드' },
          { src: '/projects/etyvoca/etyvoca-quiz-choice (1).png', alt: 'etyvota 퀴즈', caption: '퀴즈 화면' },
        ]}
      />

      <MImageRow
        images={[
          { src: '/projects/etyvoca/etyvoca-word-study-grid (1).png', alt: 'etyvota 단어 그리드', caption: '단어 학습 그리드' },
          { src: '/projects/etyvoca/etyvoca-stats (1).png', alt: 'etyvota 통계', caption: '학습 통계' },
          { src: '/projects/etyvoca/etyvoca-bookmarks (1).png', alt: 'etyvota 북마크', caption: '북마크' },
        ]}
      />

      <MImageRow
        images={[
          { src: '/projects/etyvoca/etyvoca-player-mode (1).png', alt: 'etyvota 플레이어 모드', caption: '플레이어 모드' },
          { src: '/projects/etyvoca/etyvoca-test-mode (1).png', alt: 'etyvota 테스트 모드', caption: '테스트 모드' },
        ]}
      />

      <MSection title="SSR을 처음 제대로 이해한 프로젝트">
        <p>
          단어 데이터는 자주 바뀌지 않는다. 매 요청마다 서버에서 렌더링할 이유가 없다.
          <code className="font-mono text-xs text-white/60">getStaticProps</code>로 빌드 타임에 미리 렌더링하면
          페이지 진입이 즉각적이고 SEO도 자연스럽게 해결된다.
          <code className="font-mono text-xs text-white/60">/word/[id]</code> 동적 라우팅 구조를 이때 처음 제대로 설계했고,
          이 패턴은 이후 CodiN에서도 그대로 활용됐다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '08_Relia': () => (
    <article>
      <MHeader
        title="Relia"
        subtitle="블록체인 기반 NFT 게임 스토어 플랫폼"
        period="개발 완료"
        accent="#a78bfa"
        tags={['React', 'Web3.js', 'ethers.js', 'MetaMask', 'NFT', 'Testnet']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        분산 웹 연구실에서 블록체인 논문을 읽으면서 계속 같은 질문이 들었다.
        "이걸 실제 서비스로 만들면 어떻게 생겼을까?"
        게임 아이템 거래는 좋은 실험 대상이었다 — 희귀성 증명, 거래 투명성, 서버 종료 후 자산 소멸.
        기존 중앙화 구조가 해결 못한 문제들을 블록체인으로 어떻게 다룰 수 있는지 직접 만들어봤다.
      </p>

      <MSection title="이론을 서비스 형태로 만든다는 것">
        <p>
          논문에 나오는 스마트 컨트랙트 개념을 실제로 배포하고, 메타마스크와 연결하고,
          트랜잭션이 블록에 기록되는 걸 직접 확인하는 과정은 읽는 것과 완전히 달랐다.
          Ethereum testnet에서 진짜 트랜잭션이 발생하고 가스비가 쓰이는 걸 처음 봤을 때,
          블록체인이 추상적인 개념이 아닌 작동하는 시스템이라는 게 실감났다.
        </p>
      </MSection>

      <MImage
        src="/projects/relia/릴리아 메인화면.png"
        alt="Relia 메인화면"
        caption="Relia 마켓플레이스 메인 화면"
      />

      <MSection title="MetaMask 지갑 연동">
        <MCode>{`// MetaMask 연결 및 서명
const accounts = await ethereum.request({
  method: 'eth_requestAccounts'
});
const signature = await ethereum.request({
  method: 'personal_sign',
  params: [message, accounts[0]]
});`}</MCode>
      </MSection>

      <MSection title="'제출됨'과 '확정됨' 사이">
        <p>
          Web3 개발에서 처음 당황한 부분이 이거였다. 일반 API는 요청하면 응답이 온다.
          트랜잭션은 다르다 — 제출한 뒤 블록에 실제로 기록될 때까지 수 초에서 수십 초가 걸린다.
          그 사이에 사용자에게 뭘 보여줘야 하는가. 이 UX 문제를 먼저 설계해야 했다.
        </p>
        <MCode>{`const [txState, setTxState] = useState('idle'); // idle | pending | confirmed | failed

const buyItem = async (itemId) => {
  setTxState('pending');
  try {
    const tx = await contract.purchase(itemId, { value: price });
    await tx.wait(); // 블록 확정 대기
    setTxState('confirmed');
  } catch (err) {
    setTxState('failed');
  }
};`}</MCode>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/relia/릴리아 앱 스토어 사진.png', alt: 'Relia 앱 스토어', caption: '앱 스토어' },
          { src: '/projects/relia/릴리아 S3 이용해서 설치하는 모습 사진.png', alt: 'Relia S3 설치', caption: 'S3 배포 과정' },
        ]}
      />
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '09_기타개인프로젝트': () => (
    <article>
      <MHeader
        title="기타 개인 앱/웹 프로젝트 모음"
        subtitle="공지사항 앱, 멀티 타이머 외 다수"
        period="2023 – 현재"
        accent="#94a3b8"
        tags={['React', 'React Native', 'Next.js', 'Three.js', 'PWA']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        메인 프로젝트 사이사이에 쌓인 것들이다. 불편한 걸 보면 만들고 싶어지는 습관,
        새 기술을 배우면 실제로 써봐야 이해된다는 믿음.
        작아도 배포까지 가는 게 원칙이었다.
      </p>

      <MSection title="인천대 공지사항 앱 — 알림을 기다리지 않고 받는다">
        <p>
          학식 앱을 만들고 나서 바로 눈에 들어온 다음 문제였다.
          장학금 공지, 수강신청 변경, 도서관 마감 — 중요한 공지는 여러 채널에 흩어져 있었다.
          키워드를 등록하면 관련 공지가 올라올 때 즉시 알림을 보내는 구조로 만들었다.
          학과·본부·취업지원팀 채널을 하나의 피드로 모아 카테고리별로 필터링할 수 있다.
        </p>
      </MSection>

      <MSection title="다용도 멀티 타이머 — useEffect 클린업을 제대로 배웠다">
        <p>
          타이머 여러 개를 동시에 돌리는 건 간단해 보이지만, 각각 독립적으로 관리하는 로직에서 메모리 누수가 생기기 쉽다.
          이 프로젝트에서 <code className="font-mono text-xs text-white/60">useEffect</code> 클린업 함수를 제대로 이해했다.
        </p>
        <MCode>{`// 타이머 독립 동작 — useEffect 클린업으로 메모리 누수 방지
useEffect(() => {
  if (!timer.isRunning) return;
  const interval = setInterval(() => {
    dispatch({ type: 'TICK', id: timer.id });
  }, 1000);
  return () => clearInterval(interval);
}, [timer.isRunning, timer.id]);`}</MCode>
      </MSection>

      <MSection title="기술 실험 목록">
        <MTable
          rows={[
            ['React Query', '서버 상태 관리 — 캐싱 전략과 staleTime 설계 실험'],
            ['Zustand vs Redux', '두 라이브러리를 같은 앱에 적용해 직접 비교'],
            ['Three.js', '3D 인터랙티브 웹 — 이 포트폴리오가 그 결과물이다'],
            ['Tailwind CSS', '컴포넌트 시스템 설계와 커스텀 테마 실험'],
            ['PWA', 'Service Worker로 오프라인 지원 구현'],
          ]}
        />
      </MSection>

      <MSection title="완성하지 않으면 배운 게 아니다">
        <p>
          반쯤 만들다 멈춘 프로젝트는 기억에 남는 게 없다.
          배포하거나, 다른 사람이 실제로 쓸 수 있는 상태까지 가야 진짜 배운 것이다.
          이 기준이 이후 모든 프로젝트에서 "마무리 습관"으로 남았다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '10_학생설계공모전': () => (
    <article>
      <MHeader
        title="2024 인천대 학생설계융합전공 설계 공모전"
        subtitle="우수상 수상"
        period="2024"
        award="우수상"
        accent="#10b981"
        tags={['Curriculum Design', 'AI/ML', 'Frontend', '융합전공']}
      />

      <MSection title="나만의 전공을 설계한다">
        <p>
          인천대학교 학생설계융합전공 제도는 학생이 직접 자신만의 전공 커리큘럼을 설계하는 제도다.
          단순히 수업을 조합하는 게 아니라, <strong className="text-white/80">왜 이 과목들을 이 순서로
          이어야 하는지</strong>, 최종 목표는 무엇인지, 사회에서 어떤 역할을 할 수 있는지를
          논리적으로 설명해야 한다.
        </p>
      </MSection>

      <MSection title="설계 방향: AI 결과를 프론트에서 전달하는 엔지니어">
        <p>
          프론트엔드 개발과 AI/ML을 융합하는 방향으로 설계했다.
          컴퓨터공학 기본 → 웹 프론트엔드 심화 → 머신러닝/딥러닝 기초 → AI 서비스 통합 → 캡스톤으로
          이어지는 흐름을 구성했다.
        </p>
        <p>
          이 설계는 이후 실제로 Attune 프로젝트에서 Three.js + AI 감정 분석을 프론트엔드에서
          통합하는 경험으로 현실화됐다.
        </p>
      </MSection>

      <MImage
        src="/awards/학생설계융합전공대회 상장.jpg"
        alt="학생설계융합전공 공모전 우수상 상장"
        caption="2024 인천대 학생설계융합전공 설계 공모전 우수상"
      />

      <MSection title="배운 것">
        <p>
          "나는 어떤 개발자가 되고 싶은가"를 처음으로 종이에 써서 정리한 경험이었다.
          막연하게 잘하고 싶다는 생각을 넘어, 구체적인 방향과 그 이유를 논리적으로 서술하는 과정이
          실질적인 성장이었다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '11_AI버그대회': () => (
    <article>
      <MHeader
        title="2024 인천대 AI 학생지원 시스템 버그 찾기 대회"
        subtitle="우수상 수상"
        period="2024"
        award="우수상"
        accent="#ef4444"
        tags={['QA', 'Bug Hunting', 'Security', 'DevTools']}
      />

      <MSection title="사용자가 아닌 개발자의 눈으로">
        <p>
          인천대 AI 기반 학생지원 시스템의 버그를 학생들이 직접 찾아 보고하는 대회다.
          일반 사용자가 아닌 <strong className="text-white/80">개발자의 눈</strong>으로 시스템을 들여다봤다.
          브라우저 개발자 도구를 열고 네트워크 요청을 분석하고, 엣지 케이스를 의도적으로 만들어보는
          방식으로 접근했다.
        </p>
      </MSection>

      <MSection title="발견한 버그 유형">
        <MTable
          rows={[
            ['입력값 검증 부재', '예상치 못한 값 입력 시 서버 에러가 그대로 노출'],
            ['UI/UX 버그', '화면 전환 시 상태가 초기화되지 않아 잘못된 데이터 잔존'],
            ['로직 버그', '특정 조건에서 결과값이 의도와 다르게 계산'],
          ]}
        />
        <p>
          각 버그에 대해 STR(Steps to Reproduce), 실제 동작, 기대 동작, 심각도를
          정리해 보고서 형식으로 제출했다.
        </p>
      </MSection>

      <MImage
        src="/awards/AI 교육지원시스템버그찾기대회 수상판넬.jpg"
        alt="AI 버그 찾기 대회 수상"
        caption="2024 인천대 AI 학생지원 시스템 버그 찾기 대회 우수상"
      />

      <MSection title="개발자로서 얻은 것">
        <p>
          버그를 찾는 과정은 그 자체로 좋은 코드 리뷰 훈련이다.
          이 경험 이후 내가 만드는 코드에서
          <strong className="text-white/80"> 입력값 검증과 에러 처리</strong>를 훨씬 더 꼼꼼히 챙기게 됐다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '12_KSC2025논문': () => (
    <article>
      <MHeader
        title="KSC 2025 학술 논문 투고"
        subtitle="한국정보과학회 (KSC 2025)"
        period="2025"
        accent="#00e5ff"
        tags={['MLOps', 'Blockchain', 'AI 신뢰성', '학부 독립 연구', 'KSC 2025']}
      />

      <MSection title="논문 주제">
        <p className="text-white/80 font-medium">
          "MLOps 환경에서 AI 데이터 및 모델 신뢰성 향상을 위한 블록체인 기술"
        </p>
        <p className="mt-2">
          MLOps 파이프라인에서 AI 모델과 학습 데이터의 신뢰성을 블록체인으로 보장하는
          아키텍처를 제안한 논문. 학부생으로서 처음 완성한 독립 연구다.
        </p>
      </MSection>

      <MSection title="왜 이 주제인가">
        <p>
          AI 서비스가 확산되면서 모델의 신뢰성 문제가 부각됐다.
          MLOps 환경에서는 수많은 실험과 모델 버전이 쌓이는데, 이를 중앙화된 스토리지에만 의존하면
          학습 데이터 변조, 모델 버전 추적 불가, 배포 후 무단 수정 등의 문제가 생긴다.
          의료·금융·자율주행처럼 신뢰성이 핵심인 분야에서 이 문제는 치명적이다.
        </p>
      </MSection>

      <MSection title="제안 아키텍처">
        <MCode>{`[학습 데이터] → 해시 생성 → 블록체인에 기록
[모델 파일]   → 해시 생성 → 블록체인에 기록
[배포 이벤트] → 트랜잭션 → 블록체인에 기록

검증 시:
현재 파일의 해시 == 블록체인 기록 해시 → 무결성 확인`}</MCode>
        <p>
          데이터나 모델 자체를 블록체인에 올리는 게 아니라
          (용량 문제로 불가능),
          <strong className="text-white/80"> 해시값과 메타데이터만 기록</strong>해 무결성을 검증한다.
        </p>
      </MSection>

      <MImage
        src="/activities/conference/학회 포스터 이미지.png"
        alt="KSC 2025 학회 포스터"
        caption="KSC 2025 학회 포스터"
      />

      <MImageRow
        images={[
          { src: '/activities/conference/학회 참가 사진 1.jpg', alt: '학회 참가 사진 1', caption: '학회 참가' },
          { src: '/activities/conference/학회 참가 사진 2.jpg', alt: '학회 참가 사진 2', caption: '학회 현장' },
        ]}
      />

      <MSection title="처음 경험한 것들">
        <MTable
          rows={[
            ['논문 읽기', 'Abstract → Introduction → Conclusion 순으로 전체 그림 먼저 파악 — 3개월 뒤 속도 향상'],
            ['관련 연구 분석', '"이미 누군가 했을 것 같다"는 불안과 "기여가 된다"는 확신 사이에서 교수님과 많은 대화'],
            ['논문 쓰기', '정확한 용어 선택, 논리적 근거 연결, 수동태 중심 학술 문체 — 코딩과 전혀 다른 기술'],
          ]}
        />
      </MSection>

      <MSection title="코딩과 완전히 다른 기술이었다">
        <p>
          논문 쓰기는 코드 짜기와 전혀 다르다. 정확한 용어 선택, 수동태 중심 학술 문체,
          기존 연구와의 차별점을 한 문장으로 정리하는 것 — 이건 컴파일러가 잡아주지 않는다.
          학부생 혼자 주제를 잡고, 아키텍처를 설계하고, 논문을 완성해서 투고한 것 자체가 성취였다.
          "문제를 정의하고, 솔루션을 제안하고, 그 근거를 글로 설명할 수 있는 개발자"가 되고 싶다는
          방향이 이때 선명해졌다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '13_분산웹연구실': () => (
    <article>
      <MHeader
        title="인천대 분산 웹 연구실"
        subtitle="학부 연구생 6개월"
        period="2025.07 – 2025.12"
        accent="#8b5cf6"
        tags={['Blockchain', 'Distributed System', 'Paper Reading', '학부 연구생']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        Relia를 만들면서 MetaMask로 서명하고, ethers.js로 컨트랙트를 호출하고, 트랜잭션이 블록에 박히는 걸 봤다.
        근데 왜 그렇게 되는지는 몰랐다. 합의 알고리즘이 뭔지, 분산 원장이 실제로 어떻게 동기화되는지.
        표면만 긁은 느낌이 찝찝해서 연구실 지원서를 냈다.
      </p>

      <MSection title="논문 읽기로 시작했다">
        <p>
          처음 두 달은 매주 논문을 2–3편 읽고 1편을 발표하는 세션에 참여하는 것뿐이었다.
          논문을 읽는 법을 여기서 배웠다 — Abstract → Introduction → Conclusion 순서로 전체 그림을 먼저 잡고,
          그 다음에 본문 세부로 들어가는 방식. 처음엔 1편 읽는 데 하루가 걸렸고, 석 달 뒤엔 반나절이 됐다.
        </p>
      </MSection>

      <MSection title="6개월의 흐름">
        <MTable
          rows={[
            ['1–2개월', '주당 2–3편 논문 리딩 · 매주 1편 발표 세션'],
            ['3–4개월', '연구 주제 탐색 · MLOps+블록체인 교차점 발견'],
            ['5–6개월', '아키텍처 설계 → 프로토타입 구현 → KSC 2025 투고'],
          ]}
        />
      </MSection>

      <MSection title="연구실이 준 것">
        <MTable
          rows={[
            ['논문 읽는 눈', '좋은 연구와 그렇지 않은 연구를 구분하는 기준이 생겼다'],
            ['질문하는 태도', '"왜 이 문제가 중요한가"를 구현보다 먼저 묻게 됐다'],
            ['글로 설명하는 능력', '복잡한 기술적 아이디어를 명확한 문장으로 설명하는 훈련'],
          ]}
        />
      </MSection>

      <MSection title="연구와 개발 사이">
        <p>
          학계에 남을 생각은 없지만, 연구에서 배운
          <strong className="text-white/80"> 문제 정의 능력, 비판적 사고, 체계적인 문서화 습관</strong>은
          현업 개발에서도 분명히 경쟁력이 된다고 생각한다.
          최신 논문을 읽고 실무에 적용할 수 있는 개발자. 그게 내가 가고 싶은 방향 중 하나다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '14_GDGoC': () => (
    <article>
      <MHeader
        title="GDG on Campus INU"
        subtitle="1·2기 프론트 코어 멤버 · 멘토 · 세션 발표자"
        period="2024 – 2025"
        accent="#10b981"
        tags={['React', 'Mentoring', 'Session', 'Community', 'Google']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        인천대 GDG on Campus 챕터에서 1기, 2기 연속으로 프론트엔드 트랙 코어 멤버로 활동했다.
        React를 가르치면서 내가 React를 제대로 이해하고 있는지를 계속 검증하게 됐다.
        가르치는 것과 아는 것이 다르다는 걸 여기서 배웠다.
      </p>

      <MSection title="GDGoC에서 한 일">
        <p>
          10명을 대상으로 React 멘토링을 진행했고, "React Onboarding Session"을 3회 발표했다.
          발표 자료를 만들다 보면 반드시 막히는 부분이 나온다 — "이건 왜 이렇게 되는 거지?"
          그 질문에 답하려다 내 이해의 빈틈을 발견한 게 수십 번이었다.
        </p>
      </MSection>

      <MImageRow
        images={[
          { src: '/activities/gdg/GDG 세션 발표 줌 사진.jpg', alt: 'GDG 세션 발표 줌', caption: '온라인 세션 발표' },
          { src: '/activities/gdg/GDG 세션 발표 다른 사람 찍은거.png', alt: 'GDG 세션 발표 오프라인', caption: '오프라인 세션 발표' },
        ]}
      />

      <MSection title="React Onboarding Session — 3회 발표">
        <MTable
          rows={[
            ['1회 — Why React?', 'JavaScript 한계 → 컴포넌트 기반 UI의 필요성 → React가 어떤 문제를 푸는지'],
            ['2회 — State & Props', '이론 최소화, 라이브 코딩 중심 · "이 코드가 왜 안 되지?" 함께 디버깅'],
            ['3회 — 실제 프로젝트', '폴더 구조, 컴포넌트 분리, API 연동, 배포까지 작은 앱 완성'],
          ]}
        />
      </MSection>

      <MSection title="멘토링 — 10인 대상">
        <p>
          단순 강의 방식이 아니라 개념 설명 후
          <strong className="text-white/80"> 2인 1조 미니 프로젝트</strong>를 진행하고,
          완성된 코드를 GitHub에 올려 리뷰하는 방식이었다.
        </p>
        <MQuote>
          처음엔 React도 어색해하던 멤버가 3개월 후 스스로 포트폴리오 사이트를 만들어 보여줬을 때.
          가르치는 일을 계속해야겠다고 확신한 순간이었다.
        </MQuote>
      </MSection>

      <MSection title="왜 2기까지 했나">
        <p>
          1기 활동이 끝나고 다시 지원했다. 이유는 단순했다 — 가르치는 사람이 가장 많이 배운다는 걸
          이미 알았기 때문이다. 같은 내용을 다른 사람들에게 설명하는 과정에서,
          1기 때 몰랐던 디테일을 2기 때 알게 되고, 2기 때의 질문들이 나를 또 공부하게 만들었다.
          이 구조가 마음에 들었다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '15_구름톤유니브': () => (
    <article>
      <MHeader
        title="구름톤 유니브 4기"
        subtitle="'미르미' 프론트엔드 팀원"
        period="2025"
        accent="#3b82f6"
        tags={['Hackathon', 'React', 'Team', 'goorm', 'Prototype']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        구름(goorm)이 주관하는 연합 해커톤이다. 팀명 '미르미'. 방금 처음 만난 사람들과
        아이디어를 합치고, 역할을 나누고, 발표까지 가야 했다.
        세 번째 해커톤이었다. 이제 뭘 먼저 해야 하는지는 알고 있었다.
      </p>

      <MSection title="해커톤 프론트엔드는 속도가 전부다">
        <p>
          해커톤에서 프론트엔드가 늦으면 팀 전체가 멈춘다. API가 나오길 기다리면 안 된다.
          먼저 Mock 데이터로 UI를 완성해두고, API가 나오는 순간 연결만 하면 되는 구조로 시작하는 게 원칙이 됐다.
        </p>
        <MTable
          rows={[
            ['UI 선제작', 'Mock 데이터로 화면 완성 → API 완성 즉시 교체'],
            ['재사용 컴포넌트 먼저', '버튼·카드·인풋 먼저 만들면 후반 속도가 달라진다'],
            ['스코프 절제', '"지금 시간 안에 만들 수 있는가"를 먼저 묻는다'],
          ]}
        />
      </MSection>

      <MSection title="세 번의 해커톤, 세 번 다른 것을 배웠다">
        <MTable
          rows={[
            ['2023 — 럭키톤 1기 (교내)', '처음 완주했다 — 이게 전부였고, 그걸로 충분했다'],
            ['2024 — GDGoC 유니톤 1기 (대외)', '처음 보는 사람과 코드를 맞추는 비용을 실감했다'],
            ['2025 — 구름톤 유니브 4기 (대외)', '더 큰 무대에서 서비스 완성도를 밀어붙였다'],
          ]}
        />
        <p>다음 해커톤에서는 또 다른 것을 배울 것이다.</p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '16_교내스터디튜터링': () => (
    <article>
      <MHeader
        title="교내 스터디 & 튜터링 리드"
        subtitle="5개 팀 · 팀장 3회"
        period="2023 – 2025"
        accent="#f59e0b"
        tags={['Leadership', 'Algorithm', 'Network', 'Web Dev', 'Mentoring']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        스터디 팀장을 세 번 했다. 처음엔 그냥 열심히 하는 사람이 팀장이 되는 줄 알았다.
        세 번째쯤 되니까 알았다 — 팀장은 가장 많이 준비하는 사람이 아니라,
        팀 전체가 계속 움직이도록 만드는 사람이다.
      </p>

      <MSection title="참여 이력">
        <MTable
          rows={[
            ['2023 — 백발백준', '팀장 · 백준 알고리즘 코딩테스트'],
            ['2024 — DevWeb', '팀장 · 웹 개발 (React, JS 심화)'],
            ['2024 — 공공데이터 분석', '팀원 · SW 소모임 비교과 활동'],
            ['2025 — LAN드마크', '튜터 · 컴퓨터 네트워크 교과'],
            ['2025 — ROOT', '멘토 · In-new 프론트엔드 개발'],
          ]}
        />
      </MSection>

      <MSection title="DevWeb — 참여율이 떨어질 때">
        <p>
          팀장으로서 가장 어려운 건 참여율이 떨어졌을 때다. 학기 중반이 되면 과제와 시험이 겹치며
          스터디 우선순위가 낮아진다. 강제로 참여를 독촉하기보다,
          큰 과제 하나 대신 <strong className="text-white/80">작은 미션 여러 개</strong>로 쪼갠 것이 효과적이었다.
        </p>
      </MSection>

      <MSection title="LAN드마크 — 네트워크를 비유로 설명하다">
        <MQuote>
          "TCP는 택배 회사처럼 보낸 물건이 제대로 도착했는지 확인하고,
          UDP는 편지처럼 그냥 보내고 확인 안 하는 거예요."
        </MQuote>
        <p>
          네트워크 수업은 개념이 추상적이라 처음 접하면 어렵다.
          실생활 비유로 설명하는 방식을 많이 사용했고, 학생들이 "이제 이해했어요"라고 할 때마다
          그 설명을 준비하는 과정에서 내 이해도 더 단단해졌다.
        </p>
      </MSection>

      <MSection title="설명하다 막히면, 내가 모르는 것이다">
        <p>
          5개의 스터디와 튜터링을 거치면서 한 가지 확신이 생겼다.
          "알고 있다"고 생각하던 것도 다른 사람에게 설명하려는 순간 구멍이 보인다.
          질문 하나가 내가 어디까지 이해하고 어디서부터 그냥 외웠는지를 정확히 드러낸다.
          <strong className="text-white/80">스터디를 이끄는 사람이 가장 많이 배운다.</strong>
          이게 계속 이 자리에 서려는 이유다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '17_해커톤기타활동': () => (
    <article>
      <MHeader
        title="해커톤 & 기타 활동 이력"
        subtitle="럭키톤 · 유니톤 · CODE FESTIVAL · 공공데이터 분석"
        period="2023 – 2025"
        accent="#ec4899"
        tags={['Hackathon', 'Algorithm', 'INU CODE FESTIVAL', '동상']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        같은 학교, 같은 수업, 같은 사람들과만 일하면 나만의 방식이 곧 유일한 방식이 된다.
        교내외 가리지 않고 여러 활동에 참여한 이유가 이거였다 —
        다른 학교, 다른 배경, 다른 문제 접근법을 직접 부딪혀보는 것.
      </p>

      <MSection title="럭키톤 1기 (2023) — 처음이라 아무것도 몰랐다">
        <p>
          첫 해커톤이었다. 제한 시간 안에 아이디어를 잡고, 역할을 나누고, 코드를 짜서 발표까지 가는
          전체 흐름이 어떻게 돌아가는지 아무것도 몰랐다.
          당황하면서도 완주했다. 그게 전부였지만, 그걸로 충분했다.
          "나도 할 수 있다"는 자신감은 거기서 시작됐다.
        </p>
      </MSection>

      <MSection title="GDGoC 유니톤 1기 (2024) — 처음 보는 사람과 코드를 짰다">
        <p>
          다른 학교 학생들과 팀이 됐다. 기술 스택이 달랐고, 변수명 규칙도 달랐고,
          PR 올리는 방식도 달랐다. 내가 당연하게 여기던 것들이 전혀 당연하지 않다는 걸 처음 실감한 경험이었다.
          협업에서 "맞춰가는 것"의 비용을 처음 제대로 느꼈다.
        </p>
      </MSection>

      <MSection title="INU CODE FESTIVAL 2025 — 알고리즘 동상">
        <p>
          웹 개발과 알고리즘 대회는 요구하는 사고력의 종류가 다르다.
          웹은 "어떻게 구성할까"를 고민하지만, 알고리즘은 "어떻게 줄일까"를 고민한다.
          백발백준 스터디에서 2년 가까이 꾸준히 갈고닦은 결과가 동상으로 돌아왔다.
        </p>
      </MSection>

      <MSection title="SW 소모임 공공데이터 분석 (2024)">
        <p>
          Python과 Pandas를 처음 실무적으로 써본 경험이었다.
          API에서 데이터를 수집하고, 가공하고, 시각화하는 흐름 — 개발자가 아닌
          데이터 분석가의 시각으로 문제를 바라보는 게 어떤 건지 맛봤다.
          이 경험이 이후 AI 연구실과 논문 작업으로 이어지는 자연스러운 연결이 됐다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '18_컴세바강사': () => (
    <article>
      <MHeader
        title="컴세바 프로그래밍 학원 — 강사"
        subtitle="프로그래밍 강사 (초·중·고등학생 대상)"
        period="2026.04 – 2026.06"
        accent="#10b981"
        tags={['Teaching', 'Programming', '초·중·고', '학원 강의']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        재능봉사와 진로 특강에서 쌓은 교육 경험이 실제 학원 강의로 이어졌다.
        단발성 교육과 반복 강의는 완전히 다른 일이다 — 그 차이를 이 경험에서 처음 실감했다.
      </p>

      <MSection title="단발성 교육과 반복 강의의 차이">
        <p>
          진로 특강은 한 번 만나고 끝이다. "이번 한 번에 잘 전달하기"가 목표다.
          학원 강의는 매주 같은 학생들을 본다.
          지난주에 이해했는지, 어디서 다시 막혔는지, 이번 주는 어디까지 나갈지를
          학생의 성장 곡선을 보며 조정한다.
          <strong className="text-white/80"> 커리큘럼을 학생에게 맞추는 능력</strong>이 여기서 요구됐다.
        </p>
      </MSection>


      <MSection title="첫 성공 경험이 전부다">
        <p>
          프로그래밍을 처음 배우는 사람에게 가장 중요한 건
          <strong className="text-white/80"> 첫 성공 경험</strong>이다.
          "내가 코드 한 줄 썼더니 화면에 뭔가 나왔다" — 이 순간이 전부다.
          복잡한 개념을 처음부터 완벽하게 가르치려 하면 학생이 지친다.
          작동하는 코드를 먼저 보여주고, 왜 그렇게 되는지는 나중에 이해하면 된다.
        </p>
      </MSection>

      <MSection title="교육 경험은 순환한다">
        <p>
          재능봉사에서 배운 것이 진로 특강에서 쓰였고, 진로 특강에서 다듬어진 것이 학원 강의에서 활용됐다.
          가르치는 경험은 쌓일수록 더 잘하게 된다.
          그리고 그렇게 쌓인 것들은 결국 개발할 때도 남아있다 —
          사용자가 처음 화면을 마주할 때 어떻게 느낄지를 생각하는 감각으로.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '19_멘토링캠프': () => (
    <article>
      <MHeader
        title="한국장학재단 재능봉사 멘토링 캠프"
        subtitle="인천대 COHO 팀 · 4회 참여 · 팀장 3회"
        period="2024 하계 – 2025 동계"
        accent="#8b5cf6"
        tags={['Python', 'AI 기초', 'Mentoring', '한국장학재단', '팀장']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        한국장학재단 재능봉사 멘토링 캠프에 4번 참여했다. 처음엔 팀원으로 시작했고, 2회차부터는 팀장이 됐다.
        중학생들에게 파이썬을 가르치러 갔다가, 결국 내가 더 많이 배웠다.
      </p>

      <MSection title="참여 이력">
        <MTable
          rows={[
            ['2024 하계', '부천부곡중학교 · 팀원 (7인)'],
            ['2024 동계', '경주예일고등학교 · 팀장 (8인)'],
            ['2025 동계', '부천부곡중학교 · 팀장 (9인)'],
            ['2025 동계', '선린인터넷고등학교(모교) · 팀장 (10인)'],
          ]}
        />
      </MSection>

      <MSection title="이 코드 한 줄이 전부였다">
        <p>
          파이썬 기초(변수, 조건문, 반복문, 함수)와 AI 기초(머신러닝 개념, Google Teachable Machine 체험).
          코드를 처음 접하는 학생들에게 추상적인 개념부터 시작하면 안 된다.
          <strong className="text-white/80"> 실행해보고 뭔가 나오는 것</strong>이 먼저다.
        </p>
        <MCode>{`# 학생들이 처음 만드는 프로그램
name = input("너 이름이 뭐야? ")
print(f"반가워, {name}!")`}</MCode>
        <p className="text-white/50 italic">이 한 줄이 실행됐을 때 학생들 얼굴이 밝아지는 걸 네 번 봤다.</p>
      </MSection>

      <MImageRow
        images={[
          { src: '/activities/mentoring/재능봉사캠프 30기 사진.png', alt: '재능봉사 캠프 30기', caption: '재능봉사 캠프 30기' },
          { src: '/activities/mentoring/재능봉사 캠프 30기 사진2.png', alt: '재능봉사 캠프 30기 사진2', caption: '캠프 현장' },
        ]}
      />

      <MSection title="새벽 4시, 팀원 간에 금이 갔다">
        <p>
          캠프는 1박 2일로 진행됐다. 낮에는 수업, 밤에는 다음날 준비.
          새벽 4–5시까지 작업하는 날이 이어지면서 피로가 쌓였다.
          준비를 많이 하는 멘토와 그렇지 않은 멘토 사이에 불균형이 드러났고, 분위기가 굳었다.
          공개적으로 터뜨리는 대신 개별 대화를 먼저 청했다. 각자의 상황을 들었고,
          잘하는 것에 따라 역할을 다시 나눴다. 준비가 어려운 멘토에게는 진행과 발표를,
          준비를 잘하는 멘토에게는 콘텐츠 제작을 맡겼다.
          그렇게 팀이 끝까지 유지됐다.
        </p>
      </MSection>

      <MSection title="마지막 캠프 — 내가 졸업한 학교였다">
        <p>
          4회차 캠프 장소가 선린인터넷고등학교였다.
          고등학교 3년을 다닌 곳, 지금도 익숙한 복도와 교실.
          거기서 후배들 앞에 섰다. 내가 고등학생일 때 선배들이 하던 역할을
          이제 내가 하고 있다는 게 그날 처음 실감났다.
        </p>
      </MSection>

      <MSection title="나중에 온 연락 한 통">
        <MQuote>"그때 선생님 덕분에 코딩이 재밌어졌어요."</MQuote>
        <p>
          첫 번째 캠프(2024 하계)에서 가르쳤던 중학생이 성인이 되어 연락해왔다.
          그 메시지를 받는 순간, 네 번의 캠프 동안 새벽을 버텼던 이유가 이거였구나 싶었다.
          기술을 전달하는 것 너머의 무언가. 그게 뭔지는 설명하기 어렵지만, 그 메시지가 증거였다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '20_진로특강': () => (
    <article>
      <MHeader
        title="인천 지역 중·고교 진로 특강"
        subtitle="8개교 컴퓨터공학 멘토"
        period="2024 – 2025"
        accent="#f59e0b"
        tags={['Career', 'Lecture', 'GPT API', 'AWS S3', '8개교', '계양구·미추홀구']}
      />

      <MSection title="특강을 진행한 학교">
        <MTable
          rows={[
            ['고등학교 (3교)', '효성고 · 작전고 · 예일고'],
            ['중학교 (5교)', '계양중 · 북인천여중 · 북인천중 · 용현중 · 제물포여중'],
          ]}
        />
      </MSection>

      <p className="text-white/65 leading-relaxed mb-8">
        진로 특강 의뢰를 받고 먼저 기존 자료들을 찾아봤다. 전부 같은 구조였다 —
        개발자가 앞에 서서 50분 동안 설명하고, 학생들은 듣는다.
        그 방식은 안 된다고 생각했다. 직접 해봐야 기억에 남는다.
        수업 한 타임 안에 학생이 손을 움직이게 만들려면, 도구를 먼저 만들어야 했다.
      </p>

      <MSection title="그래서 도구를 직접 만들었다">
        <p>
          강의 슬라이드 대신 두 개의 웹 도구를 직접 개발해서 수업에 들고 갔다.
        </p>
      </MSection>

      <MSection title="도구 1 — 5분 완성 진로 검사 웹페이지">
        <p>
          기존 진로 검사는 1시간이 걸린다. 핵심 문항만 추려
          <strong className="text-white/80"> 5분 완료형</strong> 진로 검사 웹페이지를 직접 제작했다.
          수업 시작 5분 만에 학생들이 자신의 진로 성향을 확인하고, 그것을 바탕으로 수업 내용과 연결할 수 있었다.
        </p>
      </MSection>

      <MSection title="도구 2 — AI 명함 웹 배포 체험 시스템">
        <MCode>{`학생 정보 입력 (이름, 관심사, 장래희망)
    ↓
GPT API → 개인화된 명함 HTML 생성
    ↓
AWS S3 버킷 자동 업로드
    ↓
실제 URL 생성 → 학생에게 공유`}</MCode>
        <p>
          수업 한 타임 안에 <strong className="text-white/80">배포의 전 과정</strong>을 체험하게 했다.
          반 친구들끼리 서로 만든 웹페이지 URL을 나눠보는 그 분위기.
        </p>
        <MQuote>"저도 이런 거 만들 수 있어요?" — 이 질문이 나왔을 때가 특강이 성공한 순간이다.</MQuote>
      </MSection>

      <MImage
        src="/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.jpg"
        alt="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
        caption="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
      />

      <MSection title="8개교를 다니며 알게 된 것">
        <p>
          같은 수업인데 학교마다, 반마다 반응이 달랐다.
          중학교 1학년과 고등학교 2학년의 눈높이가 다르고, 이과 반과 문과 반의 배경이 다르다.
          "코딩이 어렵다"는 선입견을 가진 학생들을 처음 5분 안에 바꾸지 못하면 나머지 수업은 의미가 없다.
          아주 쉬운 것부터 시작해서 성공 경험을 먼저 만들고, 점점 복잡한 것을 보여주는 순서.
          8번을 반복하면서 이 흐름이 정답이라는 걸 확인했다.
          이 능력은 이후 팀 내 비개발 직군과 소통하거나, 사용자 관점에서 설계할 때 그대로 활용된다.
        </p>
      </MSection>
    </article>
  ),

  // ──────────────────────────────────────────────────────────────────────────
  '21_포토갤러리': () => (
    <article>
      <MHeader
        title="Photo Gallery"
        subtitle="활동 사진첩 — 프로젝트 · 수상 · 발표 · 멘토링"
        accent="#f59e0b"
        tags={['Projects', 'Awards', 'Activities', 'Mentoring', 'Conference']}
      />

      <MSection title="프로젝트 스크린샷">
        <p className="text-white/50 text-sm mb-4">개발한 서비스들의 화면</p>

        <p className="text-white/40 text-xs mb-2 font-mono">— Attune</p>
        <MImageRow
          images={[
            { src: '/projects/attune/어튠 메인페이지.png', alt: 'Attune 메인', caption: 'Attune 메인' },
            { src: '/projects/attune/어튠 상담 페이지.png', alt: 'Attune 상담', caption: 'Attune 상담' },
            { src: '/projects/attune/어튠 마이페이지.png', alt: 'Attune 마이', caption: 'Attune 마이페이지' },
          ]}
        />
        <MImageRow
          images={[
            { src: '/projects/attune/어튠 기록페이지.png', alt: 'Attune 기록', caption: '기록 페이지' },
            { src: '/projects/attune/어튠 상담대기페이지.png', alt: 'Attune 대기', caption: '상담 대기' },
            { src: '/projects/attune/어튠  컨텐츠페이지.png', alt: 'Attune 컨텐츠', caption: '콘텐츠 페이지' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— etyvota</p>
        <MImageRow
          images={[
            { src: '/projects/etyvoca/에타이보카 메인화면.png', alt: 'etyvota 메인', caption: 'etyvota 메인' },
            { src: '/projects/etyvoca/etyvoca-dashboard.png', alt: 'etyvota 대시보드', caption: '대시보드' },
          ]}
        />
        <MImageRow
          images={[
            { src: '/projects/etyvoca/etyvoca-quiz-choice (1).png', alt: 'etyvota 퀴즈', caption: '퀴즈' },
            { src: '/projects/etyvoca/etyvoca-word-study-grid (1).png', alt: 'etyvota 단어', caption: '단어 학습' },
            { src: '/projects/etyvoca/etyvoca-stats (1).png', alt: 'etyvota 통계', caption: '통계' },
          ]}
        />
        <MImageRow
          images={[
            { src: '/projects/etyvoca/etyvoca-bookmarks (1).png', alt: 'etyvota 북마크', caption: '북마크' },
            { src: '/projects/etyvoca/etyvoca-player-mode (1).png', alt: 'etyvota 플레이어', caption: '플레이어 모드' },
            { src: '/projects/etyvoca/etyvoca-test-mode (1).png', alt: 'etyvota 테스트', caption: '테스트 모드' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— Haluta</p>
        <MImageRow
          images={[
            { src: '/projects/haluta/하루타 메인 사진.png', alt: 'Haluta 메인', caption: '메인 화면' },
            { src: '/projects/haluta/하루타 결과화면.png', alt: 'Haluta 결과', caption: '결과 화면' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— Relia</p>
        <MImageRow
          images={[
            { src: '/projects/relia/릴리아 메인화면.png', alt: 'Relia 메인', caption: 'Relia 메인' },
            { src: '/projects/relia/릴리아 앱 스토어 사진.png', alt: 'Relia 앱스토어', caption: '앱 스토어' },
            { src: '/projects/relia/릴리아 S3 이용해서 설치하는 모습 사진.png', alt: 'Relia S3', caption: 'S3 배포' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— 한걸음</p>
        <MImageRow
          images={[
            { src: '/projects/hangeoleum/한걸음 프론트 사진.png', alt: '한걸음 앱', caption: '한걸음 앱' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— 도서관 QR 앱</p>
        <MImageRow
          images={[
            { src: '/projects/library-qr/학산 원터치 QR 위젯 위젯 사진.png', alt: 'QR 위젯', caption: '홈 화면 위젯' },
            { src: '/projects/library-qr/학산 원터치 QR 위젯 플레이스토어 사진.png', alt: 'QR 플레이스토어', caption: '플레이스토어' },
          ]}
        />
        <MImage
          src="/projects/library-qr/학산 원터치 QR 위젯 에타 좋아요 받은 사진 .png"
          alt="에브리타임 반응"
          caption="에브리타임 반응"
        />
      </MSection>

      <MSection title="수상 & 대회">
        <MImageRow
          images={[
            { src: '/awards/정보기술대학 공식 SNS 개발대회 상장.jpg', alt: 'SNS 개발대회 대상', caption: 'SNS 개발대회 대상' },
            { src: '/awards/학생설계융합전공대회 상장.jpg', alt: '학생설계 우수상', caption: '학생설계 우수상' },
          ]}
        />
        <MImage
          src="/awards/AI 교육지원시스템버그찾기대회 수상판넬.jpg"
          alt="AI 버그 대회 우수상"
          caption="AI 학생지원 시스템 버그 찾기 대회 우수상"
        />
      </MSection>

      <MSection title="학회 & 컨퍼런스">
        <MImage
          src="/activities/conference/학회 포스터 이미지.png"
          alt="KSC 2025 학회 포스터"
          caption="KSC 2025 포스터"
        />
        <MImageRow
          images={[
            { src: '/activities/conference/학회 참가 사진 1.jpg', alt: '학회 참가 1', caption: '학회 참가' },
            { src: '/activities/conference/학회 참가 사진 2.jpg', alt: '학회 참가 2', caption: '학회 현장' },
          ]}
        />
      </MSection>

      <MSection title="GDGoC 세션 발표">
        <MImageRow
          images={[
            { src: '/activities/gdg/GDG 세션 발표 줌 사진.jpg', alt: 'GDG 줌 발표', caption: '온라인 세션' },
            { src: '/activities/gdg/GDG 세션 발표 다른 사람 찍은거.png', alt: 'GDG 오프라인 발표', caption: '오프라인 세션' },
          ]}
        />
      </MSection>

      <MSection title="멘토링 & 교육">
        <MImageRow
          images={[
            { src: '/activities/mentoring/재능봉사캠프 30기 사진.png', alt: '재능봉사 캠프 30기', caption: '재능봉사 캠프 30기' },
            { src: '/activities/mentoring/재능봉사 캠프 30기 사진2.png', alt: '재능봉사 캠프', caption: '캠프 활동' },
          ]}
        />
        <MImage
          src="/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.jpg"
          alt="멘토단 위촉장"
          caption="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
        />
      </MSection>

      <MSection title="한걸음 팀">
        <MImageRow
          images={[
            { src: '/projects/hangeoleum/한걸음 단체사진.jpg', alt: '한걸음 단체사진', caption: '팀원들과 함께' },
            { src: '/projects/hangeoleum/한걸음 투표 사진.jpg', alt: '코엑스 투표', caption: '코엑스 현장 투표' },
            { src: '/projects/hangeoleum/한걸음 수상 사진.jpg', alt: '한걸음 수상', caption: 'SW경진대회 우수상' },
          ]}
        />
      </MSection>
    </article>
  ),
};

// ─── Export ───────────────────────────────────────────────────────────────────
interface Props {
  id: string;
}

export function ModalContentRenderer({ id }: Props) {
  const ContentComponent = MODAL_CONTENTS[id];

  if (!ContentComponent) {
    return (
      <div className="py-12 text-center text-white/30">
        <p className="font-mono text-sm">ID: {id}</p>
        <p className="text-xs mt-2">콘텐츠를 준비 중입니다.</p>
      </div>
    );
  }

  return <ContentComponent />;
}
