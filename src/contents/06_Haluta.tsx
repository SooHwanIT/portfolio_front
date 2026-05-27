import type { JSX } from 'react';
import { MSection, MCode, MTable, MImage } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function Haluta(): JSX.Element {
  return (
    <article>
      <MHeader
        title="Haluta"
        subtitle="하루 한 번 타자 연습 랭킹 사이트"
        period="개발 완료"
        accent="#ec4899"
        tags={['React', 'Ranking', 'Korean IME', 'Real-time']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        타자 연습 사이트는 널려 있다. 그런데 전부 혼자 연습하는 구조다.
        "오늘 딱 한 번만 기회가 있고, 그 점수로 오늘의 랭킹이 결정된다"는 룰을 만들면 어떨까.
        횟수 제한이 오히려 매일 돌아오게 만드는 이유가 된다.
        제약이 기능이 되는 순간이었다.
      </p>

      <MImage
        src="/projects/haluta/하루타 메인 사진.png"
        alt="Haluta 메인 화면"
        caption="Haluta 타자 연습 메인 화면"
      />

      <MSection title="한글 타수, keydown으로는 못 잡는다">
        <p>
          처음에는 <code className="font-mono text-xs text-white/60">keydown</code> 이벤트로 타수를 세려 했다.
          영어는 된다. 한글은 안 된다. 자음과 모음이 조합되는 과정에서 이벤트가 중복 발생하기 때문이다.
          "ㄱ" + "ㅏ"를 눌러서 "가"가 완성되는 시점 — <code className="font-mono text-xs text-white/60">compositionend</code>
          이벤트에서만 정확한 글자 수를 잡을 수 있다는 걸 알아내는 데 하루가 걸렸다.
        </p>
        <MCode>{`// 한글 타수 측정 — 완성 글자 기준으로 카운트
input.addEventListener('compositionend', (e) => {
  completedChars += e.data.length;
  updateWPM(completedChars, elapsedTime);
});`}</MCode>
      </MSection>

      <MImage
        src="/projects/haluta/하루타 결과화면.png"
        alt="Haluta 결과 화면"
        caption="타자 연습 완료 후 결과 및 랭킹 화면"
      />

      <MSection title="작은 디테일이 경험을 결정한다">
        <MTable
          rows={[
            ['하루 1회 제한', '쿠키/세션 기반 당일 참여 여부 체크'],
            ['실시간 랭킹', '참여 완료 즉시 랭킹 테이블 반영'],
            ['동점 처리', '같은 점수면 참여 시간 기준 순위 결정'],
          ]}
        />
        <p>
          탭을 이탈하면 타이머가 멈춰야 한다. 새로고침으로 점수를 초기화하면 안 된다.
          이런 엣지 케이스들이 "쓸 만한 서비스"와 "허술한 서비스"를 가른다.
          단순해 보이는 프로젝트일수록 디테일에서 품질이 드러난다.
        </p>
      </MSection>
    </article>
  );
}
