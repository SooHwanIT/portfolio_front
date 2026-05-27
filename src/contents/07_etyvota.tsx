import type { JSX } from 'react';
import { MSection, MCode, MTable, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function Etyvota(): JSX.Element {
  return (
    <article>
      <MHeader
        title="etyvota"
        subtitle="토익 기반 영어 단어 학습 웹사이트"
        period="개발 완료"
        accent="#f97316"
        tags={['Next.js', 'SSR', 'getStaticProps', 'localStorage']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        토익 단어장 앱을 서너 개 써봤다. 전부 비슷했다 — 단어 보여주고, 외우고, 테스트.
        오답 노트를 별도로 만들어야 했고, 진도가 어디까지 됐는지는 직접 기억해야 했다.
        "그냥 내가 필요한 기능을 내가 만들자"는 생각으로 시작했다.
        Next.js SSR을 제대로 써보고 싶었던 시기이기도 했다.
      </p>

      <MSection title="내가 원했던 기능들">
        <p>
          기존 앱에서 불편했던 것들을 그대로 스펙으로 뒤집었다.
        </p>
      </MSection>

      <MImage
        src="/projects/etyvoca/에타이보카 메인화면.png"
        alt="etyvota 메인화면"
        caption="etyvota 메인 화면"
      />

      <MSection title="핵심 기능">
        <MTable
          rows={[
            ['카테고리별 단어', 'TOEIC Part별 분류 · 품사 · 예문 · 난이도'],
            ['퀴즈 모드', '단어→뜻 / 뜻→단어 · 오답 자동 복습 리스트'],
            ['진도 트래킹', 'localStorage 기반 학습 진도 유지'],
          ]}
        />
        <MCode>{`// 오답 단어 로컬 저장
const wrongWords = JSON.parse(localStorage.getItem('wrong') || '[]');
if (!wrongWords.includes(wordId)) {
  wrongWords.push(wordId);
  localStorage.setItem('wrong', JSON.stringify(wrongWords));
}`}</MCode>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/etyvoca/etyvoca-dashboard.png', alt: 'etyvota 대시보드', caption: '학습 대시보드' },
          { src: '/projects/etyvoca/etyvoca-quiz-choice (1).png', alt: 'etyvota 퀴즈', caption: '퀴즈 화면' },
        ]}
      />

      <MImageRow
        images={[
          { src: '/projects/etyvoca/etyvoca-word-study-grid (1).png', alt: 'etyvota 단어 그리드', caption: '단어 학습 그리드' },
          { src: '/projects/etyvoca/etyvoca-stats (1).png', alt: 'etyvota 통계', caption: '학습 통계' },
          { src: '/projects/etyvoca/etyvoca-bookmarks (1).png', alt: 'etyvota 북마크', caption: '북마크' },
        ]}
      />

      <MImageRow
        images={[
          { src: '/projects/etyvoca/etyvoca-player-mode (1).png', alt: 'etyvota 플레이어 모드', caption: '플레이어 모드' },
          { src: '/projects/etyvoca/etyvoca-test-mode (1).png', alt: 'etyvota 테스트 모드', caption: '테스트 모드' },
        ]}
      />

      <MSection title="SSR을 처음 제대로 이해한 프로젝트">
        <p>
          단어 데이터는 자주 바뀌지 않는다. 매 요청마다 서버에서 렌더링할 이유가 없다.
          <code className="font-mono text-xs text-white/60">getStaticProps</code>로 빌드 타임에 미리 렌더링하면
          페이지 진입이 즉각적이고 SEO도 자연스럽게 해결된다.
          <code className="font-mono text-xs text-white/60">/word/[id]</code> 동적 라우팅 구조를 이때 처음 제대로 설계했고,
          이 패턴은 이후 CodiN에서도 그대로 활용됐다.
        </p>
      </MSection>
    </article>
  );
}
