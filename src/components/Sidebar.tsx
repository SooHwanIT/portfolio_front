import { motion } from 'framer-motion';
import { profile, sections, type SectionId } from '../data';

export function Sidebar({ current, onSelect, onOverview, onPdf }: { current: SectionId; onSelect: (id: SectionId) => void; onOverview: () => void; onPdf: () => void }) {
  return (
    <aside className="side">
      <div className="side-head">
        <div className="side-name">{profile.name}</div>
        <div className="side-role">{profile.role}</div>
      </div>

      <nav className="nav" aria-label="섹션">
        {sections.map((s) => {
          const on = s.id === current;
          return (
            <button key={s.id} className={`nav-item${on ? ' on' : ''}`} onClick={() => onSelect(s.id)} aria-current={on ? 'page' : undefined}>
              {on && <motion.span layoutId="nav-bar" className="nav-bar" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
              <span className="no">{s.no}</span>
              <span className="label">{s.label}</span>
              <span className="en">{s.en}</span>
            </button>
          );
        })}
      </nav>

      {/* 평가자는 이력서(PDF)를 먼저 본다 — 한 장 보기를 열고 바로 인쇄 창(PDF로 저장)을 띄운다 */}
      <button type="button" className="side-pdf" onClick={onPdf}>이력서 PDF 저장</button>

      <button type="button" className="side-overview" onClick={onOverview}>
        <span className="no">00</span>
        <span className="label">한 장 보기</span>
        <span className="en">All · Print</span>
      </button>

      <div className="side-foot">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.github} target="_blank" rel="noreferrer">github.com/SooHwanIT</a>
        <span>{profile.location}</span>
        <div className="side-hint">
          <span className="key">↑↓</span>
          <span className="key">1–5</span>
          <span className="key">0</span>
          <span>휠로 이동</span>
        </div>
      </div>
    </aside>
  );
}
