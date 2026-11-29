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
          <div>
            <h1>{r.name}</h1>
            <p className="rv-role">{r.role}</p>
            <p className="rv-line">{r.line}</p>
          </div>
          <div className="rv-contact">
            {r.contact.map((c) => <span key={c}>{c}</span>)}
            <span>{r.education.school} · {r.education.status} · 학점 {r.education.gpa}</span>
          </div>
        </header>

        <ul className="rv-summary">
          {r.summary.map((s) => <li key={s}>{s}</li>)}
        </ul>

        <section className="rv-sec">
          <h2>프로젝트</h2>
          {r.projects.map((p) => (
            <div className="rv-proj" key={p.name}>
              <div className="rv-proj-h">
                <h3>{p.name}</h3>
                <span className="rv-period">{p.period}</span>
              </div>
              <div className="rv-proj-m">{p.team} · {p.stack}{p.link ? ` · ${p.link}` : ''}</div>
              <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {p.ai && <p className="rv-ai"><b>AI 사용</b>{p.ai}</p>}
            </div>
          ))}
          <div className="rv-others">
            {r.others.map((o) => (
              <div key={o.name}><b>{o.name}</b> {o.note}</div>
            ))}
          </div>
        </section>

        <section className="rv-sec">
          <h2>수상</h2>
          <table className="rv-awards">
            <tbody>
              {r.awards.map((a) => (
                <tr key={a.name}>
                  <td className="y">{a.year}</td>
                  <td>{a.name}</td>
                  <td className="p">{a.prize}</td>
                  <td className="s">{a.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="rv-two">
          <section className="rv-sec">
            <h2>연구</h2>
            <ul>{r.research.map((x) => <li key={x}>{x}</li>)}</ul>
            <h2>활동</h2>
            <ul>{r.activities.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section className="rv-sec">
            <h2>교육 · 멘토링</h2>
            <ul>{r.teaching.map((x) => <li key={x}>{x}</li>)}</ul>
            <h2>기술</h2>
            <dl className="rv-skills">
              {r.skills.map((s) => (
                <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>
              ))}
            </dl>
          </section>
        </div>
      </article>
    </div>
  );
}
