import type { JSX } from 'react';
import { MSection, MCode, MQuote, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 한걸음(): JSX.Element {
  return (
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
  );
}
