import type { JSX } from 'react';
import { MSection, MCode, MTable, MQuote, MImage } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 진로특강(): JSX.Element {
  return (
    <article>
      <MHeader
        title="인천 지역 중·고교 진로 특강"
        subtitle="8개교 컴퓨터공학 멘토"
        period="2024 – 2025"
        accent="#f59e0b"
        tags={['Career', 'Lecture', 'GPT API', 'AWS S3', '8개교', '계양구·미추홀구']}
      />

      <MSection title="특강을 진행한 학교">
        <MTable
          rows={[
            ['고등학교 (3교)', '효성고 · 작전고 · 예일고'],
            ['중학교 (5교)', '계양중 · 북인천여중 · 북인천중 · 용현중 · 제물포여중'],
          ]}
        />
      </MSection>

      <p className="text-white/65 leading-relaxed mb-8">
        진로 특강 의뢰를 받고 먼저 기존 자료들을 찾아봤다. 전부 같은 구조였다 —
        개발자가 앞에 서서 50분 동안 설명하고, 학생들은 듣는다.
        그 방식은 안 된다고 생각했다. 직접 해봐야 기억에 남는다.
        수업 한 타임 안에 학생이 손을 움직이게 만들려면, 도구를 먼저 만들어야 했다.
      </p>

      <MSection title="그래서 도구를 직접 만들었다">
        <p>
          강의 슬라이드 대신 두 개의 웹 도구를 직접 개발해서 수업에 들고 갔다.
        </p>
      </MSection>

      <MSection title="도구 1 — 5분 완성 진로 검사 웹페이지">
        <p>
          기존 진로 검사는 1시간이 걸린다. 핵심 문항만 추려
          <strong className="text-white/80"> 5분 완료형</strong> 진로 검사 웹페이지를 직접 제작했다.
          수업 시작 5분 만에 학생들이 자신의 진로 성향을 확인하고, 그것을 바탕으로 수업 내용과 연결할 수 있었다.
        </p>
      </MSection>

      <MSection title="도구 2 — AI 명함 웹 배포 체험 시스템">
        <MCode>{`학생 정보 입력 (이름, 관심사, 장래희망)
    ↓
GPT API → 개인화된 명함 HTML 생성
    ↓
AWS S3 버킷 자동 업로드
    ↓
실제 URL 생성 → 학생에게 공유`}</MCode>
        <p>
          수업 한 타임 안에 <strong className="text-white/80">배포의 전 과정</strong>을 체험하게 했다.
          반 친구들끼리 서로 만든 웹페이지 URL을 나눠보는 그 분위기.
        </p>
        <MQuote>"저도 이런 거 만들 수 있어요?" — 이 질문이 나왔을 때가 특강이 성공한 순간이다.</MQuote>
      </MSection>

      <MImage
        src="/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.jpg"
        alt="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
        caption="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
      />

      <MSection title="8개교를 다니며 알게 된 것">
        <p>
          같은 수업인데 학교마다, 반마다 반응이 달랐다.
          중학교 1학년과 고등학교 2학년의 눈높이가 다르고, 이과 반과 문과 반의 배경이 다르다.
          "코딩이 어렵다"는 선입견을 가진 학생들을 처음 5분 안에 바꾸지 못하면 나머지 수업은 의미가 없다.
          아주 쉬운 것부터 시작해서 성공 경험을 먼저 만들고, 점점 복잡한 것을 보여주는 순서.
          8번을 반복하면서 이 흐름이 정답이라는 걸 확인했다.
          이 능력은 이후 팀 내 비개발 직군과 소통하거나, 사용자 관점에서 설계할 때 그대로 활용된다.
        </p>
      </MSection>
    </article>
  );
}
