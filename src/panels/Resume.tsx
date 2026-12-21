import './Resume.css';
import { useEffect } from 'react';
import { resume } from '../resume';

/** 이력서 — A4 인쇄용. 화면에서는 종이처럼 보이고, 인쇄하면 두 쪽 PDF. */
export function Resume({ onClose }: { onClose: () => void }) {
  // 직무별 제출용은 tools/resume-pdf.mjs 가 docs/resume/*.json 을 넣어 덮어쓴다 — 공개 사이트에는 기본판만 있다
  const r: typeof resume = { ...resume, ...(window as { __RESUME__?: Partial<typeof resume> }).__RESUME__ };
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
          {/* 사진 · 전화번호는 제출용 PDF 를 만들 때만 채운다(tools/resume-pdf.mjs) — 비어 있으면 감춘다 */}
          <div className="rv-photo" />
          <div className="rv-id">
            <h1 className="rv-name">{r.name}<span>{r.role}</span></h1>
            <dl className="rv-info">
              <dt>학력</dt><dd>{r.education}</dd>
              <dt>연락처</dt><dd className="rv-contact"><span className="rv-tel" /><span>{r.email}</span></dd>
              <dt>링크</dt><dd className="rv-contact">{r.links.map((c) => <span key={c}><a href={`https://${c}`}>{c}</a></span>)}</dd>
            </dl>
          </div>
        </header>
        <p className="rv-profile">{r.profile.join(' ')}</p>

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
                <p className="rv-meta">{p.stack}{p.link && <> <i>|</i> <a href={`https://${p.link}`}>{p.link}</a></>}</p>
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
