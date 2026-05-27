import type { JSX } from 'react';
import { MSection, MCode, MTable } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 기타개인프로젝트(): JSX.Element {
  return (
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
  );
}
