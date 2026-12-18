import './MobileGallery.css';
import { Hl } from '../hl';
import { useRef, useState } from 'react';
import { activities, awards, diagramShots, featuredProjects, otherProjectsInTab, paper, profile, teaching, teachingExtra, type Project } from '../data';

/**
 * 휴대폰 · 작은 화면 — 기본 정보 + 위쪽 탭(프로젝트 · 수상 · 연구·활동 · 교육).
 * 프로젝트는 이름 · 한 줄 · 역할 · 담당 업무 · 사진. 나머지는 이름 · 한 줄 · 사진만.
 */
const TABS = [
  { id: 'projects', label: '프로젝트' },
  { id: 'awards', label: '수상' },
  { id: 'activities', label: '연구 · 활동' },
  { id: 'teaching', label: '교육' },
] as const;
type TabId = (typeof TABS)[number]['id'];

export function MobileGallery() {
  const [tab, setTab] = useState<TabId>('projects');
  const barRef = useRef<HTMLElement>(null);
  const edu = profile.education[0];

  const pick = (id: TabId) => {
    setTab(id);
    // 탭을 바꾸면 목록 첫 줄부터 보이게 — 탭 막대가 이미 위에 붙어 있을 때만 끌어올린다
    const bar = barRef.current;
    if (bar && bar.getBoundingClientRect().top <= 0) window.scrollTo({ top: bar.offsetTop });
  };

  return (
    <div className="mg">
      <header className="mg-head">
        <h1>{profile.name}</h1>
        <p className="mg-tag">{profile.tagline} <em>{profile.taglineEm}</em></p>
        <p className="mg-edu">{edu.school}{'note' in edu && edu.note ? ` · ${edu.note}` : ''}</p>
        <div className="mg-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="?view=resume" className="mg-cv">이력서</a>
        </div>
      </header>

      <nav className="mg-tabs" ref={barRef} aria-label="구역">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={tab === t.id ? 'on' : ''} aria-current={tab === t.id} onClick={() => pick(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>

      <ul className="mg-list">
        {tab === 'projects' && [...featuredProjects, ...otherProjectsInTab].map((p) => <AppRow key={p.id} p={p} />)}

        {tab === 'awards' && awards.map((a) => (
          <Row key={a.title} title={a.short ?? a.title} badge={a.prize} sub={`${a.year} · ${a.role ?? a.note}`}
            shots={a.image ? [{ src: a.image, alt: a.imageCaption ?? a.title }] : []} />
        ))}

        {tab === 'activities' && (
          <>
            <Row title="학부 연구생 · 논문" badge="KSC 2025" sub={paper.title}
              shots={paper.figures.slice(0, 2).map((f) => ({ src: f.src, alt: f.caption }))} />
            {activities.map((a) => (
              <Row key={a.title} title={a.title} sub={`${a.sub} · ${a.period}`}
                shots={a.title.startsWith('GDG') ? paper.figures.slice(2).map((f) => ({ src: f.src, alt: f.caption })) : []} />
            ))}
          </>
        )}

        {tab === 'teaching' && (
          <>
            <li className="mg-tally">
              {teachingExtra.tally.map((t) => (
                <div key={t.label}><b>{t.count}<small>{t.unit}</small></b><span>{t.label}</span></div>
              ))}
            </li>
            {teaching.map((t, i) => (
              <Row key={t.title} title={t.title} sub={`${t.sub} · ${t.period}`}
                shots={i === 1 ? teachingExtra.photos.map((p) => ({ src: p.src, alt: p.caption })) : []} />
            ))}
          </>
        )}
      </ul>
    </div>
  );
}

function Shots({ shots, portrait }: { shots: { src: string; alt: string }[]; portrait?: boolean }) {
  if (!shots.length) return null;
  return (
    <div className={`mg-shots${portrait ? ' portrait' : ''}`}>
      {shots.map((sh) => <img key={sh.src} src={encodeURI(sh.src)} alt={sh.alt} loading="lazy" decoding="async" />)}
    </div>
  );
}

function Row({ title, badge, sub, shots }: { title: string; badge?: string; sub: string; shots: { src: string; alt: string }[] }) {
  return (
    <li className="mg-app">
      <div className="mg-app-head">
        <h2>{title}</h2>
        {badge && <span className="mg-award">{badge}</span>}
      </div>
      <p className="mg-sum">{sub}</p>
      <Shots shots={shots} />
    </li>
  );
}

function AppRow({ p }: { p: Project }) {
  const link = p.links?.[0];
  return (
    <li className="mg-app">
      <div className="mg-app-head">
        <h2>{p.name}</h2>
      </div>
      <p className="mg-sum">{p.summary}</p>
      {p.goal && <p className="mg-goal"><Hl t={p.goal} /></p>}
      <p className="mg-role">{p.role}</p>
      <ul className="mg-duties">{(p.duties ?? p.points).map((d) => <li key={d}><Hl t={d} /></li>)}</ul>
      <Shots shots={diagramShots(p).map((sh) => ({ src: sh.src, alt: `${p.name} · ${sh.label}` }))} />
      <Shots shots={(p.shots ?? []).map((sh) => ({ src: sh.src, alt: `${p.name} · ${sh.label}` }))} portrait={p.portrait} />
      {link && <a className="mg-link" href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>}
    </li>
  );
}
