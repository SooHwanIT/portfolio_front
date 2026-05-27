import type { JSX } from 'react';
import { MSection, MTable, MQuote } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 교내스터디튜터링(): JSX.Element {
  return (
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
  );
}
