# portfolio_v3

최수환 포트폴리오 · 이력서. 대기업 IT 풀스택 + AX 지원용. 스크롤 없는 한 화면 + 왼쪽 사이드바 + 탭 다섯 개(소개 · 프로젝트 · 수상 · 연구·활동 · 교육·멘토링).
40 – 50대 면접관이 1280×720 화면에서 스크롤 없이 훑어 읽는 것을 기준으로 만들었다.

## 어떻게 보는가

- 이동: 사이드바 클릭 / 마우스 휠 / `↑` `↓` / 숫자키 `1`–`5`
- `0` 또는 사이드바 "한 장 보기": 다섯 탭 내용을 한 문서로 펼친다. 여기서 인쇄(PDF)가 된다.
- 1240×700 보다 작은 화면(휴대폰 · 태블릿 · 작은 노트북)에서는 한 장 보기가 사이트 전체가 된다.
- `?view=resume`: A4 이력서. 사이드바 "이력서 PDF 저장"이 이 페이지를 열고 인쇄 창을 띄운다. 내용은 `src/resume.ts`.
- 운영체제의 "움직임 줄이기"가 켜져 있으면 전환 효과를 건너뛴다.

## 만든 방식

- Vite + React 19 + TypeScript + framer-motion. Tailwind · Three.js 없음.
- 전환은 "노광": 1px 선이 무대를 가로지르며 이전 화면을 지우고 새 화면을 드러내고, 드러난 내용이 0.4초 동안 또렷해진다(선은 0.55초) (`src/components/Stage.tsx`).
- 평면 UI: 어두운 단색 면, 1px 구분선, 글자 굵기와 색으로 위계, 강조색 하나(`#e8ff47`). 글꼴은 Pretendard + 모노스페이스.
- 모든 내용은 `src/data.ts` 한 파일에 있다. 글과 사진을 고치려면 여기만 보면 된다.

## 폴더

```
src/data.ts               내용 전부 (프로필 · 프로젝트 · 수상 · 논문 · 활동 · 교육)
src/components/Stage.tsx  탭 전환(노광) · 마우스 기울기 · 램프 · 필름 가장자리 · 프레임 카운터
src/components/Sidebar.tsx
src/panels/*              탭별 화면과 CSS (ab- pj- aw- rs- tc- ov- 접두사)
src/panels/Overview.tsx   한 장 보기 (인쇄용 CSS 포함)
src/darkroom/             셔터·필름 소리 합성, 램프·그레인 CSS
public/projects|awards|activities   사진 (webp)
public/og.png, favicon.svg          공유 카드 · 아이콘
tools/og.ps1              OG 이미지 다시 만들기 (PowerShell, System.Drawing)
tools/optimize-images.mjs public 사진을 webp 로 바꾸고 data.ts 경로를 같이 고친다
tools/capstone-figures.mjs 캡스톤 점수판(runs/scoreboard.md)에서 정답률 그래프 · 구조도 SVG 생성
src/resume.ts             이력서 내용 (개조식 · 서술어 금지)
```

## 실행

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # dist/
```

사진을 새로 넣었으면 `node tools/optimize-images.mjs` 를 한 번 돌린다. 1600px 넘는 가로는 줄이고 webp 로 바꾼 뒤 원본은 지운다.

## 확인 기준

- 1280×720 에서 다섯 탭 모두 패널 안에서 넘치지 않을 것. 사이드바 내용이 길어져 `.stage` 높이가 창보다 커지지 않을 것.
- 375px 폭에서 가로 스크롤이 생기지 않을 것.
- 사실만 적는다. 숫자는 근거가 있을 때만, 역할은 실제 역할대로.
