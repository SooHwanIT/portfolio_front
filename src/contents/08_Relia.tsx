import type { JSX } from 'react';
import { MSection, MCode, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function Relia(): JSX.Element {
  return (
    <article>
      <MHeader
        title="Relia"
        subtitle="블록체인 기반 NFT 게임 스토어 플랫폼"
        period="개발 완료"
        accent="#a78bfa"
        tags={['React', 'Web3.js', 'ethers.js', 'MetaMask', 'NFT', 'Testnet']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        분산 웹 연구실에서 블록체인 논문을 읽으면서 계속 같은 질문이 들었다.
        "이걸 실제 서비스로 만들면 어떻게 생겼을까?"
        게임 아이템 거래는 좋은 실험 대상이었다 — 희귀성 증명, 거래 투명성, 서버 종료 후 자산 소멸.
        기존 중앙화 구조가 해결 못한 문제들을 블록체인으로 어떻게 다룰 수 있는지 직접 만들어봤다.
      </p>

      <MSection title="이론을 서비스 형태로 만든다는 것">
        <p>
          논문에 나오는 스마트 컨트랙트 개념을 실제로 배포하고, 메타마스크와 연결하고,
          트랜잭션이 블록에 기록되는 걸 직접 확인하는 과정은 읽는 것과 완전히 달랐다.
          Ethereum testnet에서 진짜 트랜잭션이 발생하고 가스비가 쓰이는 걸 처음 봤을 때,
          블록체인이 추상적인 개념이 아닌 작동하는 시스템이라는 게 실감났다.
        </p>
      </MSection>

      <MImage
        src="/projects/relia/릴리아 메인화면.png"
        alt="Relia 메인화면"
        caption="Relia 마켓플레이스 메인 화면"
      />

      <MSection title="MetaMask 지갑 연동">
        <MCode>{`// MetaMask 연결 및 서명
const accounts = await ethereum.request({
  method: 'eth_requestAccounts'
});
const signature = await ethereum.request({
  method: 'personal_sign',
  params: [message, accounts[0]]
});`}</MCode>
      </MSection>

      <MSection title="'제출됨'과 '확정됨' 사이">
        <p>
          Web3 개발에서 처음 당황한 부분이 이거였다. 일반 API는 요청하면 응답이 온다.
          트랜잭션은 다르다 — 제출한 뒤 블록에 실제로 기록될 때까지 수 초에서 수십 초가 걸린다.
          그 사이에 사용자에게 뭘 보여줘야 하는가. 이 UX 문제를 먼저 설계해야 했다.
        </p>
        <MCode>{`const [txState, setTxState] = useState('idle'); // idle | pending | confirmed | failed

const buyItem = async (itemId) => {
  setTxState('pending');
  try {
    const tx = await contract.purchase(itemId, { value: price });
    await tx.wait(); // 블록 확정 대기
    setTxState('confirmed');
  } catch (err) {
    setTxState('failed');
  }
};`}</MCode>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/relia/릴리아 앱 스토어 사진.png', alt: 'Relia 앱 스토어', caption: '앱 스토어' },
          { src: '/projects/relia/릴리아 S3 이용해서 설치하는 모습 사진.png', alt: 'Relia S3 설치', caption: 'S3 배포 과정' },
        ]}
      />
    </article>
  );
}
