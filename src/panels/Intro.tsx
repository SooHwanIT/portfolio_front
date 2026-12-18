import './Intro.css';
import { Hl } from '../hl';
import { motion, useTransform } from 'framer-motion';
import { capabilities, profile } from '../data';
import { useNav } from '../nav';
import { useStageTilt } from '../components/stageTilt';

/**
 * 01 소개 — 왼쪽: 큰 제목과 두 줄 소개. 오른쪽: 기술 스택 다섯 줄과 근거 프로젝트(누르면 이동).
 * 긴 소개 · 학력 세부는 한 장 보기에 있다.
 */
const rowAnim = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
};
const STAGGER = 0.04;

export function Intro() {
  const nav = useNav();
  // Stage 기울기 → 오른쪽 표 ±4px 시차
  const tilt = useStageTilt();
  const shift = useTransform(tilt.x, [-1, 1], [-4, 4]);

  return (
    <div className="ab">
      <div className="ab-grid">
        <div className="ab-left">
          <motion.h2 className="ab-title" {...rowAnim} transition={{ duration: .35 }}>
            {profile.tagline}
            <br />
            <em>{profile.taglineEm}</em>
          </motion.h2>
          <motion.p className="ab-intro" {...rowAnim} transition={{ duration: .35, delay: STAGGER }}>
            <Hl t={profile.introShort} />
          </motion.p>
        </div>

        <motion.div className="ab-right" style={{ x: shift }}>
          <div className="ab-right-h">기술 스택</div>
          <ul className="ab-caps">
            {capabilities.map((c, i) => (
              <motion.li key={c.key} {...rowAnim} transition={{ duration: .3, delay: STAGGER * (i + 1), ease: 'easeOut' }}>
                <span className="ab-cap-k">{c.key}</span>
                <span className="ab-tech">{c.tech}</span>
                <span className="ab-refs">
                  {c.refs.map((r) => (
                    <button key={r.label} type="button" className="ab-ref" onClick={() => nav.open(r.section, r.project)}>
                      {r.label}
                    </button>
                  ))}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
