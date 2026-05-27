import type { JSX } from 'react';
import { MSection, MCode, MTable, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function KSC2025논문(): JSX.Element {
  return (
    <article>
      <MHeader
        title="KSC 2025 학술 논문 투고"
        subtitle="한국정보과학회 (KSC 2025)"
        period="2025"
        accent="#00e5ff"
        tags={['MLOps', 'Blockchain', 'AI 신뢰성', '학부 독립 연구', 'KSC 2025']}
      />

      <MSection title="논문 주제">
        <p className="text-white/80 font-medium">
          "MLOps 환경에서 AI 데이터 및 모델 신뢰성 향상을 위한 블록체인 기술"
        </p>
        <p className="mt-2">
          MLOps 파이프라인에서 AI 모델과 학습 데이터의 신뢰성을 블록체인으로 보장하는
          아키텍처를 제안한 논문. 학부생으로서 처음 완성한 독립 연구다.
        </p>
      </MSection>

      <MSection title="왜 이 주제인가">
        <p>
          AI 서비스가 확산되면서 모델의 신뢰성 문제가 부각됐다.
          MLOps 환경에서는 수많은 실험과 모델 버전이 쌓이는데, 이를 중앙화된 스토리지에만 의존하면
          학습 데이터 변조, 모델 버전 추적 불가, 배포 후 무단 수정 등의 문제가 생긴다.
          의료·금융·자율주행처럼 신뢰성이 핵심인 분야에서 이 문제는 치명적이다.
        </p>
      </MSection>

      <MSection title="제안 아키텍처">
        <MCode>{`[학습 데이터] → 해시 생성 → 블록체인에 기록
[모델 파일]   → 해시 생성 → 블록체인에 기록
[배포 이벤트] → 트랜잭션 → 블록체인에 기록

검증 시:
현재 파일의 해시 == 블록체인 기록 해시 → 무결성 확인`}</MCode>
        <p>
          데이터나 모델 자체를 블록체인에 올리는 게 아니라
          (용량 문제로 불가능),
          <strong className="text-white/80"> 해시값과 메타데이터만 기록</strong>해 무결성을 검증한다.
        </p>
      </MSection>

      <MImage
        src="/activities/conference/학회 포스터 이미지.png"
        alt="KSC 2025 학회 포스터"
        caption="KSC 2025 학회 포스터"
      />

      <MImageRow
        images={[
          { src: '/activities/conference/학회 참가 사진 1.jpg', alt: '학회 참가 사진 1', caption: '학회 참가' },
          { src: '/activities/conference/학회 참가 사진 2.jpg', alt: '학회 참가 사진 2', caption: '학회 현장' },
        ]}
      />

      <MSection title="처음 경험한 것들">
        <MTable
          rows={[
            ['논문 읽기', 'Abstract → Introduction → Conclusion 순으로 전체 그림 먼저 파악 — 3개월 뒤 속도 향상'],
            ['관련 연구 분석', '"이미 누군가 했을 것 같다"는 불안과 "기여가 된다"는 확신 사이에서 교수님과 많은 대화'],
            ['논문 쓰기', '정확한 용어 선택, 논리적 근거 연결, 수동태 중심 학술 문체 — 코딩과 전혀 다른 기술'],
          ]}
        />
      </MSection>

      <MSection title="코딩과 완전히 다른 기술이었다">
        <p>
          논문 쓰기는 코드 짜기와 전혀 다르다. 정확한 용어 선택, 수동태 중심 학술 문체,
          기존 연구와의 차별점을 한 문장으로 정리하는 것 — 이건 컴파일러가 잡아주지 않는다.
          학부생 혼자 주제를 잡고, 아키텍처를 설계하고, 논문을 완성해서 투고한 것 자체가 성취였다.
          "문제를 정의하고, 솔루션을 제안하고, 그 근거를 글로 설명할 수 있는 개발자"가 되고 싶다는
          방향이 이때 선명해졌다.
        </p>
      </MSection>
    </article>
  );
}
