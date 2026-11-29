import './Projects.css';
import { useMemo, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import { featuredProjects, otherProjectsInTab, projects, type Project, type Shot } from '../data';
import { useNav } from '../nav';
import { useStageTilt } from '../components/stageTilt';
import { play } from '../darkroom/sound';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const pad2 = (n: number) => String(n).padStart(2, '0');

// 먼저 보여줄 프로젝트(featured)를 앞 그룹으로, 나머지는 뒤 그룹으로. 라벨은 그룹 이름만 쓴다.
const ordered: Project[] = [...featuredProjects, ...otherProjectsInTab];
const groups: { label: string; items: Project[] }[] = [
  { label: '대표 프로젝트', items: featuredProjects },
  { label: '그 밖의 프로젝트', items: otherProjectsInTab },
];

export function Projects() {
  // 소개 탭 역량 지도에서 넘어왔으면 그 프로젝트를 먼저 고른다
  const { focusProject } = useNav();
  const [sel, setSel] = useState(() => Math.max(0, ordered.findIndex((x) => x.id === focusProject)));
  // 프로젝트별로 고른 컷. 처음 볼 때는 세션 동안 고정된 무작위 컷에서 시작한다.
  const [picked, setPicked] = useState<Record<string, number>>({});
  const starts = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, Math.floor(Math.random() * Math.max(1, p.shots?.length ?? 1))])) as Record<string, number>,
    [],
  );
  // 컷을 바꿀 때마다 와이프 방향을 번갈아 쓴다.
  const [dir, setDir] = useState(0);

  const p = ordered[sel];
  const pick = (id: string, i: number) => {
    if ((picked[id] ?? starts[id] ?? 0) === i) return;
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
            <div className="pj-group-label">{g.label} · {g.items.length}</div>
            <ul>
              {g.items.map((it) => {
                const i = ordered.indexOf(it);
                return (
                  <li key={it.id}>
                    <button className={`pj-row${i === sel ? ' on' : ''}${it.featured ? ' featured' : ''}`} onClick={() => select(i)}>
                      <span className="i">{pad2(i + 1)}</span>
                      <span className="n">{it.name}</span>
                      <span className="k">{it.kind}</span>
                      {/* 수상은 이름 옆에 두면 목록 폭에서 잘린다 — 둘째 줄에 요약 대신 온전히 둔다(요약은 오른쪽 인화지에 있다) */}
                      <span className={`s${it.award ? ' aw' : ''}`}>{it.award ?? it.summary}</span>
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
            <Sheet p={p} cur={picked[p.id] ?? starts[p.id] ?? 0} dir={dir} onPick={(i) => pick(p.id, i)} />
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
  const py = useTransform(tilt.y, [-1, 1], [-4, 4]);

  // fit: 'contain' 컷은 실제 가로세로비를 읽어 틀 자체를 그 비율로 만든다.
  const [ars, setArs] = useState<Record<string, number>>({});
  const fit = shot?.fit === 'contain';
  const ar = shot ? ars[shot.src] : undefined;

  return (
    <>
      <div className="pj-title">
        <h2>{p.name}</h2>
        {p.award && <span className="pj-award">{p.award}</span>}
      </div>
      <p className="pj-sum">{p.summary}</p>

      {/* 맡은 범위(켜진 것만) · 역할 · 기간 — 한 줄. 기술 이름은 그 아래 옅게 */}
      <div className="pj-meta">
        <span className="pj-scope">{p.layers.join(' · ')}</span>
        <span className="dot">·</span>
        <span>{p.role}</span>
        <span className="dot">·</span>
        <span className="k">{p.period}</span>
      </div>
      <div className="pj-stack">{p.stack.join(' · ')}</div>

      {p.story ? (
        // 평가자가 보는 순서: 문제 → 해결 → 결과
        <dl className="pj-story">
          <dt>문제</dt><dd>{p.story.problem}</dd>
          <dt>해결</dt><dd>{p.story.solution}</dd>
          <dt>결과</dt><dd className="r">{p.story.result}</dd>
        </dl>
      ) : (
        <ul className="points pj-points">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
      )}
      {p.ai && (
        <p className="pj-ai"><b>AI 활용</b>{p.ai}</p>
      )}

      {p.links && (
        <div className="pj-links">
          {p.links.map((l) => (
            <a key={l.url} className="row-link" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
          ))}
        </div>
      )}

      {n > 0 && p.portrait && (
        <div className="pj-frames">
          <div className="pj-cut pj-cut-portrait">
            <motion.div className="pj-phones" style={{ x: px }}>
              {shots.map((s, i) => (
                <motion.img
                  key={s.src}
                  src={encodeURI(s.src)}
                  alt={`${p.name} · ${s.label}`}
                  draggable={false}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: EASE }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      )}

      {n > 0 && !p.portrait && (
        <div className="pj-frames">
          <div
            className={`pj-cut${fit ? ' pj-cut-fit' : ''}`}
            style={fit && ar ? ({ '--ar': String(ar) } as CSSProperties) : undefined}
          >
            <motion.div className="pj-cut-move" style={fit ? undefined : { x: px, y: py }}>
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
                  style={{ objectPosition: fit ? '50% 50%' : (shot!.focus ?? '50% 0%') }}
                  initial={{ clipPath: dir ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0%)' }}
                  // 이전 컷은 새 컷의 와이프가 끝날 때까지 밑에 남아 있다가 사라진다.
                  exit={{ opacity: 0, transition: { delay: 0.4, duration: 0 } }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="pj-strip" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 144px))` }}>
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
      )}
    </>
  );
}
