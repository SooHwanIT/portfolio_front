import './Activities.css';
import { motion, useTransform } from 'framer-motion';
import { activities, paper } from '../data';
import { useStageTilt } from '../components/stageTilt';

/**
 * 04 연구·활동 — 왼쪽: 논문 1건 + 활동 3줄 · 오른쪽: 사진 3장.
 * 장식 없이 사실만. 포스터가 가장 크고, 나머지 두 장은 그 아래 나란히.
 */
export function Activities() {
  const tilt = useStageTilt();
  const figX = useTransform(tilt.x, [-1, 1], [-5, 5]);
  const [poster, ...rest] = paper.figures;

  return (
    <div className="rs">
      <div className="rs-text">
        {/* ── 연구 ── */}
        <section className="rs-paper">
          <div className="eyebrow">연구 · {paper.venue}</div>
          <h2 className="rs-title">{paper.title}</h2>
          <div className="rs-lab">
            <b>{paper.lab.name}</b>
            <span className="rs-sep">·</span>
            {paper.lab.org}
            <span className="rs-sep">·</span>
            <span className="rs-mono">{paper.lab.period}</span>
          </div>
          <ul className="points rs-points">
            {paper.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        {/* ── 활동 ── */}
        <section className="rs-acts">
          <div className="eyebrow">활동 · 2023 – 2025</div>
          <ul className="rs-rows">
            {activities.map((a, i) => (
              <motion.li
                className="rs-row"
                key={a.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="rs-row-head">
                  <span className="rs-row-title">{a.title}</span>
                  <span className="rs-row-sub">{a.sub}</span>
                  <span className="rs-row-period">{a.period}</span>
                </div>
                <div className="rs-row-point">{a.points[0]}</div>
              </motion.li>
            ))}
          </ul>
        </section>
      </div>

      {/* ── 사진 ── */}
      <motion.div className="rs-figs" style={{ x: figX }}>
        <figure className="rs-fig rs-fig-main">
          <div className="rs-fig-img">
            <img src={encodeURI(poster.src)} alt={poster.caption} loading="eager" />
          </div>
          <figcaption className="rs-cap">{poster.caption}</figcaption>
        </figure>
        <div className="rs-fig-pair">
          {rest.map((f) => (
            <figure className="rs-fig" key={f.src}>
              <div className="rs-fig-img">
                <img src={encodeURI(f.src)} alt={f.caption} loading="eager" />
              </div>
              <figcaption className="rs-cap">{f.caption}</figcaption>
            </figure>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
