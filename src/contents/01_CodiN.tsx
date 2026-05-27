import type { JSX } from 'react';
import { MSection, MCode, MTable, MQuote, MImage } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function CodiN(): JSX.Element {
  return (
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
  );
}
