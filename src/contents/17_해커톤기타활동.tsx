import type { JSX } from 'react';
import { MSection } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 해커톤기타활동(): JSX.Element {
  return (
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
  );
}
