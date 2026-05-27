import type { JSX } from 'react';
import { MSection, MCode, MTable, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function Attune(): JSX.Element {
  return (
    <article>
      <MHeader
        title="Attune"
        subtitle="멀티모달 AI 심리 상담 시스템"
        period="2025.07 – 2026.05"
        accent="#8b5cf6"
        tags={['React', 'Three.js', 'VRM', 'WebSocket', 'TypeScript', 'FastAPI']}
      />

      <MSection title="말하지 못한 감정까지 읽는다">
        <p>
          텍스트 기반 AI 챗봇은 사용자의 감정 중 <strong className="text-white/80">93%를 놓친다.</strong>
          인간이 감정을 전달하는 채널은 말의 내용(7%), 목소리 톤(38%), 표정·몸짓(55%)으로 구성된다.
          Attune은 웹캠으로 표정을, 마이크로 음성을, 텍스트 입력으로 내용을 동시에 분석해
          진짜 감정 상태를 추론한다.
        </p>
      </MSection>

      <MImage
        src="/projects/attune/어튠 메인페이지.png"
        alt="Attune 메인 페이지"
        caption="Attune 서비스 메인 화면"
      />

      <MSection title="시스템 아키텍처">
        <MCode>{`사용자 입력 (웹캠 + 마이크 + 텍스트)
       ↓
[AI 서버 - FastAPI]
  ├── DeepFace      → 표정 감정 분류
  ├── SpeechBrain   → 음성 감정 분류
  └── KLUE-BERT     → 텍스트 감정 분류
       ↓
  앙상블 → 최종 감정 상태 도출
       ↓
  LoRA 파인튜닝 LLM → 동적 페르소나 조절 → CBT 5단계 응답
       ↓
[Frontend - React]
  └── WebSocket 수신 → VRM 아바타 제어 → 실시간 렌더링`}</MCode>
        <MTable
          rows={[
            ['Frontend', 'React + TypeScript + Vite (Vercel 배포)'],
            ['API Server', 'Spring Boot + MySQL'],
            ['AI Server', 'FastAPI + Redis + PyTorch (GPU 인스턴스)'],
            ['Infra', 'AWS EC2 + Docker + GitHub Actions + Nginx'],
          ]}
        />
      </MSection>

      <MSection title="살아있는 아바타 — Three.js + VRM">
        <p>
          Three.js와 @pixiv/three-vrm 라이브러리를 조합해 아바타를 구현했다.
          감정 타입별로 표정만 바꾸는 게 아니라
          <strong className="text-white/80"> 눈동자 방향, 호흡 리듬, 고개 기울기</strong>까지
          종합적으로 제어해 아바타가 살아있는 것처럼 보이게 했다.
        </p>
        <MCode>{`// AI 서버에서 감정 결과 수신
socket.on('emotion', ({ type, intensity }) => {
  vrm.expressionManager.setValue(type, intensity);
  updateBodyLanguage(type, intensity); // 눈 깜빡임, 고개 방향
});`}</MCode>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/attune/어튠 상담 페이지.png', alt: 'Attune 상담 페이지', caption: '3D 아바타 상담 화면' },
          { src: '/projects/attune/어튠 상담대기페이지.png', alt: 'Attune 상담 대기', caption: '상담 대기 화면' },
        ]}
      />

      <MSection title="WebSocket 실시간 연동">
        <MCode>{`// 재연결 로직 (지수 백오프)
function reconnect(attempt = 0) {
  const delay = Math.min(1000 * 2 ** attempt, 30000);
  setTimeout(() => {
    ws = new WebSocket(WS_URL);
    ws.onclose = () => reconnect(attempt + 1);
  }, delay);
}`}</MCode>
      </MSection>

      <MSection title="11개월, 팀을 이끈다는 것">
        <p>
          나머지 팀원 3명은 모두 협업 경험이 없었다. 첫 미팅에서 "이번 주까지 뭘 할지"
          아무도 말하지 못하는 상황을 보고 내가 주도권을 잡았다. 매 회의에서 구체적인 목표를 제시하고,
          역할을 분배했으며, TDD나 유저 플로우 같은 개발 절차를 팀원들에게 직접 설명했다.
        </p>
        <p>
          중간에 팀원 한 명이 번아웃으로 연락이 끊긴 적도 있었다. 개인적으로 연락해 상황을 듣고,
          담당 범위를 조정해 다시 합류시켰다. 11개월을 버텼고, 결과적으로
          <strong className="text-white/80"> 배포까지 완주했다.</strong>
        </p>
      </MSection>

      <MImageRow
        images={[
          { src: '/projects/attune/어튠 마이페이지.png', alt: 'Attune 마이페이지', caption: '마이페이지' },
          { src: '/projects/attune/어튠 기록페이지.png', alt: 'Attune 기록페이지', caption: '상담 기록 페이지' },
          { src: '/projects/attune/어튠  컨텐츠페이지.png', alt: 'Attune 컨텐츠', caption: '콘텐츠 페이지' },
        ]}
      />
    </article>
  );
}
