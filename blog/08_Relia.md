# Relia — 블록체인 기반 NFT 게임 스토어 플랫폼

**카테고리:** 개인 프로젝트 · 사이드  
**상태:** 개발 완료  
**역할:** 기획 · 개발 1인  
**스택:** React · 블록체인 · NFT · Web3

---

## 한 줄 요약

블록체인 기술을 게임 아이템 유통에 적용한 NFT 기반 게임 스토어 플랫폼 프로토타입. 분산 웹 연구실 활동과 연계해 블록체인 개념을 실제 서비스에 구현하는 실험이었다.

---

## 아이디어

게임 아이템 거래에는 고질적인 문제가 있다. 아이템의 희귀성을 증명하기 어렵고, 거래 내역이 투명하지 않으며, 게임사가 서버를 닫으면 아이템이 사라진다.

NFT를 이용하면 아이템의 소유권을 블록체인에 기록해 이 문제를 해결할 수 있다. 게임사에 종속되지 않는 아이템 소유, 투명한 거래 내역, 진위 검증이 가능해진다.

Relia는 이 개념을 프론트엔드 수준에서 실제로 구현해본 프로토타입이다.

---

## 핵심 기능

**지갑 연동**
MetaMask 지갑과 연동해 사용자 인증을 처리한다. 로그인 대신 지갑 서명으로 신원을 확인하는 Web3 방식을 구현했다.

```javascript
// MetaMask 연결 및 서명
const accounts = await ethereum.request({
  method: 'eth_requestAccounts'
});
const signature = await ethereum.request({
  method: 'personal_sign',
  params: [message, accounts[0]]
});
```

**NFT 아이템 목록**
보유한 NFT 아이템을 시각적으로 표시하고, 각 아이템의 블록체인 상 거래 내역을 조회할 수 있다.

**마켓플레이스**
아이템 등록, 구매, 가격 제안 기능을 구현했다. 실제 온체인 트랜잭션 대신 테스트넷을 사용했다.

[ 마켓플레이스 메인 화면 스크린샷 첨부 ]
[ NFT 아이템 상세 화면 스크린샷 첨부 ]
[ 지갑 연동 화면 스크린샷 첨부 ]

---

## 기술적 도전

Web3.js와 ethers.js를 처음 사용하면서 블록체인과 프론트엔드 사이의 비동기 처리가 까다로웠다. 트랜잭션 확인을 기다리는 동안 UI 상태를 어떻게 관리할지, 실패한 트랜잭션을 어떻게 사용자에게 알릴지 등 일반 웹 개발과 다른 UX 패턴을 고민했다.

```javascript
// 트랜잭션 대기 상태 관리
const [txState, setTxState] = useState('idle'); // idle | pending | confirmed | failed

const buyItem = async (itemId) => {
  setTxState('pending');
  try {
    const tx = await contract.purchase(itemId, { value: price });
    await tx.wait(); // 블록 확정 대기
    setTxState('confirmed');
  } catch (err) {
    setTxState('failed');
  }
};
```

---

## 연계 배경

분산 웹 연구실 활동을 하면서 블록체인과 분산 시스템 관련 논문을 읽고 있었다. 이론으로만 접하는 것과 직접 구현해보는 건 다르다고 생각해, 배운 개념을 실제 서비스 형태로 만들어보는 실험이었다. KSC 2025 논문 주제(MLOps + 블록체인)와도 자연스럽게 연결됐다.

---

## 배운 것

Web3 개발은 일반 웹 개발과 비동기 흐름이 근본적으로 다르다. 트랜잭션이 "제출됨"과 "확정됨" 사이에 불확정한 시간이 존재하고, 이를 UX에서 어떻게 다룰지가 핵심 설계 과제다. 블록체인 기술이 실제 서비스에서 어떤 UX 제약을 만드는지 몸으로 이해할 수 있었다.
