import type { JSX } from 'react';
import { MSection, MCode, MTable } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 인천대학식앱(): JSX.Element {
  return (
    <article>
      <MHeader
        title="인천대 학식 앱"
        subtitle="오픈소스 최전선에서 혼자 만든 첫 출시 앱"
        period="2023 1학기 (현재 내림)"
        accent="#10b981"
        tags={['React Native', 'Widget', 'Crawling', '앱 스토어 출시']}
      />

      <MSection title="1학년 첫 날에 불편함을 느꼈다">
        <p>
          1학년 첫 날 학교에 갔을 때, 학식 메뉴를 확인하려면 학교 홈페이지에 들어가 여러 페이지를 탐색해야 했다.
          모바일에서 쓰기 불편한 구조였고, 위젯으로 바로 확인하는 방법은 없었다.
          이걸 앱으로 만들면 분명 쓰는 사람이 있겠다고 생각했다. 생각한 날 바로 개발을 시작했다.
        </p>
      </MSection>

      <MSection title="홈 화면 위젯 — 오픈소스 최전선">
        <p>
          당시 React Native에서 홈 화면 위젯을 구현하는 건 거의 전인미답의 영역이었다.
          Expo의 위젯 지원이 안정화되기 전이었고, 관련 자료는 극히 부족했다.
          위젯 라이브러리 이슈 트래커를 매일 들여다보며 해결책을 찾았다.
        </p>
        <p>
          약 1주일을 매달린 끝에 위젯 라이브러리 레포에서 해결 커밋을 발견했는데,
          올라온 지 불과 <strong className="text-white/80">몇십 분 전</strong>이었다.
          오픈소스의 최전선에 있던 느낌이었다.
        </p>
      </MSection>

      <MSection title="데이터 최적화 전략">
        <MCode>{`// 전체 데이터 파싱 후 당일 인덱스 추출
const todayMenu = allMenuData.filter(item =>
  isSameDay(item.date, new Date())
);
// 공유 스토리지에 저장 (앱 ↔ 위젯 공유)
await SharedStorage.setItem('todayMenu', JSON.stringify(todayMenu));`}</MCode>
        <p>위젯은 저장된 인덱스만 즉시 읽어오기 때문에 로딩이 거의 없다. 매일 밤 자동 갱신으로 항상 최신 데이터를 유지한다.</p>
      </MSection>

      <MSection title="서버 크롤링 → 클라이언트 크롤링으로 전환">
        <p>
          초기에는 서버에서 학교 홈페이지를 크롤링했다. 그런데 서버에서 접근하면
          <strong className="text-white/80"> 캡차가 발생</strong>했다.
          클라이언트 사이드 크롤링으로 전환했더니 캡차 문제가 해결됐고, 서버 운영 비용도 없앴다.
        </p>
      </MSection>

      <MSection title="결과">
        <MTable
          rows={[
            ['에브리타임 좋아요', '200+'],
            ['앱 스토어 다운로드', '100명+'],
          ]}
        />
        <p>
          혼자 기획하고, 혼자 개발하고, 혼자 출시하고, 실제 사람들이 쓰는 걸 확인하기까지 —
          그 전체 사이클을 1학년 1학기에 완주했다. 이후 모든 것의 출발점이 된 경험이다.
        </p>
      </MSection>
    </article>
  );
}
