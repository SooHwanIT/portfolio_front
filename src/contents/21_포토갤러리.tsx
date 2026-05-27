import type { JSX } from 'react';
import { MSection, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 포토갤러리(): JSX.Element {
  return (
    <article>
      <MHeader
        title="Photo Gallery"
        subtitle="활동 사진첩 — 프로젝트 · 수상 · 발표 · 멘토링"
        accent="#f59e0b"
        tags={['Projects', 'Awards', 'Activities', 'Mentoring', 'Conference']}
      />

      <MSection title="프로젝트 스크린샷">
        <p className="text-white/50 text-sm mb-4">개발한 서비스들의 화면</p>

        <p className="text-white/40 text-xs mb-2 font-mono">— Attune</p>
        <MImageRow
          images={[
            { src: '/projects/attune/어튠 메인페이지.png', alt: 'Attune 메인', caption: 'Attune 메인' },
            { src: '/projects/attune/어튠 상담 페이지.png', alt: 'Attune 상담', caption: 'Attune 상담' },
            { src: '/projects/attune/어튠 마이페이지.png', alt: 'Attune 마이', caption: 'Attune 마이페이지' },
          ]}
        />
        <MImageRow
          images={[
            { src: '/projects/attune/어튠 기록페이지.png', alt: 'Attune 기록', caption: '기록 페이지' },
            { src: '/projects/attune/어튠 상담대기페이지.png', alt: 'Attune 대기', caption: '상담 대기' },
            { src: '/projects/attune/어튠  컨텐츠페이지.png', alt: 'Attune 컨텐츠', caption: '콘텐츠 페이지' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— etyvota</p>
        <MImageRow
          images={[
            { src: '/projects/etyvoca/에타이보카 메인화면.png', alt: 'etyvota 메인', caption: 'etyvota 메인' },
            { src: '/projects/etyvoca/etyvoca-dashboard.png', alt: 'etyvota 대시보드', caption: '대시보드' },
          ]}
        />
        <MImageRow
          images={[
            { src: '/projects/etyvoca/etyvoca-quiz-choice (1).png', alt: 'etyvota 퀴즈', caption: '퀴즈' },
            { src: '/projects/etyvoca/etyvoca-word-study-grid (1).png', alt: 'etyvota 단어', caption: '단어 학습' },
            { src: '/projects/etyvoca/etyvoca-stats (1).png', alt: 'etyvota 통계', caption: '통계' },
          ]}
        />
        <MImageRow
          images={[
            { src: '/projects/etyvoca/etyvoca-bookmarks (1).png', alt: 'etyvota 북마크', caption: '북마크' },
            { src: '/projects/etyvoca/etyvoca-player-mode (1).png', alt: 'etyvota 플레이어', caption: '플레이어 모드' },
            { src: '/projects/etyvoca/etyvoca-test-mode (1).png', alt: 'etyvota 테스트', caption: '테스트 모드' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— Haluta</p>
        <MImageRow
          images={[
            { src: '/projects/haluta/하루타 메인 사진.png', alt: 'Haluta 메인', caption: '메인 화면' },
            { src: '/projects/haluta/하루타 결과화면.png', alt: 'Haluta 결과', caption: '결과 화면' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— Relia</p>
        <MImageRow
          images={[
            { src: '/projects/relia/릴리아 메인화면.png', alt: 'Relia 메인', caption: 'Relia 메인' },
            { src: '/projects/relia/릴리아 앱 스토어 사진.png', alt: 'Relia 앱스토어', caption: '앱 스토어' },
            { src: '/projects/relia/릴리아 S3 이용해서 설치하는 모습 사진.png', alt: 'Relia S3', caption: 'S3 배포' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— 한걸음</p>
        <MImageRow
          images={[
            { src: '/projects/hangeoleum/한걸음 프론트 사진.png', alt: '한걸음 앱', caption: '한걸음 앱' },
          ]}
        />

        <p className="text-white/40 text-xs mb-2 mt-6 font-mono">— 도서관 QR 앱</p>
        <MImageRow
          images={[
            { src: '/projects/library-qr/학산 원터치 QR 위젯 위젯 사진.png', alt: 'QR 위젯', caption: '홈 화면 위젯' },
            { src: '/projects/library-qr/학산 원터치 QR 위젯 플레이스토어 사진.png', alt: 'QR 플레이스토어', caption: '플레이스토어' },
          ]}
        />
        <MImage
          src="/projects/library-qr/학산 원터치 QR 위젯 에타 좋아요 받은 사진 .png"
          alt="에브리타임 반응"
          caption="에브리타임 반응"
        />
      </MSection>

      <MSection title="수상 & 대회">
        <MImageRow
          images={[
            { src: '/awards/정보기술대학 공식 SNS 개발대회 상장.jpg', alt: 'SNS 개발대회 대상', caption: 'SNS 개발대회 대상' },
            { src: '/awards/학생설계융합전공대회 상장.jpg', alt: '학생설계 우수상', caption: '학생설계 우수상' },
          ]}
        />
        <MImage
          src="/awards/AI 교육지원시스템버그찾기대회 수상판넬.jpg"
          alt="AI 버그 대회 우수상"
          caption="AI 학생지원 시스템 버그 찾기 대회 우수상"
        />
      </MSection>

      <MSection title="학회 & 컨퍼런스">
        <MImage
          src="/activities/conference/학회 포스터 이미지.png"
          alt="KSC 2025 학회 포스터"
          caption="KSC 2025 포스터"
        />
        <MImageRow
          images={[
            { src: '/activities/conference/학회 참가 사진 1.jpg', alt: '학회 참가 1', caption: '학회 참가' },
            { src: '/activities/conference/학회 참가 사진 2.jpg', alt: '학회 참가 2', caption: '학회 현장' },
          ]}
        />
      </MSection>

      <MSection title="GDGoC 세션 발표">
        <MImageRow
          images={[
            { src: '/activities/gdg/GDG 세션 발표 줌 사진.jpg', alt: 'GDG 줌 발표', caption: '온라인 세션' },
            { src: '/activities/gdg/GDG 세션 발표 다른 사람 찍은거.png', alt: 'GDG 오프라인 발표', caption: '오프라인 세션' },
          ]}
        />
      </MSection>

      <MSection title="멘토링 & 교육">
        <MImageRow
          images={[
            { src: '/activities/mentoring/재능봉사캠프 30기 사진.png', alt: '재능봉사 캠프 30기', caption: '재능봉사 캠프 30기' },
            { src: '/activities/mentoring/재능봉사 캠프 30기 사진2.png', alt: '재능봉사 캠프', caption: '캠프 활동' },
          ]}
        />
        <MImage
          src="/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.jpg"
          alt="멘토단 위촉장"
          caption="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
        />
      </MSection>

      <MSection title="한걸음 팀">
        <MImageRow
          images={[
            { src: '/projects/hangeoleum/한걸음 단체사진.jpg', alt: '한걸음 단체사진', caption: '팀원들과 함께' },
            { src: '/projects/hangeoleum/한걸음 투표 사진.jpg', alt: '코엑스 투표', caption: '코엑스 현장 투표' },
            { src: '/projects/hangeoleum/한걸음 수상 사진.jpg', alt: '한걸음 수상', caption: 'SW경진대회 우수상' },
          ]}
        />
      </MSection>
    </article>
  );
}
