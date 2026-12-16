import './Overview.css';
import type { CSSProperties } from 'react';
import { activities, awards, capabilities, featuredProjects, otherProjects, paper, profile, projects, teaching, teachingExtra } from '../data';

/**
 * 한 장 보기 — 다섯 탭의 사실을 전환 효과 없이 위에서 아래로 한 번에 읽는 문서.
 * 전환을 기다리기 싫은 독자와 인쇄(PDF)용. 탭에서 줄인 세부(캠프 학교·특강 학교 등)도 여기에는 전부 남긴다.
 */
export function Overview({ onClose, mobile = false }: { onClose?: () => void; mobile?: boolean }) {
  const team = featuredProjects;
  const solo = otherProjects;
  const { camps, lectureSchools, photos: _photos, lines: _lines, ...rest } = teachingExtra;
  void rest;
  void _photos;
  void _lines;

  return (
    <div className={`ov${mobile ? ' ov-mobile' : ''}`}>
      <div className="ov-bar">
        <span className="eyebrow" style={{ marginBottom: 0 }}>{mobile ? `${profile.name} · 포트폴리오` : '한 장 보기 · 전체 내용'}</span>
        <div className="ov-bar-r">
          {mobile ? (
            <a className="ov-btn" href="?view=resume">이력서</a>
          ) : (
            <>
              <button type="button" className="ov-btn" onClick={() => window.print()}>인쇄 · PDF</button>
              <button type="button" className="ov-btn" onClick={onClose}>탭으로 돌아가기 <kbd>Esc</kbd></button>
            </>
          )}
        </div>
      </div>

      <article className="ov-doc">
        {/* 인화된 최종본: 네 귀퉁이 재단선과 농도 컬러바 */}
        <span className="ov-mark tl" aria-hidden /><span className="ov-mark tr" aria-hidden />
        <span className="ov-mark bl" aria-hidden /><span className="ov-mark br" aria-hidden />
        <div className="ov-cbar" aria-hidden>
          <span className="ov-cbar-steps">
            {[0, 10, 25, 40, 55, 70, 85, 100].map((v) => <i key={v} style={{ '--v': String(v / 100) } as CSSProperties} />)}
            <i className="ac" />
          </span>
          <span className="ov-cbar-txt">CONTACT SHEET · {profile.nameEn.toUpperCase()} · REV 2026.11 · {new Date().toISOString().slice(0, 10)}</span>
        </div>
        {/* ── 머리 ── */}
        <header className="ov-head">
          <div>
            <h1>{profile.name}</h1>
            <div className="ov-tag">{profile.tagline} <em>{profile.taglineEm}</em></div>
            <div className="ov-role">{profile.role} · {profile.education[0].school} {profile.education[0].status}</div>
          </div>
          <div className="ov-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace(/^https?:\/\//, '')}</a>
            <span>{profile.location}</span>
          </div>
        </header>

        <ul className="ov-high">
          {profile.highlights.map((h) => {
            const [lead, more] = h.split(' — ');
            return (
              <li key={h}><b>{lead}</b>{more && <span>{more}</span>}</li>
            );
          })}
        </ul>

        {/* ── 역량 지도 (소개 탭 오른쪽 표와 같은 내용, 근거는 글자로) ── */}
        <section className="ov-sec">
          <h2><span className="no">01</span>역량 · 근거</h2>
          <ul className="ov-caps">
            {capabilities.map((c) => (
              <li key={c.key}>
                <b>{c.key}</b>
                <span className="t">{c.tech}</span>
                <span className="r">{c.refs.map((r) => r.label).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 프로젝트 ── */}
        <section className="ov-sec">
          <h2><span className="no">02</span>프로젝트</h2>
          <h3 className="ov-sub">대표 프로젝트 · {team.length}</h3>
          <ul className="ov-list">
            {team.map((p) => <ProjectRow key={p.id} p={p} withShots />)}
          </ul>
          <h3 className="ov-sub">그 밖의 프로젝트 · {solo.length}</h3>
          <ul className="ov-list">
            {solo.map((p) => <ProjectRow key={p.id} p={p} />)}
          </ul>
        </section>

        {/* ── 수상 ── */}
        <section className="ov-sec">
          <h2><span className="no">03</span>수상 · {awards.length}회</h2>
          <ul className="ov-list ov-awards">
            {awards.map((a) => (
              <li key={a.title} className="ov-row">
                <div className="ov-row-head">
                  <span className={`ov-prize${a.prize === '대상' ? ' top' : ''}`}>{a.prize}</span>
                  <span className="ov-row-title">{a.title}</span>
                  <span className="ov-row-period">{a.year}</span>
                </div>
                <div className="ov-row-sub">{a.host ? `${a.host} · ` : ''}{a.note}</div>
                {a.role && <div className="ov-row-layers">역할 · {a.role}</div>}
                <ul className="ov-points">{a.desc.map((d) => <li key={d}>{d}</li>)}</ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 연구·활동 ── */}
        <section className="ov-sec">
          <h2><span className="no">04</span>연구 · 활동</h2>
          <ul className="ov-list">
            <li className="ov-row">
              <div className="ov-row-head">
                <span className="ov-row-title">{paper.title}</span>
                <span className="ov-row-period">{paper.lab.period}</span>
              </div>
              <div className="ov-row-sub">{paper.venue} · {paper.lab.name} · {paper.lab.org}</div>
              <ul className="ov-points">{paper.points.map((d) => <li key={d}>{d}</li>)}</ul>
            </li>
            {activities.map((a) => (
              <li key={a.title} className="ov-row">
                <div className="ov-row-head">
                  <span className="ov-row-title">{a.title}</span>
                  <span className="ov-row-period">{a.period}</span>
                </div>
                <div className="ov-row-sub">{a.sub}</div>
                <ul className="ov-points">{a.points.map((d) => <li key={d}>{d}</li>)}</ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 교육·멘토링 ── */}
        <section className="ov-sec">
          <h2><span className="no">05</span>교육 · 멘토링</h2>
          <ul className="ov-list">
            {teaching.map((t, i) => (
              <li key={t.title} className="ov-row">
                <div className="ov-row-head">
                  <span className="ov-row-title">{t.title}</span>
                  <span className="ov-row-period">{t.period}</span>
                </div>
                <div className="ov-row-sub">{t.sub}</div>
                <ul className="ov-points">
                  {t.points.map((d) => <li key={d}>{d}</li>)}
                  {i === 1 && camps.map((c) => (
                    <li key={c.no}>{c.when} · {c.school} · {c.role} · {c.team}인 팀</li>
                  ))}
                  {i === 2 && (
                    <>
                      <li>고등학교 — {lectureSchools.high.join(' · ')}</li>
                      <li>중학교 — {lectureSchools.middle.join(' · ')}</li>
                      <li>{lectureSchools.host}</li>
                    </>
                  )}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 기술 · 학력 ── */}
        <section className="ov-sec">
          <h2><span className="no">01</span>기술 · 학력</h2>
          <dl className="ov-dl">
            {profile.stacks.map((s) => (
              <div key={s.label} className="ov-dl-row">
                <dt>{s.label}</dt>
                <dd>{s.items.join(' · ')}</dd>
              </div>
            ))}
            {profile.education.map((e) => (
              <div key={e.school} className="ov-dl-row">
                <dt>Education</dt>
                <dd>{e.school} · {e.status}{'note' in e && e.note ? ` · ${e.note}` : ''}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
}

function ProjectRow({ p, withShots = false }: { p: (typeof projects)[number]; withShots?: boolean }) {
  // 대표 프로젝트만 화면 컷 최대 3장 — 휴대폰에서 글만 있으면 증거가 약하다. 인쇄에서는 숨긴다.
  const shots = withShots ? (p.shots ?? []).slice(0, 3) : [];
  return (
    <li className="ov-row">
      <div className="ov-row-head">
        <span className="ov-row-title">{p.name}</span>
        {p.award && <span className="ov-award">{p.award}</span>}
        <span className="ov-row-period">{p.period}</span>
      </div>
      <div className="ov-row-sub">{p.summary}</div>
      <div className="ov-row-layers">역할 · {p.role}</div>
      <ul className="ov-points">{(p.duties ?? p.points).map((d) => <li key={d}>{d}</li>)}</ul>
      {p.result && <div className="ov-row-result"><b>결과</b>{p.result}</div>}
      {p.ai && <div className="ov-row-sub">AI 활용 · {p.ai}</div>}
      <div className="ov-row-sub">기술 · {p.stack.join(' · ')}</div>
      {shots.length > 0 && (
        <div className={`ov-shots${p.portrait ? ' portrait' : ''}`}>
          {shots.map((sh) => (
            <img key={sh.src} src={encodeURI(sh.src)} alt={`${p.name} · ${sh.label}`} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
      {p.links && (
        <div className="ov-links">
          {p.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
        </div>
      )}
    </li>
  );
}
