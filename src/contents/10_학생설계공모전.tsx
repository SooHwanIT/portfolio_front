import type { JSX } from 'react';
import { MSection, MImage } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 학생설계공모전(): JSX.Element {
  return (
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
  );
}
