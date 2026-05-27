import type { JSX } from 'react';
import { MSection, MCode, MTable, MQuote, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 도서관QR앱(): JSX.Element {
  return (
    <article>
      <MHeader
        title="인천대 도서관 QR 앱"
        subtitle="30초를 5초로 줄인 이야기"
        period="2023 (현재 내림)"
        accent="#3b82f6"
        tags={['React Native', 'Widget', 'Proxy', '앱 스토어 출시']}
      />

      <MSection title="도서관 계단 앞에서 문제를 발견했다">
        <p>
          도서관 지하로 내려가는 계단 앞. 반복적으로 보이는 장면이 있었다.
          핸드폰을 바라보며 멈춰 서있는 사람들.
          학교 앱을 열고 → 로그인 확인하고 → QR 메뉴를 찾고 →
          지하 인터넷이 느려 로딩이 끝나길 기다리는 과정이었다. 30초가 넘는 경우도 있었다.
        </p>
      </MSection>

      <MSection title="만들기 전에 수요조사 먼저">
        <p>
          개발 전에 에브리타임에 수요조사 게시글을 먼저 올렸다.
        </p>
        <MQuote>"도서관 QR을 홈 화면 위젯으로 바로 볼 수 있으면 쓰시겠어요?"</MQuote>
        <p>
          반응이 확실했다. 만들고 싶어서 만드는 게 아니라, 쓰는 사람이 있다는 확인을 먼저 하는
          습관을 이때 들였다.
        </p>
      </MSection>

      <MSection title="기술적 접근">
        <p>
          학교 도서관 앱을 분석했다. QR을 불러오는 API 요청 방식이 노출되어 있었다.
          프록시를 통해 QR 데이터를 직접 가져오는 방식으로 구현했다.
        </p>
        <MCode>{`// 학교 도서관 API 프록시 요청
const qrData = await fetch(PROXY_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ studentId, token })
});
return <QRCode value={qrData.qrString} size={200} />;`}</MCode>
      </MSection>

      <MSection title="개선 효과">
        <MTable
          rows={[
            ['기존', '앱 열기 → 메뉴 탐색 → 로딩 대기 → 30초+'],
            ['개선', '위젯 탭 → 즉시 QR 표시 → 5초 이내'],
          ]}
        />
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/library-qr/학산 원터치 QR 위젯 위젯 사진.png', alt: '도서관 QR 위젯', caption: '홈 화면 위젯' },
          { src: '/projects/library-qr/학산 원터치 QR 위젯 플레이스토어 사진.png', alt: '플레이스토어', caption: '플레이스토어 등록' },
        ]}
      />

      <MImage
        src="/projects/library-qr/학산 원터치 QR 위젯 에타 좋아요 받은 사진 .png"
        alt="에브리타임 반응"
        caption="에브리타임에서의 반응"
      />

      <MSection title="배운 것">
        <p>
          이 프로젝트에서 <strong className="text-white/80">문제 발견 → 수요 확인 → 개발 → 측정</strong> 사이클을
          혼자 완주한 첫 경험을 했다. 학교 도서관 시스템이 업데이트되면서 API 구조가 바뀌었고 앱은 내렸지만,
          이 경험에서 쌓은 습관은 이후 모든 프로젝트에 남아있다.
        </p>
      </MSection>
    </article>
  );
}
