import type { JSX } from 'react';
import { MSection, MTable, MQuote, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function GDGoC(): JSX.Element {
  return (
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
  );
}
