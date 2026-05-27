import type { JSX } from 'react';
import { MSection, MTable } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 분산웹연구실(): JSX.Element {
  return (
    <article>
      <MHeader
        title="인천대 분산 웹 연구실"
        subtitle="학부 연구생 6개월"
        period="2025.07 – 2025.12"
        accent="#8b5cf6"
        tags={['Blockchain', 'Distributed System', 'Paper Reading', '학부 연구생']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        Relia를 만들면서 MetaMask로 서명하고, ethers.js로 컨트랙트를 호출하고, 트랜잭션이 블록에 박히는 걸 봤다.
        근데 왜 그렇게 되는지는 몰랐다. 합의 알고리즘이 뭔지, 분산 원장이 실제로 어떻게 동기화되는지.
        표면만 긁은 느낌이 찝찝해서 연구실 지원서를 냈다.
      </p>

      <MSection title="논문 읽기로 시작했다">
        <p>
          처음 두 달은 매주 논문을 2–3편 읽고 1편을 발표하는 세션에 참여하는 것뿐이었다.
          논문을 읽는 법을 여기서 배웠다 — Abstract → Introduction → Conclusion 순서로 전체 그림을 먼저 잡고,
          그 다음에 본문 세부로 들어가는 방식. 처음엔 1편 읽는 데 하루가 걸렸고, 석 달 뒤엔 반나절이 됐다.
        </p>
      </MSection>

      <MSection title="6개월의 흐름">
        <MTable
          rows={[
            ['1–2개월', '주당 2–3편 논문 리딩 · 매주 1편 발표 세션'],
            ['3–4개월', '연구 주제 탐색 · MLOps+블록체인 교차점 발견'],
            ['5–6개월', '아키텍처 설계 → 프로토타입 구현 → KSC 2025 투고'],
          ]}
        />
      </MSection>

      <MSection title="연구실이 준 것">
        <MTable
          rows={[
            ['논문 읽는 눈', '좋은 연구와 그렇지 않은 연구를 구분하는 기준이 생겼다'],
            ['질문하는 태도', '"왜 이 문제가 중요한가"를 구현보다 먼저 묻게 됐다'],
            ['글로 설명하는 능력', '복잡한 기술적 아이디어를 명확한 문장으로 설명하는 훈련'],
          ]}
        />
      </MSection>

      <MSection title="연구와 개발 사이">
        <p>
          학계에 남을 생각은 없지만, 연구에서 배운
          <strong className="text-white/80"> 문제 정의 능력, 비판적 사고, 체계적인 문서화 습관</strong>은
          현업 개발에서도 분명히 경쟁력이 된다고 생각한다.
          최신 논문을 읽고 실무에 적용할 수 있는 개발자. 그게 내가 가고 싶은 방향 중 하나다.
        </p>
      </MSection>
    </article>
  );
}
