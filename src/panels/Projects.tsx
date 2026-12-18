import './Projects.css';
import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import { Hl } from '../hl';
import { diagramShots, featuredProjects, otherProjectsInTab, type Project, type Shot } from '../data';
import { useNav } from '../nav';
import { useStageTilt } from '../components/stageTilt';
import { play } from '../darkroom/sound';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const pad2 = (n: number) => String(n).padStart(2, '0');

// 먼저 보여줄 프로젝트(featured)를 앞 그룹으로, 나머지는 뒤 그룹으로. 라벨은 그룹 이름만 쓴다.
const ordered: Project[] = [...featuredProjects, ...otherProjectsInTab];
const groups: { label: string; items: Project[] }[] = [
  { label: '주요 프로젝트', items: featuredProjects },
  { label: '기타 프로젝트', items: otherProjectsInTab },
];

export function Projects() {
  // 소개 탭 역량 지도에서 넘어왔으면 그 프로젝트를 먼저 고른다
  const { focusProject } = useNav();
  const [sel, setSel] = useState(() => Math.max(0, ordered.findIndex((x) => x.id === focusProject)));
  // 프로젝트별로 고른 컷. 처음에는 첫 컷부터.
  const [picked, setPicked] = useState<Record<string, number>>({});
  // 컷을 바꿀 때마다 와이프 방향을 번갈아 쓴다.
  const [dir, setDir] = useState(0);

  const p = ordered[sel];
  const pick = (id: string, i: number) => {
    if ((picked[id] ?? 0) === i) return;
    play('advance'); // 필름 감기는 소리 — 실제로 컷이 바뀔 때만
    setPicked((m) => ({ ...m, [id]: i }));
    setDir((d) => d ^ 1);
  };
  const select = (i: number) => {
    if (i === sel) return;
    setSel(i);
    play('advance');
  };

  return (
    <div className="pj">
      <div className="pj-list">
        {groups.map((g) => (
          <section className="pj-group" key={g.label}>
            <div className="pj-group-label">{g.label}</div>
            <ul>
              {g.items.map((it) => {
                const i = ordered.indexOf(it);
                return (
                  <li key={it.id}>
                    <button className={`pj-row${i === sel ? ' on' : ''}${it.featured ? ' featured' : ''}`} onClick={() => select(i)}>
                      <span className="i">{pad2(i + 1)}</span>
                      <span className="n">{it.name}</span>
                      <span className="k">{it.kind}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className="pj-sheet-wrap">
        <AnimatePresence initial={false}>
          <motion.div
            key={p.id}
            className="pj-sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'linear' }}
          >
            <Sheet p={p} cur={picked[p.id] ?? 0} dir={dir} onPick={(i) => pick(p.id, i)} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Sheet({ p, cur, dir, onPick }: { p: Project; cur: number; dir: number; onPick: (i: number) => void }) {
  const shots = p.shots ?? [];
  const n = shots.length;
  const idx = n ? Math.min(cur, n - 1) : 0;
  const shot: Shot | undefined = shots[idx];

  const tilt = useStageTilt();
  const px = useTransform(tilt.x, [-1, 1], [-6, 6]);
  const [zoom, setZoom] = useState<Shot | null>(null);

  // 처음에는 아키텍처부터 — 무엇을 어떻게 만들었는지가 먼저 보이게
  const dia = diagramShots(p);
  const [view, setView] = useState<number | 'shots'>(dia.length ? 0 : 'shots');

  // 실제 가로세로비를 읽어 틀을 그 비율로 만든다 — 잘라내지 않는다.
  const [ars, setArs] = useState<Record<string, number>>({});
  const ar = shot ? ars[shot.src] : undefined;

  return (
    <>
      <div className="pj-title">
        <h2>{p.name}</h2>
        <p className="pj-sum">{p.summary}</p>
      </div>

      {/* 평가자가 먼저 찾는 것: 무슨 역할로, 무엇을 직접 했고, 어떤 결과가 났는가 */}
      <dl className="pj-duty">
        {p.goal && (<><dt>목표</dt><dd className="goal"><Hl t={p.goal} /></dd></>)}
        <dt>역할</dt>
        <dd className="role">{p.role}<span className="k">{p.period}</span></dd>
        <dt>담당 업무</dt>
        <dd>
          <ul className="points">
            {(p.duties ?? p.points).map((d) => <li key={d}><Hl t={d} /></li>)}
          </ul>
        </dd>
        {p.result && (<><dt>성과</dt><dd className="r">{p.result}</dd></>)}
        <dt>기술 스택</dt>
        <dd className="st">{p.stack.join(' · ')}</dd>
      </dl>

      <div className="pj-links">
        {p.links?.map((l) => (
          <a key={l.url} className="row-link" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
        ))}
        {dia.length > 0 && (
          <div className="pj-views" role="tablist" aria-label="그림 종류">
            {[...dia.map((d, i) => [i, d.label] as const), ...(n ? [['shots', '화면'] as const] : [])].map(([k, label]) => (
              <button key={label} type="button" role="tab" aria-selected={view === k} className={view === k ? 'on' : ''} onClick={() => { if (view !== k) { setView(k); play('advance'); } }}>{label}</button>
            ))}
          </div>
        )}
      </div>

      {view !== 'shots' && dia[view] && (
        <div className="pj-frames">
          <div className="pj-cut pj-dia" role="button" tabIndex={0} aria-label={`${dia[view].label} 크게 보기`}
            onClick={() => setZoom(dia[view])} onKeyDown={(e) => { if (e.key === 'Enter') setZoom(dia[view]); }}>
            <AnimatePresence initial={false}>
              <motion.img key={dia[view].src} className="pj-cut-img" src={dia[view].src} alt={`${p.name} · ${dia[view].label}`} draggable={false}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.2, duration: 0 } }} transition={{ duration: 0.25 }} />
            </AnimatePresence>
          </div>
        </div>
      )}

      {view === 'shots' && n > 0 && p.portrait && (
        <div className="pj-frames">
          <div className="pj-cut pj-cut-portrait">
            <motion.div className="pj-phones" style={{ x: px }}>
              {shots.map((s, i) => (
                <motion.img
                  key={s.src}
                  src={encodeURI(s.src)}
                  alt={`${p.name} · ${s.label}`}
                  draggable={false}
                  onClick={() => setZoom(s)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: EASE }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      )}

      {view === 'shots' && n > 0 && !p.portrait && (
        <div className="pj-frames">
          <div
            className="pj-cut"
            role="button"
            tabIndex={0}
            aria-label={`${shot!.label} 크게 보기`}
            style={ar ? ({ '--ar': String(ar) } as CSSProperties) : undefined}
            onClick={() => setZoom(shot!)}
            onKeyDown={(e) => { if (e.key === 'Enter') setZoom(shot!); }}
          >
            <div className="pj-cut-move">
              <AnimatePresence initial={false}>
                <motion.img
                  key={shot!.src}
                  className="pj-cut-img"
                  src={encodeURI(shot!.src)}
                  alt={`${p.name} · ${shot!.label}`}
                  draggable={false}
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalWidth && img.naturalHeight) {
                      const v = img.naturalWidth / img.naturalHeight;
                      const key = decodeURI(img.getAttribute('src') ?? '');
                      setArs((m) => (m[key] ? m : { ...m, [key]: v }));
                    }
                  }}
                  initial={{ clipPath: dir ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0%)' }}
                  // 이전 컷은 새 컷의 와이프가 끝날 때까지 밑에 남아 있다가 사라진다.
                  exit={{ opacity: 0, transition: { delay: 0.4, duration: 0 } }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="pj-aside">
          <div className="pj-strip">
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className={`pj-thumb${i === idx ? ' on' : ''}`}
                aria-label={s.label}
                aria-pressed={i === idx}
                onMouseEnter={() => onPick(i)}
                onFocus={() => onPick(i)}
                onClick={() => onPick(i)}
              >
                <img src={encodeURI(s.src)} alt="" draggable={false} style={{ objectPosition: s.focus ?? '50% 0%' }} />
              </button>
            ))}
          </div>

          <div className="pj-cap">{shot!.label}</div>
          </div>
        </div>
      )}
      {zoom && <Zoom shot={zoom} name={p.name} onClose={() => setZoom(null)} />}
    </>
  );
}

/** 그림 크게 보기. 누르거나 Esc 로 닫는다. 열려 있는 동안 휠 · 숫자키로 탭이 넘어가지 않게 막는다. */
function Zoom({ shot, name, onClose }: { shot: Shot; name: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { e.stopImmediatePropagation(); if (e.key === 'Escape' || e.key === 'Enter') onClose(); };
    const onWheel = (e: WheelEvent) => e.stopImmediatePropagation();
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('wheel', onWheel, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('wheel', onWheel, true);
    };
  }, [onClose]);
  return createPortal(
    <div className="pj-zoom" role="dialog" aria-label={shot.label} onClick={onClose}>
      <img src={encodeURI(shot.src)} alt={`${name} · ${shot.label}`} />
      <span>{shot.label} · 누르면 닫힘</span>
    </div>,
    document.body,
  );
}
