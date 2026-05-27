import type { JSX } from 'react';
import { MSection, MCode, MTable, MQuote, MImage, MImageRow } from '../components/Modal';
import { MHeader } from './_MHeader';

export default function 멘토링캠프(): JSX.Element {
  return (
    <article>
      <MHeader
        title="한국장학재단 재능봉사 멘토링 캠프"
        subtitle="인천대 COHO 팀 · 4회 참여 · 팀장 3회"
        period="2024 하계 – 2025 동계"
        accent="#8b5cf6"
        tags={['Python', 'AI 기초', 'Mentoring', '한국장학재단', '팀장']}
      />

      <p className="text-white/65 leading-relaxed mb-8">
        한국장학재단 재능봉사 멘토링 캠프에 4번 참여했다. 처음엔 팀원으로 시작했고, 2회차부터는 팀장이 됐다.
        중학생들에게 파이썬을 가르치러 갔다가, 결국 내가 더 많이 배웠다.
      </p>

      <MSection title="참여 이력">
        <MTable
          rows={[
            ['2024 하계', '부천부곡중학교 · 팀원 (7인)'],
            ['2024 동계', '경주예일고등학교 · 팀장 (8인)'],
            ['2025 동계', '부천부곡중학교 · 팀장 (9인)'],
            ['2025 동계', '선린인터넷고등학교(모교) · 팀장 (10인)'],
          ]}
        />
      </MSection>

      <MSection title="이 코드 한 줄이 전부였다">
        <p>
          파이썬 기초(변수, 조건문, 반복문, 함수)와 AI 기초(머신러닝 개념, Google Teachable Machine 체험).
          코드를 처음 접하는 학생들에게 추상적인 개념부터 시작하면 안 된다.
          <strong className="text-white/80"> 실행해보고 뭔가 나오는 것</strong>이 먼저다.
        </p>
        <MCode>{`# 학생들이 처음 만드는 프로그램
name = input("너 이름이 뭐야? ")
print(f"반가워, {name}!")`}</MCode>
        <p className="text-white/50 italic">이 한 줄이 실행됐을 때 학생들 얼굴이 밝아지는 걸 네 번 봤다.</p>
      </MSection>

      <MImageRow
        images={[
          { src: '/activities/mentoring/재능봉사캠프 30기 사진.png', alt: '재능봉사 캠프 30기', caption: '재능봉사 캠프 30기' },
          { src: '/activities/mentoring/재능봉사 캠프 30기 사진2.png', alt: '재능봉사 캠프 30기 사진2', caption: '캠프 현장' },
        ]}
      />

      <MSection title="새벽 4시, 팀원 간에 금이 갔다">
        <p>
          캠프는 1박 2일로 진행됐다. 낮에는 수업, 밤에는 다음날 준비.
          새벽 4–5시까지 작업하는 날이 이어지면서 피로가 쌓였다.
          준비를 많이 하는 멘토와 그렇지 않은 멘토 사이에 불균형이 드러났고, 분위기가 굳었다.
          공개적으로 터뜨리는 대신 개별 대화를 먼저 청했다. 각자의 상황을 들었고,
          잘하는 것에 따라 역할을 다시 나눴다. 준비가 어려운 멘토에게는 진행과 발표를,
          준비를 잘하는 멘토에게는 콘텐츠 제작을 맡겼다.
          그렇게 팀이 끝까지 유지됐다.
        </p>
      </MSection>

      <MSection title="마지막 캠프 — 내가 졸업한 학교였다">
        <p>
          4회차 캠프 장소가 선린인터넷고등학교였다.
          고등학교 3년을 다닌 곳, 지금도 익숙한 복도와 교실.
          거기서 후배들 앞에 섰다. 내가 고등학생일 때 선배들이 하던 역할을
          이제 내가 하고 있다는 게 그날 처음 실감났다.
        </p>
      </MSection>

      <MSection title="나중에 온 연락 한 통">
        <MQuote>"그때 선생님 덕분에 코딩이 재밌어졌어요."</MQuote>
        <p>
          첫 번째 캠프(2024 하계)에서 가르쳤던 중학생이 성인이 되어 연락해왔다.
          그 메시지를 받는 순간, 네 번의 캠프 동안 새벽을 버텼던 이유가 이거였구나 싶었다.
          기술을 전달하는 것 너머의 무언가. 그게 뭔지는 설명하기 어렵지만, 그 메시지가 증거였다.
        </p>
      </MSection>

      <MImage
        src="/activities/mentoring/미추홀구 진로교육지원센터 대학생 멘토단 위촉장.jpg"
        alt="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
        caption="미추홀구 진로교육지원센터 대학생 멘토단 위촉장"
      />
    </article>
  );
}
