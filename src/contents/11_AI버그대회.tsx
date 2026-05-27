import type { JSX } from 'react';
import { MSection, MTable, MImage } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function AI버그대회(): JSX.Element {
  return (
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
  );
}
