import type { JSX } from 'react';
import { MSection, MTable } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 구름톤유니브(): JSX.Element {
  return (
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
  );
}
