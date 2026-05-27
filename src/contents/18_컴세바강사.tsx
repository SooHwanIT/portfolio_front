import type { JSX } from 'react';
import { MSection } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 컴세바강사(): JSX.Element {
  return (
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
  );
}
