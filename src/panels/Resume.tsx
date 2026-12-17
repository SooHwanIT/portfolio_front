import './Resume.css';
import { useEffect } from 'react';
import { resume } from '../resume';

/** 이력서 — A4 인쇄용. 화면에서는 종이처럼 보이고, 인쇄하면 두 쪽 PDF. */
export function Resume({ onClose }: { onClose: () => void }) {
  const r = resume;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="rv">
      <div className="rv-bar">
        <button type="button" className="rv-btn primary" onClick={() => window.print()}>PDF 저장 · 인쇄</button>
        <button type="button" className="rv-btn" onClick={onClose}>포트폴리오로 <kbd>Esc</kbd></button>
      </div>

      <article className="rv-paper">
        <header className="rv-head">
          <div className="rv-top">
            <p className="rv-name">{r.name}</p>
            <div className="rv-contact">{r.contact.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
          <h1>{r.headline}</h1>
          <p className="rv-intro">{r.intro}</p>
          <p className="rv-edu">{r.education}</p>
        </header>

        <ul className="rv-facts">
          {r.facts.map((f) => <li key={f.n}><b>{f.n}</b><span>{f.t}</span></li>)}
        </ul>

        <section className="rv-sec">
          <h2>프로젝트</h2>
          {r.projects.map((p) => (
            <div className="rv-proj" key={p.name}>
              <div className="rv-side">
                <b>{p.name}</b>
                <span>{p.period}</span>
                <span>{p.role}</span>
              </div>
              <div className="rv-main">
                <h3>{p.title}</h3>
                {p.problem && <p className="rv-problem">{p.problem}</p>}
                <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <p className="rv-result"><b>성과</b>{p.result}</p>
                <p className="rv-meta">{p.stack}{p.link && <> <i>|</i> {p.link}</>}</p>
                {p.ai && <p className="rv-meta">{p.ai}</p>}
              </div>
            </div>
          ))}
        </section>

        <section className="rv-sec">
          <h2>기타 프로젝트</h2>
          <div className="rv-rows">
            {r.others.map((o) => <div key={o.name}><b>{o.name}</b><span>{o.note}</span></div>)}
          </div>
        </section>

        <section className="rv-sec">
          <h2>수상</h2>
          <ul className="rv-awards">
            {r.awards.map((a) => <li key={a.name}><span>{a.year}</span><b>{a.prize}</b>{a.name}</li>)}
          </ul>
        </section>

        <section className="rv-sec">
          <h2>활동</h2>
          <div className="rv-rows">
            {r.activities.map((a) => <div key={a.name}><span>{a.period}</span><span><b>{a.name}</b> {a.note}</span></div>)}
          </div>
        </section>

        <section className="rv-sec">
          <h2>기술 스택</h2>
          <div className="rv-rows">
            {r.skills.map((k) => <div key={k.k}><b>{k.k}</b><span>{k.v}</span></div>)}
          </div>
        </section>
      </article>
    </div>
  );
}
