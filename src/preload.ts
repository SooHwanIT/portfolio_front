import { awards, paper, projects, teachingExtra } from './data';

/**
 * 탭을 처음 열 때 사진이 늦게 뜨는 것을 막는다.
 * 첫 화면이 다 그려지고 브라우저가 한가할 때, 탭마다 처음 보이는 사진만 미리 받아 둔다.
 * (프로젝트는 첫 컷만 — 나머지 컷은 고를 때 받는다. 데이터 절약 모드면 건너뛴다.)
 */
export function preloadTabImages() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;

  const srcs = new Set<string>();
  for (const p of projects) {
    const shots = p.shots ?? [];
    // 세로 화면 프로젝트는 컷이 한꺼번에 보인다
    (p.portrait ? shots : shots.slice(0, 1)).forEach((s) => srcs.add(s.src));
  }
  awards.forEach((a) => a.image && srcs.add(a.image));
  teachingExtra.photos.forEach((p) => srcs.add(p.src));
  collectSrcs(paper).forEach((s) => srcs.add(s));

  const list = [...srcs];
  let i = 0;
  // 한 번에 몰아 받지 않고 두 장씩 — 사용자가 먼저 누른 탭의 요청을 막지 않게
  const next = () => {
    let pending = 0;
    for (let k = 0; k < 2 && i < list.length; k++, i++) {
      pending++;
      const img = new Image();
      img.decoding = 'async';
      // 두 장이 다 끝나면 다음 두 장
      img.onload = img.onerror = () => { if (--pending === 0 && i < list.length) schedule(next); };
      img.src = encodeURI(list[i]);
    }
  };
  schedule(next);
}

function schedule(fn: () => void) {
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  if (ric) ric(fn, { timeout: 1500 });
  else window.setTimeout(fn, 200);
}

/** 데이터 구조 안의 '/...webp|png|jpg' 경로를 모두 찾는다(활동 · 논문 데이터 모양이 제각각이라). */
function collectSrcs(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') {
    if (/^\/.+\.(webp|png|jpe?g)$/i.test(v)) out.push(v);
  } else if (Array.isArray(v)) v.forEach((x) => collectSrcs(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => collectSrcs(x, out));
  return out;
}
