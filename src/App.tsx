import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NavContext, type Nav } from './nav';
import { preloadTabImages } from './preload';
import { sections, type SectionId } from './data';
import { Overview } from './panels/Overview';
import { MobileGallery } from './panels/MobileGallery';
import { Resume } from './panels/Resume';
import { play } from './darkroom/sound';
import './darkroom/darkroom.css';

// 좁은 화면(휴대폰·태블릿 세로)에서는 3D 무대 대신 한 장 보기를 그대로 내보낸다.
// 사이드바가 들어갈 자리가 없고, 전환 효과는 터치 기기에서 의미가 없다.
// 탭 화면은 1240×700 이상에서만 넘치지 않는다 — 그보다 작은 노트북 · 태블릿도 한 장 보기로
const MOBILE_Q = '(max-width: 1239px), (max-height: 699px)';

// 넓은 화면 덩어리(framer-motion · 탭 패널)는 따로 받는다. 넓은 화면이면 첫 렌더 전에 바로 받기 시작한다.
const loadDesktop = () => import('./Desktop');
if (typeof window !== 'undefined' && !window.matchMedia(MOBILE_Q).matches) void loadDesktop();
const Desktop = lazy(loadDesktop);
function useMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_Q).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_Q);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return m;
}

export default function App() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  // 한 장 보기(인쇄용) 모드. ?view=all 로 열면 바로 이 모드 — 인쇄·PDF 링크 공유용
  const [overview, setOverview] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('view') === 'all');
  // 이력서(A4) 모드 — ?view=resume 로 바로 열 수 있다(이력서 링크 공유용)
  const [resumeOpen, setResumeOpen] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('view') === 'resume');
  const mobile = useMobile();
  const lock = useRef(0);

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= sections.length || next === index) return;
      setDir(next > index ? 1 : -1);
      setIndex(next);
      play('shutter');
    },
    [index],
  );

  // 넓은 화면: 첫 화면이 다 뜬 뒤 다른 탭의 사진을 미리 받아 둔다(탭을 열 때 사진이 늦게 뜨지 않게)
  useEffect(() => {
    if (mobile) return;
    const run = () => preloadTabImages();
    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
    return () => window.removeEventListener('load', run);
  }, [mobile]);

  // 이력서 PDF: 한 장 보기를 연 뒤 화면이 그려지면 인쇄 창(PDF로 저장)을 띄운다
  const printPdf = useCallback(() => {
    setResumeOpen(true);
    window.setTimeout(() => window.print(), 300);
  }, []);

  // 역량 지도 → 근거 프로젝트로 이동
  const [focusProject, setFocusProject] = useState<string | null>(null);
  const nav = useMemo<Nav>(
    () => ({
      focusProject,
      open: (section, project) => {
        setFocusProject(project ?? null);
        go(sections.findIndex((s) => s.id === section));
      },
    }),
    [focusProject, go],
  );

  // 휠: 스크롤 대신 섹션 전환 (한 번에 한 칸, 700ms 잠금 — 전환 0.55초 + 여유)
  useEffect(() => {
    if (resumeOpen) return; // 이력서는 자체 Esc 처리
    if (overview) {
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOverview(false);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 24) return;
      const now = Date.now();
      if (now < lock.current) return;
      lock.current = now + 700;
      go(index + (e.deltaY > 0 ? 1 : -1));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') go(index + 1);
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') go(index - 1);
      else if (/^[1-5]$/.test(e.key)) go(Number(e.key) - 1);
      else if (e.key === '0') setOverview(true);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [index, go, overview, resumeOpen]);

  const current: SectionId = sections[index].id;

  if (resumeOpen) return <Resume onClose={() => { setResumeOpen(false); if (location.search) history.replaceState(null, '', location.pathname); }} />;
  if (mobile) return <MobileGallery />;
  if (overview) return <Overview onClose={() => setOverview(false)} />;

  return (
    <NavContext.Provider value={nav}>
      <Suspense fallback={<div className="app-loading" />}>
        <Desktop
          current={current}
          index={index}
          dir={dir}
          onSelect={(id) => { setFocusProject(null); go(sections.findIndex((s) => s.id === id)); }}
          onOverview={() => setOverview(true)}
          onPdf={printPdf}
        />
      </Suspense>
    </NavContext.Provider>
  );
}
